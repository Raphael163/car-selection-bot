from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django_ratelimit.decorators import ratelimit
from django.views.decorators.csrf import csrf_exempt
from django.db import transaction
from .models import Lead
from .serializers import LeadSerializer
import logging

logger = logging.getLogger(__name__)


@csrf_exempt
@api_view(['POST'])
@ratelimit(key='header:X-Telegram-User-Id', rate='10/h', method='POST')
def create_lead(request):
    """
    Create a new lead from Telegram WebApp.

    POST /api/v1/leads

    Request Body:
    {
        "brand_model": "Tesla Model 3",
        "budget_value": 45000,
        "year_min": 2020,
        "year_max": 2023,
        "contact_name": "John Doe",
        "contact_phone": "+1234567890",
        "contact_email": "john@example.com",
        "exterior_color": "Midnight Silver",
        "interior": "Black Premium",
        "options": ["Autopilot", "Premium Audio"],
        "priority": ["Performance", "Safety"],
        "budget_include": ["Insurance", "Registration"],
        "notes": "Looking for immediate purchase",
        "tg_user_id": 123456789,
        "tg_username": "johndoe"
    }

    Response:
    {
        "ok": true,
        "lead_id": "LD-20251018-001"
    }

    Or on error:
    {
        "ok": false,
        "errors": {
            "budget_value": ["Budget must be at least $10,000"],
            "year_min": ["Minimum year cannot be less than 2015"]
        }
    }
    """
    # Check rate limit
    was_limited = getattr(request, 'limited', False)
    if was_limited:
        user_id = request.META.get('HTTP_X_TELEGRAM_USER_ID', 'unknown')
        logger.warning(f"Rate limit exceeded for user {user_id}")
        return Response(
            {
                'ok': False,
                'errors': {
                    'rate_limit': ['Rate limit exceeded. Maximum 10 requests per hour.']
                }
            },
            status=status.HTTP_429_TOO_MANY_REQUESTS
        )

    # Validate and save lead
    serializer = LeadSerializer(data=request.data)

    if serializer.is_valid():
        try:
            with transaction.atomic():
                lead = serializer.save()
                logger.info(
                    f"Lead created: {lead.lead_uid} by user {lead.tg_user_id}"
                )

                return Response(
                    {
                        'ok': True,
                        'lead_id': lead.lead_uid
                    },
                    status=status.HTTP_201_CREATED
                )
        except Exception as e:
            logger.error(f"Error creating lead: {str(e)}")
            return Response(
                {
                    'ok': False,
                    'errors': {
                        'database': ['Failed to save lead. Please try again.']
                    }
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    # Return validation errors
    logger.error(f"Lead validation failed: {serializer.errors}")
    return Response(
        {
            'ok': False,
            'errors': serializer.errors
        },
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
def list_leads(request):
    """
    List all leads with optional filtering.

    Query Parameters:
    - tg_user_id: Filter by Telegram user ID
    - source: Filter by source (telegram, web, api)
    - limit: Limit number of results (default: 50)
    """
    leads = Lead.objects.all()

    # Apply filters
    tg_user_id = request.query_params.get('tg_user_id')
    if tg_user_id:
        leads = leads.filter(tg_user_id=tg_user_id)

    source = request.query_params.get('source')
    if source:
        leads = leads.filter(source=source)

    # Limit results
    limit = int(request.query_params.get('limit', 50))
    leads = leads[:limit]

    serializer = LeadSerializer(leads, many=True)
    return Response({
        'ok': True,
        'count': len(serializer.data),
        'leads': serializer.data
    })


@api_view(['GET'])
def get_lead(request, lead_uid):
    """
    Get a specific lead by UID.

    GET /api/v1/leads/{lead_uid}
    """
    try:
        lead = Lead.objects.get(lead_uid=lead_uid)
        serializer = LeadSerializer(lead)
        return Response({
            'ok': True,
            'lead': serializer.data
        })
    except Lead.DoesNotExist:
        return Response(
            {
                'ok': False,
                'errors': {
                    'lead_uid': ['Lead not found']
                }
            },
            status=status.HTTP_404_NOT_FOUND
        )