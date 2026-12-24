from django.urls import path
from . import views

urlpatterns = [
    # Clean URLs
    path('', views.index, name='index'),
    path('about/', views.about, name='about'),
    path('buy/', views.buy, name='buy'),
    path('rent/', views.rent, name='rent'),
    path('properties/', views.properties, name='properties'),
    path('property-details/', views.property_details, name='property_details'),
    path('services/', views.services, name='services'),
    path('contact/', views.contact, name='contact'),
    path('login/', views.login_view, name='login'),
    path('signup/', views.signup_view, name='signup'),
    path('profile/', views.profile_view, name='profile'),

    # HTML alias routes for seamless link compatibility
    path('index.html', views.index, name='index_html'),
    path('about.html', views.about, name='about_html'),
    path('buy.html', views.buy, name='buy_html'),
    path('rent.html', views.rent, name='rent_html'),
    path('properties.html', views.properties, name='properties_html'),
    path('property-details.html', views.property_details, name='property_details_html'),
    path('services.html', views.services, name='services_html'),
    path('contact.html', views.contact, name='contact_html'),
    path('login.html', views.login_view, name='login_html'),
    path('signup.html', views.signup_view, name='signup_html'),
    path('profile.html', views.profile_view, name='profile_html'),
]
