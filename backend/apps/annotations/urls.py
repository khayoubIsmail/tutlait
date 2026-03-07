# backend/apps/annotations/urls.py
from django.urls import path
from . import views, stats_views


urlpatterns = [
    # ── Tâches (récupérer audio/texte depuis la BDD) ──────────────
    path('tasks/audio-to-text/next/', views.GetAudioTaskView.as_view(), name='get-audio-task'),
    path('tasks/text-to-audio/next/', views.GetTextTaskView.as_view(), name='get-text-task'),

    # ── Créer des annotations ──────────────────────────────────────
    path('audio-to-text/', views.CreateAudioToTextAnnotationView.as_view(), name='create-audio-to-text'),
    path('text-to-audio/', views.CreateTextToAudioAnnotationView.as_view(), name='create-text-to-audio'),

    # ── Gérer ses annotations (CRUD) ───────────────────────────────
    path('me/', views.MyAnnotationsView.as_view(), name='my-annotations'),
    path('<int:annotation_id>/', views.AnnotationDetailView.as_view(), name='annotation-detail'),

    # ── Statistiques ───────────────────────────────────────────────
    path('stats/me/', stats_views.MyStatsView.as_view(), name='stats-me'),
    path('stats/leaderboard/', stats_views.LeaderboardView.as_view(), name='stats-leaderboard'),

    #--- suprimer ses annotations -----------------------------------
    path(
        '<int:annotation_id>/request-deletion/',
        views.RequestAnnotationDeletionView.as_view(),
        name='request-annotation-deletion'
    ),
]