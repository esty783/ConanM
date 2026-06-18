from django.shortcuts import render, redirect
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.decorators import login_required
from accounts.forms.account_forms import RegisterForm, UserProfileForm
from .models import UserProfile

# --- הרשמה ---
def register_view(request):
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.set_password(form.cleaned_data['password'])
            user.save()
            # יצירת פרופיל ריק
            UserProfile.objects.create(user=user)
            login(request, user)
            return redirect('profile_setup')
    else:
        form = RegisterForm()
    return render(request, 'accounts/register.html', {'form': form})

# --- דף התחברות ---
def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user:
            login(request, user)
            return redirect('task_list')
        else:
            return render(request, 'accounts/login.html', {'error': 'שם משתמש או סיסמא שגויים'})
    return render(request, 'accounts/login.html')

# --- יציאה מהמערכת ---
def logout_view(request):
    logout(request)
    return redirect('login')

# --- הגדרת פרופיל לאחר הרשמה (צוות ותפקיד) ---
@login_required
def profile_setup(request):
    profile = UserProfile.objects.get(user=request.user)
    if request.method == 'POST':
        form = UserProfileForm(request.POST, instance=profile)
        if form.is_valid():
            form.save()
            return redirect('task_list')
    else:
        form = UserProfileForm(instance=profile)
    return render(request, 'accounts/profile_setup.html', {'form': form})
