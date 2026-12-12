from rest_framework import viewsets, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.throttling import ScopedRateThrottle
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.core.validators import validate_ipv46_address
from django.db.models import Q
from .admin_models import (
    AdminProfile, Media, BlogCategory, Blog, Job, JobApplication,
    ApplicationNote, ApplicationStatusHistory, PageContent, FAQ,
    Testimonial, SiteSettings, SEO, ActivityLog
)
from .models import DemoRequest
from .admin_serializers import (
    AdminProfileSerializer, MediaSerializer, BlogCategorySerializer,
    BlogSerializer, JobSerializer, JobApplicationSerializer,
    ApplicationNoteSerializer, ApplicationStatusHistorySerializer,
    PageContentSerializer, FAQSerializer, TestimonialSerializer,
    SiteSettingsSerializer, SEOSerializer, ActivityLogSerializer,
    UserSerializer, DemoRequestAdminSerializer
)
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

# Simplified custom permission for demonstration. 
# A real implementation might check request.user.admin_profile.role
class IsAdminUser(permissions.IsAuthenticated):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


def _get_client_ip(request):
    forwarded = request.META.get('HTTP_X_FORWARDED_FOR', '')
    candidates = [ip.strip() for ip in forwarded.split(',') if ip.strip()] if forwarded else []
    remote_addr = (request.META.get('REMOTE_ADDR') or '').strip()
    if remote_addr:
        candidates.append(remote_addr)

    for candidate in candidates:
        try:
            validate_ipv46_address(candidate)
            return candidate
        except ValidationError:
            continue
    return None


def _log_activity(request, action_name, resource_type, resource_id=''):
    user = request.user if getattr(request, 'user', None) and request.user.is_authenticated else None
    ActivityLog.objects.create(
        user=user,
        action=action_name,
        resource_type=resource_type,
        resource_id=str(resource_id or '')[:100],
        ip_address=_get_client_ip(request),
    )


class _ActivityLogMixin:
    activity_resource_type = ''

    def _get_resource_id(self, instance):
        return str(getattr(instance, 'pk', '') or '')

    def perform_create(self, serializer):
        instance = serializer.save()
        _log_activity(self.request, 'create', self.activity_resource_type, self._get_resource_id(instance))

    def perform_update(self, serializer):
        instance = serializer.save()
        _log_activity(self.request, 'update', self.activity_resource_type, self._get_resource_id(instance))

    def perform_destroy(self, instance):
        resource_id = self._get_resource_id(instance)
        instance.delete()
        _log_activity(self.request, 'delete', self.activity_resource_type, resource_id)


class AdminLoginView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'admin_login'

    def post(self, request):
        identifier = str(request.data.get('email') or request.data.get('username') or '').strip()
        password = str(request.data.get('password') or '')

        if not identifier or not password:
            return Response({'error': 'Email/username and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        username = identifier
        if '@' in identifier:
            matched_user = User.objects.filter(email__iexact=identifier).first()
            if matched_user:
                username = matched_user.username

        user = authenticate(request, username=username, password=password)
        if not user or not user.is_active or not user.is_staff:
            return Response({'error': 'Invalid admin credentials.'}, status=status.HTTP_401_UNAUTHORIZED)

        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data,
        })


class AdminMeView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        return Response({'user': UserSerializer(request.user).data})

class MediaViewSet(_ActivityLogMixin, viewsets.ModelViewSet):
    queryset = Media.objects.all().order_by('-uploaded_at')
    serializer_class = MediaSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    activity_resource_type = 'Media'

    def get_queryset(self):
        qs = Media.objects.all().order_by('-uploaded_at')
        media_type = (self.request.query_params.get('type') or '').strip().lower()
        if media_type == 'image':
            qs = qs.filter(
                Q(file__iendswith='.jpg')
                | Q(file__iendswith='.jpeg')
                | Q(file__iendswith='.png')
                | Q(file__iendswith='.webp')
                | Q(file__iendswith='.gif')
                | Q(file__iendswith='.svg')
            )
        elif media_type == 'video':
            qs = qs.filter(
                Q(file__iendswith='.mp4')
                | Q(file__iendswith='.webm')
                | Q(file__iendswith='.mov')
            )
        elif media_type == 'document':
            qs = qs.filter(
                Q(file__iendswith='.pdf')
                | Q(file__iendswith='.doc')
                | Q(file__iendswith='.docx')
                | Q(file__iendswith='.txt')
                | Q(file__iendswith='.csv')
            )

        search = (self.request.query_params.get('search') or '').strip()
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(alt_text__icontains=search))
        return qs

    def perform_create(self, serializer):
        instance = serializer.save(uploaded_by=self.request.user)
        _log_activity(self.request, 'create', self.activity_resource_type, self._get_resource_id(instance))

    def perform_destroy(self, instance):
        resource_id = self._get_resource_id(instance)
        if instance.file:
            try:
                instance.file.delete(save=False)
            except Exception:
                pass
        instance.delete()
        _log_activity(self.request, 'delete', self.activity_resource_type, resource_id)

class BlogCategoryViewSet(viewsets.ModelViewSet):
    queryset = BlogCategory.objects.all()
    serializer_class = BlogCategorySerializer
    permission_classes = [IsAdminUser]

class BlogViewSet(viewsets.ModelViewSet):
    queryset = Blog.objects.all().order_by('-created_at')
    serializer_class = BlogSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    @action(detail=True, methods=['post'])
    def publish(self, request, pk=None):
        blog = self.get_object()
        blog.status = 'PUBLISHED'
        blog.save()
        return Response({'status': 'published'})
        
    @action(detail=True, methods=['post'])
    def unpublish(self, request, pk=None):
        blog = self.get_object()
        blog.status = 'DRAFT'
        blog.save()
        return Response({'status': 'unpublished'})

class JobViewSet(viewsets.ModelViewSet):
    queryset = Job.objects.all().order_by('-created_at')
    serializer_class = JobSerializer
    permission_classes = [IsAdminUser]

class JobApplicationViewSet(viewsets.ModelViewSet):
    queryset = JobApplication.objects.all().order_by('-applied_at')
    serializer_class = JobApplicationSerializer
    permission_classes = [IsAdminUser]

    @action(detail=True, methods=['patch'])
    def change_status(self, request, pk=None):
        app = self.get_object()
        new_status = request.data.get('status')
        if new_status:
            ApplicationStatusHistory.objects.create(
                application=app,
                previous_status=app.status,
                new_status=new_status,
                changed_by=request.user
            )
            app.status = new_status
            app.save()
            return Response({'status': 'updated'})
        return Response({'error': 'Status required'}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def add_note(self, request, pk=None):
        app = self.get_object()
        note = request.data.get('note')
        if note:
            ApplicationNote.objects.create(
                application=app,
                note=note,
                created_by=request.user
            )
            return Response({'status': 'note added'})
        return Response({'error': 'Note required'}, status=status.HTTP_400_BAD_REQUEST)

class PageContentViewSet(_ActivityLogMixin, viewsets.ModelViewSet):
    queryset = PageContent.objects.all().order_by('-updated_at')
    serializer_class = PageContentSerializer
    permission_classes = [IsAdminUser]
    lookup_field = 'page_identifier'
    lookup_value_regex = '[^/]+'
    activity_resource_type = 'PageContent'

    def _get_resource_id(self, instance):
        return instance.page_identifier

class FAQViewSet(_ActivityLogMixin, viewsets.ModelViewSet):
    queryset = FAQ.objects.all().order_by('display_order', 'id')
    serializer_class = FAQSerializer
    permission_classes = [IsAdminUser]
    activity_resource_type = 'FAQ'

    def get_queryset(self):
        qs = FAQ.objects.all().order_by('display_order', 'id')
        page_assignment = (self.request.query_params.get('page_assignment') or '').strip()
        if page_assignment:
            qs = qs.filter(page_assignment=page_assignment)
        category = (self.request.query_params.get('category') or '').strip()
        if category:
            qs = qs.filter(category=category)
        return qs

class TestimonialViewSet(_ActivityLogMixin, viewsets.ModelViewSet):
    queryset = Testimonial.objects.all().order_by('display_order', 'id')
    serializer_class = TestimonialSerializer
    permission_classes = [IsAdminUser]
    activity_resource_type = 'Testimonial'

class SiteSettingsViewSet(_ActivityLogMixin, viewsets.ModelViewSet):
    queryset = SiteSettings.objects.all().order_by('key')
    serializer_class = SiteSettingsSerializer
    permission_classes = [IsAdminUser]
    lookup_field = 'key'
    lookup_value_regex = '[^/]+'
    activity_resource_type = 'SiteSettings'

    def _get_resource_id(self, instance):
        return instance.key

class SEOViewSet(_ActivityLogMixin, viewsets.ModelViewSet):
    queryset = SEO.objects.all().order_by('target_type', 'target_id')
    serializer_class = SEOSerializer
    permission_classes = [IsAdminUser]
    activity_resource_type = 'SEO'

    def _get_resource_id(self, instance):
        return f"{instance.target_type}:{instance.target_id}"

    def get_queryset(self):
        qs = SEO.objects.all().order_by('target_type', 'target_id')
        target_type = (self.request.query_params.get('target_type') or '').strip().lower()
        if target_type:
            qs = qs.filter(target_type=target_type)
        search = (self.request.query_params.get('search') or '').strip()
        if search:
            qs = qs.filter(
                Q(target_id__icontains=search)
                | Q(seo_title__icontains=search)
                | Q(meta_description__icontains=search)
            )
        return qs

class ActivityLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ActivityLog.objects.all().order_by('-created_at')
    serializer_class = ActivityLogSerializer
    permission_classes = [IsAdminUser]

class DemoRequestViewSet(viewsets.ModelViewSet):
    queryset = DemoRequest.objects.all().order_by('-created_at')
    serializer_class = DemoRequestAdminSerializer
    permission_classes = [IsAdminUser]

    @action(detail=True, methods=['patch'])
    def toggle_contacted(self, request, pk=None):
        demo = self.get_object()
        demo.is_contacted = not demo.is_contacted
        demo.save()
        return Response({'status': 'updated', 'is_contacted': demo.is_contacted})

class AdminDashboardStatsView(APIView):
    permission_classes = [IsAdminUser]
    def get(self, request):
        total_blogs = Blog.objects.count()
        published_blogs = Blog.objects.filter(status='PUBLISHED').count()
        open_positions = Job.objects.filter(status='PUBLISHED').count()
        new_applications = JobApplication.objects.filter(status='NEW').count()
        total_demo_requests = DemoRequest.objects.count()
        new_demo_requests = DemoRequest.objects.filter(is_contacted=False).count()

        recent_applications = JobApplicationSerializer(
            JobApplication.objects.order_by('-applied_at')[:5], many=True
        ).data

        recent_blogs = BlogSerializer(
            Blog.objects.order_by('-created_at')[:5], many=True
        ).data

        recent_activity = ActivityLogSerializer(
            ActivityLog.objects.order_by('-created_at')[:5], many=True
        ).data

        recent_demo_requests = DemoRequestAdminSerializer(
            DemoRequest.objects.order_by('-created_at')[:5], many=True
        ).data

        return Response({
            'total_blogs': total_blogs,
            'published_blogs': published_blogs,
            'open_positions': open_positions,
            'new_applications': new_applications,
            'total_demo_requests': total_demo_requests,
            'new_demo_requests': new_demo_requests,
            'recent_applications': recent_applications,
            'recent_blogs': recent_blogs,
            'recent_activity': recent_activity,
            'recent_demo_requests': recent_demo_requests
        })

