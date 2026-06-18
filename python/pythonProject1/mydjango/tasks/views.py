from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from accounts.models import UserProfile, Team
from .models import Task
from .forms.task_forms import TaskForm
from django.contrib.auth.models import User


# --- רשימת משימות ---
@login_required
def task_list(request):
    # יוצרים פרופיל אם אין
    profile, created = UserProfile.objects.get_or_create(user=request.user)

    if profile.role == 'manager':
        tasks = Task.objects.all()
    else:
        tasks = Task.objects.filter(team=profile.team)

    return render(request, 'tasks/task_list.html', {'tasks': tasks, 'profile': profile})


# --- יצירת משימה (רק מנהל) ---
@login_required
def create_task(request):
    profile, _ = UserProfile.objects.get_or_create(user=request.user)

    if profile.role != 'manager':
        return redirect('task_list')

    if request.method == 'POST':
        form = TaskForm(request.POST)
        if form.is_valid():
            task = form.save(commit=False)
            task.status = 'new'
            task.save()
            return redirect('task_list')
    else:
        form = TaskForm()

    return render(request, 'tasks/create_task.html', {'form': form})


# --- שיוך משימה לעצמי (עובד בלבד) ---
@login_required
def assign_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    profile, _ = UserProfile.objects.get_or_create(user=request.user)

    if profile.role == 'employee' and task.assigned_to is None and task.team == profile.team:
        task.assigned_to = request.user
        task.status = 'in_progress'
        task.save()

    return redirect('task_list')


# --- עדכון סטטוס משימה ---
@login_required
def update_status(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    profile, _ = UserProfile.objects.get_or_create(user=request.user)

    if profile.role == 'employee' and task.assigned_to == request.user:
        if request.method == 'POST':
            status = request.POST.get('status')
            if status in ['new', 'in_progress', 'completed']:
                task.status = status
                task.save()

    return redirect('task_list')


# --- מחיקת משימה (רק מנהל, רק אם לא משוייכת) ---
@login_required
def delete_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    profile, _ = UserProfile.objects.get_or_create(user=request.user)

    if profile.role == 'manager' and task.assigned_to is None:
        task.delete()

    return redirect('task_list')


# --- דף הבית ---
def home(request):
    return render(request, 'home.html')
