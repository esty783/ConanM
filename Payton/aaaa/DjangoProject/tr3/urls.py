from django.urls import path, include
from tr3 import views
urlpatterns = [
    path("",views.navigation),
    path("home/", views.home),
    # path("navbar", views.navigation),
    path("about/", views.about),
    path("help/", views.help),
    # path("index/", views.ind),
    #
    ]


