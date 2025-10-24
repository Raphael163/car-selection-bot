import hashlib
import hmac
import json
from urllib.parse import parse_qsl
from django.conf import settings
from django.http import JsonResponse
import logging

logger = logging.getLogger(__name__)


class TelegramWebAppMiddleware:
    """
    Middleware to verify Telegram WebApp initData.
    Validates the integrity of data received from Telegram Mini Apps.

    This middleware checks the authenticity of requests from Telegram WebApp
    by verifying the HMAC signature of the initData.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        # Only check POST requests to /api/v1/leads/
        if request.method == 'POST' and '/api/v1/leads/' in request.path:
            if not self.verify_telegram_webapp(request):
                logger.warning(
                    f"Invalid Telegram WebApp data from {request.META.get('REMOTE_ADDR')}"
                )
                return JsonResponse(
                    {'error': 'Invalid Telegram WebApp authentication'},
                    status=401
                )

        response = self.get_response(request)
        return response

    def verify_telegram_webapp(self, request):
        """
        Verify Telegram WebApp initData signature.

        The verification process:
        1. Extract initData from X-Telegram-Init-Data header
        2. Parse the data and extract the hash
        3. Create a data check string from sorted parameters
        4. Calculate HMAC-SHA256 using bot token
        5. Compare calculated hash with received hash

        Returns:
            bool: True if verification passed, False otherwise
        """
        init_data = request.META.get('HTTP_X_TELEGRAM_INIT_DATA', '')

        if not init_data:
            # For development, you might want to skip verification
            if settings.DEBUG:
                logger.warning("No Telegram init data provided (DEBUG mode)")
                # In DEBUG mode, allow requests without init data
                return True
            return False

        try:
            # Parse init data
            data_dict = dict(parse_qsl(init_data))

            # Extract hash
            received_hash = data_dict.pop('hash', '')

            if not received_hash:
                logger.error("No hash found in init data")
                return False

            # Create data check string
            data_check_string = '\n'.join(
                f"{k}={v}" for k, v in sorted(data_dict.items())
            )

            # Get bot token from settings
            bot_token = settings.TELEGRAM_BOT_TOKEN

            if not bot_token:
                logger.error("TELEGRAM_BOT_TOKEN not configured")
                if settings.DEBUG:
                    # Allow in DEBUG mode without token
                    return True
                return False

            # Calculate expected hash
            # Step 1: Create secret key using HMAC-SHA256 with "WebAppData" constant
            secret_key = hmac.new(
                b"WebAppData",
                bot_token.encode(),
                hashlib.sha256
            ).digest()

            # Step 2: Calculate data hash using secret key
            expected_hash = hmac.new(
                secret_key,
                data_check_string.encode(),
                hashlib.sha256
            ).hexdigest()

            # Verify hash
            if received_hash == expected_hash:
                # Add user data to request for later use
                if 'user' in data_dict:
                    try:
                        user_data = json.loads(data_dict['user'])
                        request.telegram_user_id = user_data.get('id')
                        request.telegram_username = user_data.get('username')
                        logger.info(
                            f"Authenticated Telegram user: {request.telegram_user_id}"
                        )
                    except json.JSONDecodeError:
                        logger.error("Failed to parse user data from init data")

                return True
            else:
                logger.error(
                    f"Hash mismatch. Expected: {expected_hash}, Received: {received_hash}"
                )
                return False

        except Exception as e:
            logger.error(f"Error verifying Telegram WebApp data: {str(e)}")
            if settings.DEBUG:
                # In DEBUG mode, log the error but allow the request
                logger.warning("Allowing request in DEBUG mode despite verification error")
                return True
            return False


# ============================================================================
# Alternative: Simple rate limiting middleware (optional)
# ============================================================================
class SimpleRateLimitMiddleware:
    """
    Simple rate limiting middleware based on IP address.
    This is a basic implementation - consider using django-ratelimit for production.
    """

    def __init__(self, get_response):
        self.get_response = get_response
        self.requests = {}  # In-memory storage: {ip: [(timestamp, path), ...]}

    def __call__(self, request):
        # This is a placeholder - django-ratelimit is better for production
        response = self.get_response(request)
        return response