"""
Sentr AI API — Views
"""
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from django.utils.text import slugify
from django.conf import settings
import logging
import os
import uuid

from .models import DemoRequest, ContactInquiry, CloudEnquiry
from .serializers import DemoRequestSerializer, ContactInquirySerializer, CloudEnquirySerializer
from .turnstile import verify_turnstile_token
from .resend_service import (
    schedule_contact_confirmation_email,
    send_aindri_demo_confirmation_email,
    send_career_application_email,
    send_cloud_enquiry_confirmation_email,
)

logger = logging.getLogger(__name__)


class DemoRequestView(APIView):
    """
    POST /api/demo-request/
    Accept demo request form submissions from the Indri product page.
    """
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'form_submit'

    def post(self, request):
        is_valid, turnstile_error = verify_turnstile_token(request, expected_action='demo_request')
        if not is_valid:
            return Response({'error': turnstile_error}, status=status.HTTP_403_FORBIDDEN)

        serializer = DemoRequestSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                {'error': 'Invalid form data', 'details': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Save to database
        demo_request = serializer.save()
        logger.info(f"New demo request from {demo_request.full_name} at {demo_request.company}")

        # Send automated Aindri Demo confirmation email via Resend (secondary key)
        try:
            send_aindri_demo_confirmation_email(demo_request)
        except Exception as e:
            logger.error(f"Failed to send Resend Aindri demo confirmation email: {e}")

        # Send notification email (console in dev, SMTP in production)
        try:
            send_mail(
                subject=f"[Sentr AI] New Indri Demo Request — {demo_request.company}",
                message=(
                    f"New Indri demo request received:\n\n"
                    f"Name: {demo_request.full_name}\n"
                    f"Company: {demo_request.company}\n"
                    f"Email: {demo_request.email}\n"
                    f"Phone: {demo_request.phone}\n"
                    f"Industry: {demo_request.get_industry_display()}\n\n"
                    f"Requirement:\n{demo_request.requirement or 'Not provided'}\n\n"
                    f"Submitted: {demo_request.created_at.strftime('%d %b %Y, %H:%M IST')}\n"
                    f"Admin: {(getattr(settings, 'BACKEND_BASE_URL', '') or request.build_absolute_uri('/').rstrip('/'))}/admin/api/demorequest/{demo_request.id}/change/"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.NOTIFICATION_EMAIL],
                fail_silently=True,
            )
        except Exception as e:
            logger.error(f"Failed to send demo request notification email: {e}")

        return Response(
            {
                'message': 'Demo request received. Our team will be in touch within 1–2 business days.',
                'id': demo_request.id,
            },
            status=status.HTTP_201_CREATED
        )


class ContactInquiryView(APIView):
    """
    POST /api/contact/
    Accept general contact form submissions.
    """
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'form_submit'

    def post(self, request):
        is_valid, turnstile_error = verify_turnstile_token(request, expected_action='contact')
        if not is_valid:
            return Response({'error': turnstile_error}, status=status.HTTP_403_FORBIDDEN)

        serializer = ContactInquirySerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                {'error': 'Invalid form data', 'details': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST
            )

        inquiry = serializer.save()
        logger.info(f"New contact inquiry from {inquiry.full_name} — {inquiry.get_inquiry_type_display()}")

        # Schedule automated Resend confirmation email 5 minutes after submission
        subject_text = str(request.data.get('subject', '') or '').strip()
        try:
            schedule_contact_confirmation_email(
                to_email=inquiry.email,
                full_name=inquiry.full_name,
                inquiry_subject=subject_text,
                delay_minutes=5,
            )
        except Exception as e:
            logger.error(f"Failed to schedule Resend confirmation email: {e}")

        try:
            send_mail(
                subject=f"[Sentr AI] Contact — {inquiry.get_inquiry_type_display()} from {inquiry.full_name}",
                message=(
                    f"New contact inquiry:\n\n"
                    f"Name: {inquiry.full_name}\n"
                    f"Email: {inquiry.email}\n"
                    f"Phone: {inquiry.phone or 'Not provided'}\n"
                    f"Company: {inquiry.company or 'Not provided'}\n"
                    f"Type: {inquiry.get_inquiry_type_display()}\n\n"
                    f"Message:\n{inquiry.message}\n\n"
                    f"Submitted: {inquiry.created_at.strftime('%d %b %Y, %H:%M IST')}\n"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.NOTIFICATION_EMAIL],
                fail_silently=True,
            )
        except Exception as e:
            logger.error(f"Failed to send contact inquiry notification: {e}")

        return Response(
            {'message': 'Thank you for contacting us. We will be in touch shortly.'},
            status=status.HTTP_201_CREATED
        )


class CloudEnquiryView(APIView):
    """
    POST /api/cloud-enquiries/ or /api/cloud-enquiries
    Accept cloud requirement inquiry form submissions.
    """
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'form_submit'
    def post(self, request):
        is_valid, turnstile_error = verify_turnstile_token(request, expected_action='cloud_enquiry')
        if not is_valid:
            return Response({'error': turnstile_error}, status=status.HTTP_403_FORBIDDEN)

        serializer = CloudEnquirySerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'error': 'Invalid form data', 'details': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST
            )

        enquiry = serializer.save()
        logger.info(f"New cloud services enquiry from {enquiry.company} ({enquiry.contact_person})")

        # Send detailed automated confirmation email to the submitter via Resend
        try:
            send_cloud_enquiry_confirmation_email(enquiry)
        except Exception as e:
            logger.error(f"Failed to send Resend cloud enquiry confirmation email: {e}")

        try:
            send_mail(
                subject=f"[Sentr AI] Cloud Enquiry — {enquiry.company} ({enquiry.cloud_provider or 'Multi-Cloud'})",
                message=(
                    f"New Cloud Services Requirement Form submitted:\n\n"
                    f"Company: {enquiry.company}\n"
                    f"Contact Person: {enquiry.contact_person}\n"
                    f"Designation: {enquiry.designation or 'Not provided'}\n"
                    f"Email: {enquiry.email}\n"
                    f"Phone: {enquiry.phone}\n"
                    f"Industry: {enquiry.industry or 'Not provided'}\n\n"
                    f"Required Services: {enquiry.services}\n"
                    f"Preferred Cloud Platform: {enquiry.cloud_provider or 'Not provided'}\n"
                    f"Current Infrastructure: {enquiry.infrastructure or 'Not provided'}\n"
                    f"Workload Details:\n{enquiry.workload or 'None'}\n\n"
                    f"Users: {enquiry.users or 'N/A'} | Servers/VMs: {enquiry.servers or 'N/A'}\n"
                    f"OS: {enquiry.os or 'N/A'} | Storage: {enquiry.storage or 'N/A'}\n"
                    f"Migration: {enquiry.migration or 'N/A'}\n"
                    f"Backup: {enquiry.backup or 'N/A'} | Security: {enquiry.security or 'N/A'}\n"
                    f"Availability: {enquiry.availability or 'N/A'} | Region: {enquiry.region or 'N/A'}\n"
                    f"Timeline: {enquiry.timeline or 'N/A'} | Budget: {enquiry.budget or 'N/A'}\n\n"
                    f"Remarks:\n{enquiry.remarks or 'None'}\n\n"
                    f"Submitted: {enquiry.created_at.strftime('%d %b %Y, %H:%M IST')}\n"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.NOTIFICATION_EMAIL],
                fail_silently=True,
            )
        except Exception as e:
            logger.error(f"Failed to send cloud enquiry email notification: {e}")

        return Response(
            {
                'message': 'Thank you! Your cloud requirements have been received. Our cloud experts will contact you shortly.',
                'id': enquiry.id,
            },
            status=status.HTTP_201_CREATED
        )


class HealthCheckView(APIView):
    """
    GET /api/health/
    Simple health check endpoint.
    """
    permission_classes = [AllowAny]
    def get(self, request):
        return Response({'status': 'ok', 'service': 'Sentr AI API'})

from rest_framework.generics import ListAPIView, RetrieveAPIView
from .admin_models import Blog, Job, JobApplication
from .admin_serializers import BlogSerializer, JobSerializer

class PublicBlogListView(ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = BlogSerializer
    def get_queryset(self):
        return Blog.objects.filter(status='PUBLISHED').order_by('-published_date', '-created_at')

class PublicBlogDetailView(RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = BlogSerializer
    lookup_field = 'slug'
    def get_queryset(self):
        return Blog.objects.filter(status='PUBLISHED')

class PublicJobListView(ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = JobSerializer
    def get_queryset(self):
        return Job.objects.filter(status='PUBLISHED').order_by('-created_at')


class CareerApplicationView(APIView):
    """
    POST /api/careers/apply/
    Accept job/career applications for any open or general position, persist to DB,
    and send an automated confirmation email from careers@sentrai.in via Resend.
    """
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'form_submit'
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):
        is_valid, turnstile_error = verify_turnstile_token(request, expected_action='career_apply')
        if not is_valid:
            return Response({'error': turnstile_error}, status=status.HTTP_403_FORBIDDEN)

        full_name = str(request.data.get('full_name', '') or '').strip()
        email = str(request.data.get('email', '') or '').strip().lower()
        phone = str(request.data.get('phone', '') or '').strip()
        position = str(request.data.get('position', '') or '').strip() or 'General Application'
        current_role = str(request.data.get('current_role', '') or '').strip()
        experience = str(request.data.get('experience', '') or '').strip()
        area_of_interest = str(request.data.get('area_of_interest', '') or '').strip()
        work_location = str(request.data.get('work_location', '') or '').strip()
        linkedin = str(request.data.get('linkedin', '') or '').strip()
        portfolio = str(request.data.get('portfolio', '') or '').strip()
        cover_letter = str(request.data.get('cover_letter', '') or '').strip()
        resume_file = request.FILES.get('resume')

        try:
            validate_email(email)
        except ValidationError:
            email = ''

        if len(full_name) < 2 or not email or not phone:
            return Response(
                {'error': 'Please provide your full name, a valid email address, and phone number.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if resume_file:
            ext = os.path.splitext(resume_file.name)[1].lower()
            if ext not in ('.pdf', '.doc', '.docx'):
                return Response(
                    {'error': 'Resume must be a PDF, DOC, or DOCX file.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            if resume_file.size > 5 * 1024 * 1024:
                return Response(
                    {'error': 'Resume file size must be 5 MB or smaller.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        job = Job.objects.filter(title__iexact=position).first()
        if not job:
            base_slug = slugify(position)[:45] or 'general-application'
            job, _ = Job.objects.get_or_create(
                slug=base_slug,
                defaults={
                    'title': position[:255],
                    'department': area_of_interest[:100] or 'General',
                    'location': work_location[:100] or 'Noida / Hybrid',
                    'work_mode': 'Hybrid',
                    'employment_type': 'Full-time',
                    'description': f'Applications submitted for {position}.',
                    'responsibilities': 'As per role requirements.',
                    'requirements': 'As per role requirements.',
                    'status': 'DRAFT',
                },
            )

        application = JobApplication.objects.create(
            job=job,
            application_id=f"APP-{uuid.uuid4().hex[:8].upper()}",
            full_name=full_name[:200],
            email=email,
            phone=phone[:30],
            current_job_title=current_role[:100],
            years_of_experience=experience[:50] or 'Not specified',
            preferred_location=work_location[:100],
            linkedin_url=linkedin[:200],
            portfolio_url=portfolio[:200],
            cover_letter=cover_letter,
            resume=resume_file if resume_file else '',
            consent_given=True,
        )

        logger.info(f"New career application from {full_name} for {position}")

        try:
            send_career_application_email(
                to_email=email,
                full_name=full_name,
                position_title=position,
            )
        except Exception as e:
            logger.error(f"Failed to send career application confirmation email: {e}")

        try:
            send_mail(
                subject=f"[Sentr AI Careers] Application — {position} ({full_name})",
                message=(
                    f"New career application received:\n\n"
                    f"Position: {position}\n"
                    f"Name: {full_name}\n"
                    f"Email: {email}\n"
                    f"Phone: {phone}\n"
                    f"Current Role: {current_role or 'Not provided'}\n"
                    f"Experience: {experience or 'Not provided'}\n"
                    f"Area of Interest: {area_of_interest or 'Not provided'}\n"
                    f"Work Location: {work_location or 'Not provided'}\n"
                    f"LinkedIn: {linkedin or 'Not provided'}\n"
                    f"Portfolio: {portfolio or 'Not provided'}\n\n"
                    f"Cover Letter:\n{cover_letter or 'None'}\n"
                ),
                from_email=settings.RESEND_CAREERS_FROM_EMAIL,
                recipient_list=[settings.NOTIFICATION_EMAIL],
                fail_silently=True,
            )
        except Exception as e:
            logger.error(f"Failed to send internal career notification: {e}")

        return Response(
            {
                'message': 'Application submitted successfully. If shortlisted, our HR team will reach out to you.',
            },
            status=status.HTTP_201_CREATED,
        )

