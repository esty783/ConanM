from django.http import HttpResponse
from django.shortcuts import render
def home(request):
    return HttpResponse("<html><body><h1>home page</h1></body></html>")

def about(request):
    return  HttpResponse("about")

def help(request):
    return  HttpResponse("help SOS")
# def index(request):
#     data ={
#         "chagim": [
#             ('Rosh Hashana', 'Tishrey'),
#             ('Yom Kippur', 'Tishrey'),
#             ('Sukot', 'Tishrey'),
#             ('Simchat Tora', 'Tishrey'),
#             ('Hanukka', 'Kislev'),
#             ('Purim', 'Adar'),
#             ('Pesach', 'Nisan'),
#             ('Shavuot', 'Sivan')
#         ]
#     }
#     return render(request, 'index.html', data)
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
    return render(request, 'navbar.html', data)
# Create your views here.
