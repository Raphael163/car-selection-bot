from django.core.exceptions import ValidationError
import re


def validate_phone_number(value):
    """
    Validate phone number format.
    Accepts: +1234567890, +1-234-567-8900, (123) 456-7890
    """
    phone_pattern = re.compile(r'^\+?1?\d{9,15}$|^\+?\d{1,3}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$')
    cleaned = re.sub(r'[\s\-\(\)]', '', value)

    if not phone_pattern.match(cleaned) and not re.match(r'^\+?\d{10,15}$', cleaned):
        raise ValidationError(
            'Invalid phone number format. Use format: +1234567890 or (123) 456-7890'
        )


def validate_year_range(year_min, year_max):
    """Validate that year_min is not greater than year_max"""
    if year_min > year_max:
        raise ValidationError('Minimum year cannot be greater than maximum year')


def validate_array_length(value, max_length):
    """Validate array field length"""
    if len(value) > max_length:
        raise ValidationError(f'Array can contain maximum {max_length} elements')


def validate_brand_model(value):
    """Validate brand and model format"""
    if len(value) < 2:
        raise ValidationError('Brand and model must be at least 2 characters')
    if len(value) > 80:
        raise ValidationError('Brand and model cannot exceed 80 characters')
    if not any(c.isalnum() for c in value):
        raise ValidationError('Brand and model must contain alphanumeric characters')