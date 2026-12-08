"""Seed the two sample tasks the React app shipped with.

Run: python manage.py seed_tasks
"""
from django.core.management.base import BaseCommand
from tasks.models import Task

SAMPLE_TASKS = [
    ('Learn React Basics', True),
    ('Build a Task Manager', False),
]


class Command(BaseCommand):
    help = 'Seed sample tasks.'

    def handle(self, *args, **options):
        for title, completed in SAMPLE_TASKS:
            Task.objects.get_or_create(
                title=title, defaults={'completed': completed})
        self.stdout.write(self.style.SUCCESS(
            f'Seeded {Task.objects.count()} tasks.'))
