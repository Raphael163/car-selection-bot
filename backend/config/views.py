from django.http import JsonResponse

def handler404(request, exception=None):
    """Custom 404 error handler"""
    return JsonResponse({
        'ok': False,
        'error': 'Not Found',
        'message': 'The requested resource was not found.'
    }, status=404)

def handler500(request):
    """Custom 500 error handler"""
    return JsonResponse({
        'ok': False,
        'error': 'Internal Server Error',
        'message': 'An internal server error occurred.'
    }, status=500)