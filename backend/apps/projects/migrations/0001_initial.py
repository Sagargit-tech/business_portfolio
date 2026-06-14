from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name="Project",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=160, unique=True)),
                ("slug", models.SlugField(max_length=180, unique=True)),
                ("category", models.CharField(choices=[("operations", "Operations"), ("crm", "CRM"), ("booking", "Booking"), ("education", "Education"), ("real_estate", "Real Estate"), ("analytics", "Analytics")], max_length=40)),
                ("problem", models.TextField()),
                ("outcome", models.TextField()),
                ("features", models.JSONField(default=list)),
                ("tech_stack", models.JSONField(default=list)),
                ("metrics", models.JSONField(default=dict)),
                ("is_featured", models.BooleanField(default=True)),
                ("sort_order", models.PositiveIntegerField(default=0)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["sort_order", "title"]},
        )
    ]

