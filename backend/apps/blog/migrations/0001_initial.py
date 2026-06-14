from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name="BlogPost",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=180, unique=True)),
                ("slug", models.SlugField(max_length=200, unique=True)),
                ("excerpt", models.TextField()),
                ("content", models.TextField()),
                ("tags", models.JSONField(default=list)),
                ("reading_time", models.PositiveIntegerField(default=5)),
                ("published_at", models.DateField()),
                ("is_published", models.BooleanField(default=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-published_at"]},
        )
    ]

