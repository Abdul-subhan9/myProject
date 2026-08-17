from django.urls import path
from EmployeeApp import views
from django.conf.urls.static import static
from django.conf import settings


urlpatterns = [
    path('register',views.register_user),
    path('login', views.login_user),
    path('logout', views.logout_user),
    path('department', views.departmentApi),
    path('department/<int:id>', views.departmentApi),
    path('employee', views.employeeApi),
    path('employee/<int:id>', views.employeeApi),
    path('employee/savefile/',views.SaveFile)
]+static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)