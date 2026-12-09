"""
Sentr AI API — URL Routes
"""
from django.urls import path, include
from .views import (
    DemoRequestView,
    ContactInquiryView,
    CloudEnquiryView,
    CareerApplicationView,
    HealthCheckView,
    PublicBlogListView,
    PublicBlogDetailView,
    PublicJobListView,
)

urlpatterns = [
    path('demo-request/', DemoRequestView.as_view(), name='demo-request'),
    path('contact/', ContactInquiryView.as_view(), name='contact'),
    path('cloud-enquiries/', CloudEnquiryView.as_view(), name='cloud-enquiries'),
    path('cloud-enquiries', CloudEnquiryView.as_view(), name='cloud-enquiries-noslash'),
    path('careers/apply/', CareerApplicationView.as_view(), name='careers-apply'),
    path('health/', HealthCheckView.as_view(), name='health'),
    path('blogs/', PublicBlogListView.as_view(), name='public-blogs'),
    path('blogs/<slug:slug>/', PublicBlogDetailView.as_view(), name='public-blog-detail'),
    path('jobs/', PublicJobListView.as_view(), name='public-jobs'),
    path('admin/', include('api.admin_urls')),
]
