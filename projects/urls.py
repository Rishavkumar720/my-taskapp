from django.urls import path
from .views import ProjectListCreateAPIView, TaskListCreateAPIView

urlpatterns = [
    path('projects/', ProjectListCreateAPIView.as_view(), name='project-list'),
    path('projects/<int:project_id>/tasks/', TaskListCreateAPIView.as_view(), name='task-list'),
]
