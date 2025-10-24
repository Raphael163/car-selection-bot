from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator, MinLengthValidator, MaxLengthValidator
from django.utils import timezone
import json


def generate_lead_uid():
    """Generate unique lead ID in format LD-YYYYMMDD-XXX"""
    today = timezone.now().date()
    date_str = today.strftime('%Y%m%d')

    prefix = f"LD-{date_str}-"
    last_lead = Lead.objects.filter(
        lead_uid__startswith=prefix
    ).order_by('-lead_uid').first()

    if last_lead:
        last_number = int(last_lead.lead_uid.split('-')[-1])
        new_number = last_number + 1
    else:
        new_number = 1

    return f"{prefix}{new_number:03d}"


class Lead(models.Model):
    SOURCE_CHOICES = [
        ('telegram', 'Telegram Bot'),
        ('web', 'Web Form'),
        ('api', 'API'),
    ]

    # Unique identifier
    lead_uid = models.CharField(
        max_length=20,
        unique=True,
        default=generate_lead_uid,
        editable=False,
        verbose_name='Lead UID'
    )

    # Required fields
    brand_model = models.CharField(
        max_length=80,
        validators=[MinLengthValidator(2), MaxLengthValidator(80)],
        verbose_name='Brand and Model'
    )

    budget_value = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[
            MinValueValidator(10000.00),
            MaxValueValidator(500000.00)
        ],
        verbose_name='Budget Value'
    )

    year_min = models.IntegerField(
        validators=[MinValueValidator(2015), MaxValueValidator(2024)],
        verbose_name='Minimum Year'
    )

    year_max = models.IntegerField(
        validators=[MinValueValidator(2015), MaxValueValidator(2024)],
        verbose_name='Maximum Year'
    )

    contact_name = models.CharField(
        max_length=60,
        validators=[MinLengthValidator(2), MaxLengthValidator(60)],
        verbose_name='Contact Name'
    )

    # Optional fields
    exterior_color = models.CharField(
        max_length=50,
        blank=True,
        null=True,
        verbose_name='Exterior Color'
    )

    interior = models.CharField(
        max_length=50,
        blank=True,
        null=True,
        verbose_name='Interior Type'
    )

    notes = models.TextField(
        blank=True,
        null=True,
        verbose_name='Additional Notes'
    )

    # JSONField вместо ArrayField - работает в SQLite и PostgreSQL!
    options = models.JSONField(
        default=list,
        blank=True,
        verbose_name='Additional Options'
    )

    priority = models.JSONField(
        default=list,
        blank=True,
        verbose_name='Priority Items'
    )

    budget_include = models.JSONField(
        default=list,
        blank=True,
        verbose_name='Budget Includes'
    )

    # Contact information
    contact_phone = models.CharField(
        max_length=20,
        verbose_name='Contact Phone'
    )

    contact_email = models.EmailField(
        blank=True,
        null=True,
        verbose_name='Contact Email'
    )

    # Technical fields
    tg_user_id = models.BigIntegerField(
        verbose_name='Telegram User ID',
        db_index=True
    )

    tg_username = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        verbose_name='Telegram Username'
    )

    source = models.CharField(
        max_length=20,
        choices=SOURCE_CHOICES,
        default='telegram',
        verbose_name='Lead Source'
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name='Created At'
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name='Updated At'
    )

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['tg_user_id', 'created_at']),
            models.Index(fields=['lead_uid']),
            models.Index(fields=['created_at']),
        ]
        verbose_name = 'Lead'
        verbose_name_plural = 'Leads'

    def __str__(self):
        return f"{self.lead_uid} - {self.brand_model}"

    def save(self, *args, **kwargs):
        # Ensure lead_uid is generated if not set
        if not self.lead_uid:
            self.lead_uid = generate_lead_uid()

        # Ensure JSON fields are lists
        if not isinstance(self.options, list):
            self.options = []
        if not isinstance(self.priority, list):
            self.priority = []
        if not isinstance(self.budget_include, list):
            self.budget_include = []

        super().save(*args, **kwargs)