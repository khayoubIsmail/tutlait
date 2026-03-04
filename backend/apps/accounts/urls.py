# backend/apps/accounts/urls.py
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    # Inscription
    path('register/',        views.RegisterView.as_view(),        name='auth-register'),
    # Connexion
    path('login/',           views.LoginView.as_view(),           name='auth-login'),
    # Profil de l'utilisateur connecté
    path('me/',              views.MeView.as_view(),              name='auth-me'),
    # Déconnexion
    path('logout/',          views.LogoutView.as_view(),          name='auth-logout'),
    # Rafraîchir le token d'accès
    path('refresh/',         TokenRefreshView.as_view(),          name='auth-refresh'),
    # Changer le mot de passe
    path('change-password/', views.ChangePasswordView.as_view(),  name='auth-change-password'),
    # verification d'email
    path('verify-email/<str:token>/', views.VerifyEmailView.as_view(), name='verify-email'),
    path('resend-verification/', views.ResendVerificationEmailView.as_view(), name='resend-verification'),
    # recuperer mot de passe
    path('forgot-password/', views.ForgotPasswordView.as_view(), name='forgot-password'),
    path('reset-password/<str:token>/', views.ResetPasswordView.as_view(), name='reset-password'),
]