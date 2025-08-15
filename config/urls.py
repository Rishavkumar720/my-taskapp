from django.contrib import admin
from django.urls import path, include
from projects.views import frontend_home

urlpatterns = [
    path('', frontend_home, name='frontend-home'),  
    path('admin/', admin.site.urls),
    path('api/', include('projects.urls')),         
]
