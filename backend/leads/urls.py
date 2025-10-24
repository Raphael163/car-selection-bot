from django.urls import path
from . import views

app_name = 'leads'

urlpatterns = [
    path('leads/', views.create_lead, name='create-lead'),
    path('leads/list/', views.list_leads, name='list-leads'),
    path('leads/<str:lead_uid>/', views.get_lead, name='get-lead'),
]