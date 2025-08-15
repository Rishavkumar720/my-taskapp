from rest_framework import generics, permissions
from django.http import HttpResponse
from .models import Project, Task
from .serializers import ProjectSerializer, TaskSerializer
from django.shortcuts import render

def frontend_home(request):
    return render(request, "index.html")






def home(request):
    return HttpResponse("<h1>Welcome — go to /projects/</h1>")

class ProjectListCreateAPIView(generics.ListCreateAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        serializer.save()  #


class TaskListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = TaskSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        project_id = self.kwargs['project_id']
        return Task.objects.filter(project_id=project_id)

    def perform_create(self, serializer):
        project_id = self.kwargs['project_id']
        serializer.save(project_id=project_id)
