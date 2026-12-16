from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('activities', '0003_category_activity_categories'),
    ]

    operations = [
        migrations.AddField(
            model_name='activity',
            name='image_url',
            field=models.URLField(blank=True, null=True),
        ),
    ]
