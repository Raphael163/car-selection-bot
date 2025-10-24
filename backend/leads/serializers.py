from rest_framework import serializers
from .models import Lead
from .validators import (
    validate_phone_number,
    validate_year_range,
    validate_array_length,
    validate_brand_model
)


class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = [
            'lead_uid', 'brand_model', 'budget_value', 'year_min', 'year_max',
            'contact_name', 'exterior_color', 'interior', 'notes',
            'options', 'priority', 'budget_include',
            'contact_phone', 'contact_email', 'tg_user_id', 'tg_username',
            'source', 'created_at', 'updated_at'
        ]
        read_only_fields = ['lead_uid', 'created_at', 'updated_at']

    def validate_brand_model(self, value):
        """Validate brand_model field"""
        validate_brand_model(value)
        return value.strip()

    def validate_budget_value(self, value):
        """Validate budget is within range"""
        if value < 10000:
            raise serializers.ValidationError(
                "Budget must be at least $10,000"
            )
        if value > 500000:
            raise serializers.ValidationError(
                "Budget cannot exceed $500,000"
            )
        return value

    def validate_year_min(self, value):
        """Validate minimum year"""
        if value < 2015:
            raise serializers.ValidationError("Minimum year cannot be less than 2015")
        if value > 2024:
            raise serializers.ValidationError("Minimum year cannot be greater than 2024")
        return value

    def validate_year_max(self, value):
        """Validate maximum year"""
        if value < 2015:
            raise serializers.ValidationError("Maximum year cannot be less than 2015")
        if value > 2024:
            raise serializers.ValidationError("Maximum year cannot be greater than 2024")
        return value

    def validate_contact_name(self, value):
        """Validate contact name length"""
        if len(value.strip()) < 2:
            raise serializers.ValidationError(
                "Contact name must be at least 2 characters"
            )
        if len(value) > 60:
            raise serializers.ValidationError(
                "Contact name cannot exceed 60 characters"
            )
        return value.strip()

    def validate_contact_phone(self, value):
        """Validate phone number format"""
        validate_phone_number(value)
        return value

    def validate_contact_email(self, value):
        """Validate email format if provided"""
        if value and value.strip():
            if '@' not in value:
                raise serializers.ValidationError("Invalid email format")
        return value

    def validate_options(self, value):
        """Validate options array (max 5 elements)"""
        if not isinstance(value, list):
            raise serializers.ValidationError("Options must be a list")
        validate_array_length(value, 5)
        return value

    def validate_priority(self, value):
        """Validate priority array (max 2 elements)"""
        if not isinstance(value, list):
            raise serializers.ValidationError("Priority must be a list")
        validate_array_length(value, 2)
        return value

    def validate_budget_include(self, value):
        """Validate budget_include array"""
        if not isinstance(value, list):
            raise serializers.ValidationError("Budget include must be a list")
        return value

    def validate(self, data):
        """Cross-field validation"""
        year_min = data.get('year_min')
        year_max = data.get('year_max')

        if year_min and year_max:
            validate_year_range(year_min, year_max)

        return data
