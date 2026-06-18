from django.http import HttpResponse
from django.shortcuts import render
def home(request):
    return HttpResponse("home")

def about(request):
    return HttpResponse("about")

def help(request):
    return HttpResponse("help")
def navigation(request):
    data ={
        "navigation": [
            {'title': 'Home', 'url': '/home'},
            {'title': 'About', 'url': '/about'},
            {'title': 'Help', 'url': '/help'},
            {'title': 'Service', 'dropDownUrl': [
                {'title': 'Home', 'url': '/home'},
                {'title': 'About', 'url': '/about'},
                {'title': 'Help', 'url': '/help'}
            ]}
        ]
    }
    return render(request, 'index.html', data)
# Create your views here.

