from django.test import TestCase
from rest_framework.test import APIClient
from .models import Lead, generate_lead_uid


class LeadModelTestCase(TestCase):
    def test_lead_uid_generation(self):
        """Test lead_uid is generated correctly"""
        uid1 = generate_lead_uid()
        self.assertTrue(uid1.startswith('LD-'))
        self.assertEqual(len(uid1), 17)  # LD-YYYYMMDD-XXX

    def test_lead_creation(self):
        """Test creating a lead with valid data"""
        lead = Lead.objects.create(
            brand_model='Tesla Model 3',
            budget_value=45000,
            year_min=2020,
            year_max=2023,
            contact_name='John Doe',
            contact_phone='+1234567890',
            tg_user_id=123456789
        )
        self.assertIsNotNone(lead.lead_uid)
        self.assertEqual(lead.brand_model, 'Tesla Model 3')


class LeadAPITestCase(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_create_lead_valid(self):
        """Test creating lead with valid data"""
        data = {
            'brand_model': 'Tesla Model 3',
            'budget_value': 45000,
            'year_min': 2020,
            'year_max': 2023,
            'contact_name': 'John Doe',
            'contact_phone': '+1234567890',
            'tg_user_id': 123456789,
            'options': ['Autopilot'],
            'priority': ['Performance']
        }
        response = self.client.post('/api/v1/leads/', data, format='json')
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.data['ok'])
        self.assertIn('lead_id', response.data)

    def test_create_lead_invalid_budget(self):
        """Test creating lead with invalid budget"""
        data = {
            'brand_model': 'Tesla Model 3',
            'budget_value': 5000,  # Too low
            'year_min': 2020,
            'year_max': 2023,
            'contact_name': 'John Doe',
            'contact_phone': '+1234567890',
            'tg_user_id': 123456789
        }
        response = self.client.post('/api/v1/leads/', data, format='json')
        self.assertEqual(response.status_code, 400)
        self.assertFalse(response.data['ok'])
        self.assertIn('errors', response.data)