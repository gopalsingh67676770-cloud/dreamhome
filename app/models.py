from django.db import models

class Property(models.Model):
    CATEGORY_CHOICES = [
        ('buy', 'Buy'),
        ('rent', 'Rent'),
    ]
    PROPERTY_TYPE_CHOICES = [
        ('Villa', 'Villa'),
        ('Penthouse', 'Penthouse'),
        ('Apartment', 'Apartment'),
        ('House', 'House'),
    ]

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES, default='buy')
    property_type = models.CharField(max_length=50, choices=PROPERTY_TYPE_CHOICES, default='Villa')
    price = models.DecimalField(max_digits=12, decimal_places=2)
    price_formatted = models.CharField(max_length=50, help_text="e.g. ₹2.85 Crore or ₹1.25 Lakh / mo")
    location = models.CharField(max_length=200)
    city = models.CharField(max_length=100)
    beds = models.PositiveIntegerField(default=1)
    baths = models.PositiveIntegerField(default=1)
    area = models.PositiveIntegerField(help_text="Area in sq ft")
    parking = models.PositiveIntegerField(default=1)
    furnishing = models.CharField(max_length=50, default="Fully Furnished")
    year = models.PositiveIntegerField(default=2024)
    image = models.CharField(max_length=255, default="images/property1.jpg")
    featured = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Properties"
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} - {self.city} ({self.price_formatted})"


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Message from {self.name} - {self.email}"
