import os
from rest_framework import serializers
from rest_framework.validators import UniqueTogetherValidator
from django.contrib.auth.models import User
from .admin_models import (
    AdminProfile, Media, BlogCategory, Blog, Job, JobApplication,
    ApplicationNote, ApplicationStatusHistory, PageContent, FAQ,
    Testimonial, SiteSettings, SEO, ActivityLog
)
from .models import DemoRequest

class DemoRequestAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = DemoRequest
        fields = '__all__'


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']

class AdminProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = AdminProfile
        fields = '__all__'

class MediaSerializer(serializers.ModelSerializer):
    uploaded_by = UserSerializer(read_only=True)
    file_url = serializers.SerializerMethodField()
    file_name = serializers.SerializerMethodField()
    file_size = serializers.SerializerMethodField()
    file_type = serializers.SerializerMethodField()

    MAX_UPLOAD_BYTES = 25 * 1024 * 1024

    class Meta:
        model = Media
        fields = '__all__'

    def validate_file(self, value):
        if value and getattr(value, 'size', 0) > self.MAX_UPLOAD_BYTES:
            raise serializers.ValidationError('File size must be 25 MB or smaller.')
        return value

    def get_file_url(self, obj):
        if not obj.file:
            return ''
        try:
            return obj.file.url
        except (ValueError, OSError):
            return ''

    def get_file_name(self, obj):
        if not obj.file or not obj.file.name:
            return ''
        return os.path.basename(obj.file.name)

    def get_file_size(self, obj):
        if not obj.file:
            return 0
        try:
            return int(obj.file.size)
        except (ValueError, OSError):
            return 0

    def get_file_type(self, obj):
        name = (obj.file.name if obj.file and obj.file.name else '').lower()
        ext = os.path.splitext(name)[1]
        if ext in ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'):
            return 'image'
        if ext in ('.mp4', '.webm', '.mov'):
            return 'video'
        if ext in ('.pdf', '.doc', '.docx', '.txt', '.csv'):
            return 'document'
        return 'other'

class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = '__all__'

class BlogSerializer(serializers.ModelSerializer):
    category_details = BlogCategorySerializer(source='category', read_only=True)
    author_details = UserSerializer(source='author', read_only=True)
    
    class Meta:
        model = Blog
        fields = '__all__'

class JobSerializer(serializers.ModelSerializer):
    applications_count = serializers.SerializerMethodField()
    class Meta:
        model = Job
        fields = '__all__'

    def get_applications_count(self, obj):
        return obj.applications.count()

class JobApplicationSerializer(serializers.ModelSerializer):
    job_details = JobSerializer(source='job', read_only=True)
    class Meta:
        model = JobApplication
        fields = '__all__'

class ApplicationNoteSerializer(serializers.ModelSerializer):
    created_by_details = UserSerializer(source='created_by', read_only=True)
    class Meta:
        model = ApplicationNote
        fields = '__all__'

class ApplicationStatusHistorySerializer(serializers.ModelSerializer):
    changed_by_details = UserSerializer(source='changed_by', read_only=True)
    class Meta:
        model = ApplicationStatusHistory
        fields = '__all__'

class PageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageContent
        fields = '__all__'

class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = '__all__'

class TestimonialSerializer(serializers.ModelSerializer):
    photo_details = MediaSerializer(source='photo', read_only=True)
    class Meta:
        model = Testimonial
        fields = '__all__'

class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = '__all__'

class SEOSerializer(serializers.ModelSerializer):
    ALLOWED_TARGET_TYPES = ('page', 'blog', 'job', 'product', 'solution', 'industry', 'resource')

    og_image_details = MediaSerializer(source='og_image', read_only=True)

    class Meta:
        model = SEO
        fields = '__all__'
        validators = [
            UniqueTogetherValidator(
                queryset=SEO.objects.all(),
                fields=['target_type', 'target_id'],
                message='An SEO entry for this target_type and target_id already exists.',
            )
        ]

    def validate_target_type(self, value):
        normalized = str(value or '').strip().lower()
        if normalized not in self.ALLOWED_TARGET_TYPES:
            raise serializers.ValidationError(
                f"Invalid target_type '{value}'. Allowed values: {', '.join(self.ALLOWED_TARGET_TYPES)}."
            )
        return normalized

    def validate_target_id(self, value):
        normalized = str(value or '').strip()
        if not normalized:
            raise serializers.ValidationError('target_id cannot be empty.')
        return normalized

    def validate(self, attrs):
        target_type = attrs.get('target_type', getattr(self.instance, 'target_type', None))
        target_id = attrs.get('target_id', getattr(self.instance, 'target_id', None))
        if target_type and target_id:
            qs = SEO.objects.filter(target_type=target_type, target_id=target_id)
            if self.instance is not None:
                qs = qs.exclude(pk=self.instance.pk)
            if qs.exists():
                raise serializers.ValidationError(
                    {'non_field_errors': ['An SEO entry for this target_type and target_id already exists.']}
                )
        return attrs

class ActivityLogSerializer(serializers.ModelSerializer):
    user_details = UserSerializer(source='user', read_only=True)
    class Meta:
        model = ActivityLog
        fields = '__all__'
