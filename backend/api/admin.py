"""
Sentr AI API — Admin Configuration
"""
from django.contrib import admin
from .models import DemoRequest, ContactInquiry, CloudEnquiry
from .admin_models import (
    AdminProfile, Media, BlogCategory, Blog, Job, JobApplication,
    PageContent, FAQ, Testimonial, SiteSettings, SEO, ActivityLog,
)


@admin.register(DemoRequest)
class DemoRequestAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'company', 'email', 'industry', 'created_at', 'is_contacted']
    list_filter = ['industry', 'is_contacted', 'created_at']
    search_fields = ['full_name', 'company', 'email']
    readonly_fields = ['created_at']
    list_editable = ['is_contacted']
    ordering = ['-created_at']
    fieldsets = (
        ('Contact Details', {
            'fields': ('full_name', 'company', 'email', 'phone', 'industry'),
        }),
        ('Request', {
            'fields': ('requirement',),
        }),
        ('Status', {
            'fields': ('is_contacted', 'notes', 'created_at'),
        }),
    )


@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'email', 'inquiry_type', 'company', 'created_at', 'is_responded']
    list_filter = ['inquiry_type', 'is_responded', 'created_at']
    search_fields = ['full_name', 'email', 'company']
    readonly_fields = ['created_at']
    list_editable = ['is_responded']
    ordering = ['-created_at']


@admin.register(CloudEnquiry)
class CloudEnquiryAdmin(admin.ModelAdmin):
    list_display = ['company', 'contact_person', 'email', 'phone', 'cloud_provider', 'services', 'created_at', 'is_contacted']
    list_filter = ['cloud_provider', 'industry', 'is_contacted', 'created_at']
    search_fields = ['company', 'contact_person', 'email', 'phone']
    readonly_fields = ['created_at']
    list_editable = ['is_contacted']
    ordering = ['-created_at']


# Customise admin site branding
admin.site.site_header = 'Sentr AI — Admin'
admin.site.site_title = 'Sentr AI Admin'
admin.site.index_title = 'Dashboard'

@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ['title', 'department', 'location', 'status', 'created_at']
    list_filter = ['status', 'department', 'location']
    search_fields = ['title', 'department']
    prepopulated_fields = {'slug': ('title',)}


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'status', 'is_featured', 'published_date']
    list_filter = ['status', 'is_featured', 'category']
    search_fields = ['title', 'short_description']
    prepopulated_fields = {'slug': ('title',)}


admin.site.register([AdminProfile, Media, PageContent, FAQ, Testimonial, SiteSettings, SEO, ActivityLog])

@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'email', 'job', 'status', 'applied_at']
    list_filter = ['status', 'applied_at']
    search_fields = ['full_name', 'email']
