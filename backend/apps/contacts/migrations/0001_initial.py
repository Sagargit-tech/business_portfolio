from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name="ContactSubmission",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120)),
                ("company", models.CharField(blank=True, max_length=140)),
                ("email", models.EmailField(max_length=254)),
                ("phone", models.CharField(blank=True, max_length=30)),
                ("current_challenge", models.TextField()),
                ("budget_range", models.CharField(choices=[("20000_50000", "₹20,000 - ₹50,000"), ("50000_100000", "₹50,000 - ₹1,00,000"), ("100000_300000", "₹1,00,000 - ₹3,00,000"), ("300000_plus", "₹3,00,000+"), ("discuss", "Need guidance")], max_length=30)),
                ("source", models.CharField(blank=True, max_length=120)),
                ("ip_address", models.GenericIPAddressField(blank=True, null=True)),
                ("user_agent", models.TextField(blank=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("is_reviewed", models.BooleanField(default=False)),
            ],
            options={"ordering": ["-created_at"]},
        )
    ]

