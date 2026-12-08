from django.db import models


class Task(models.Model):
    """One student task. Same fields as the React app used before:
    title + completed, plus a creation date for the printed stickers."""
    title = models.CharField(max_length=300)
    completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{"✓" if self.completed else "○"} {self.title}'
