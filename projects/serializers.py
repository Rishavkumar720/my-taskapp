
from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Project, Task

User = get_user_model()

class ProjectSerializer(serializers.ModelSerializer):
    
    owner = serializers.PrimaryKeyRelatedField(queryset=User.objects.all(), required=False)

    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'owner', 'created_at']
        read_only_fields = ['id', 'created_at']

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id', 'project', 'title', 'description', 'status', 'order', 'assignee', 'due_date', 'priority', 'created_at']
        read_only_fields = ['id', 'created_at']
