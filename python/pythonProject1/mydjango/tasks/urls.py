from django.urls import path
from . import views

from .views import create_task, assign_task, update_status, delete_task, home

urlpatterns = [
    path('', views.task_list, name='task_list'),
    path('create/', create_task, name='create_task'),
    path('<int:task_id>/assign/', assign_task, name='assign_task'),
    path('<int:task_id>/update/', update_status, name='update_status'),
    path('<int:task_id>/delete/', delete_task, name='delete_task'),
]
