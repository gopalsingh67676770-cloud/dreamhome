from django.contrib import admin
from .models import Property, ContactMessage

@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'property_type', 'city', 'price_formatted', 'featured', 'created_at')
    list_filter = ('category', 'property_type', 'city', 'featured')
    search_fields = ('title', 'location', 'city')
    list_editable = ('featured',)

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'subject', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('name', 'email', 'phone', 'message')
    readonly_fields = ('created_at',)
