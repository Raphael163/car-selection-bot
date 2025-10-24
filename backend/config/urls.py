from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from django.conf import settings
from django.conf.urls.static import static


def health_check(request):
    """Health check endpoint for monitoring"""
    return JsonResponse({
        'status': 'healthy',
        'service': 'leads-api',
        'version': '1.0.0'
    })


def api_root(request):
    """API root with available endpoints"""
    return JsonResponse({
        'message': 'Leads API v1',
        'endpoints': {
            'health': '/health/',
            'admin': '/admin/',
            'api': {
                'leads': '/api/v1/leads/',
                'leads_list': '/api/v1/leads/list/',
                'lead_detail': '/api/v1/leads/{lead_uid}/',
            }
        }
    })


urlpatterns = [
    # Admin panel
    path('admin/', admin.site.urls),

    # Health check
    path('health/', health_check, name='health-check'),

    # API root
    path('', api_root, name='api-root'),

    # API v1 routes
    path('api/v1/', include('leads.urls', namespace='leads')),
]

# Serve static and media files in development
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# Custom error handlers
handler404 = 'config.views.handler404'
handler500 = 'config.views.handler500'