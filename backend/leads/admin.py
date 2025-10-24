from django.contrib import admin
from .models import Lead


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = [
        'lead_uid', 'brand_model', 'contact_name', 'budget_value',
        'year_min', 'year_max', 'source', 'created_at'
    ]
    list_filter = ['source', 'created_at', 'year_min', 'year_max']
    search_fields = [
        'lead_uid', 'brand_model', 'contact_name',
        'contact_phone', 'tg_username'
    ]
    readonly_fields = ['lead_uid', 'created_at', 'updated_at']

    fieldsets = (
        ('Lead Information', {
            'fields': ('lead_uid', 'source')
        }),
        ('Vehicle Details', {
            'fields': (
                'brand_model', 'budget_value', 'year_min', 'year_max',
                'exterior_color', 'interior', 'options', 'priority',
                'budget_include', 'notes'
            )
        }),
        ('Contact Information', {
            'fields': (
                'contact_name', 'contact_phone', 'contact_email',
                'tg_user_id', 'tg_username'
            )
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )