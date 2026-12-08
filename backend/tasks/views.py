from rest_framework import viewsets
from .models import Task
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet):
    """Full CRUD for tasks: list, create, retrieve, update, delete.

    PATCH /api/tasks/<id>/ with {"completed": true} toggles a task done.
    """
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
