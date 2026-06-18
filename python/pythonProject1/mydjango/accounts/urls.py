from django.urls import path
from . import views

urlpatterns = [
    # הרשמה
    path('register/', views.register_view, name='register'),

    # התחברות
    path('login/', views.login_view, name='login'),

    # יציאה
    path('logout/', views.logout_view, name='logout'),

    # הגדרת פרופיל לאחר הרשמה
    path('profile_setup/', views.profile_setup, name='profile_setup'),
]
