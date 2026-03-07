# backend/apps/annotations/stats_views.py
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count, F

from apps.accounts.models import CustomUser, Annotation, AudioSample
from .serializers import AnnotationSerializer

from pydub import AudioSegment
import os

# class MyStatsView(APIView):
#     """
#     GET /api/stats/me
#     Statistiques détaillées de l'utilisateur connecté :
#     - Nombre total d'annotations
#     - Temps total d'annotation (en secondes et heures)
#     - Répartition par type (audio→texte vs texte→audio)
#     - Liste de toutes ses annotations
#     """
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         user = request.user

#         # Statistiques globales
#         total_annotations = Annotation.objects.filter(user=user).count()
#         total_time_seconds = user.total_annotation_time
#         total_time_hours = user.get_annotation_time_hours()

#         # Répartition par type
#         audio_to_text_count = Annotation.objects.filter(
#             user=user,
#             annotation_type='audio_to_text'
#         ).count()

#         text_to_audio_count = Annotation.objects.filter(
#             user=user,
#             annotation_type='text_to_audio'
#         ).count()

#         # Temps par type
#         audio_to_text_time = Annotation.objects.filter(
#             user=user,
#             annotation_type='audio_to_text'
#         ).aggregate(total=Sum('time_spent'))['total'] or 0

#         text_to_audio_time = Annotation.objects.filter(
#             user=user,
#             annotation_type='text_to_audio'
#         ).aggregate(total=Sum('time_spent'))['total'] or 0

#         # Toutes les annotations
#         annotations = Annotation.objects.filter(user=user).order_by('-created_at')
#         annotations_data = AnnotationSerializer(annotations, many=True).data

#         return Response({
#             'user': {
#                 'id': user.id,
#                 'full_name': user.get_full_name(),
#                 'email': user.email,
#                 'accent': user.accent,
#             },
#             'statistics': {
#                 'total_annotations': total_annotations,
#                 'total_time_seconds': round(total_time_seconds, 2),
#                 'total_time_hours': total_time_hours,
#                 'audio_to_text': {
#                     'count': audio_to_text_count,
#                     'time_seconds': round(audio_to_text_time, 2),
#                     'time_hours': round(audio_to_text_time / 3600, 2)
#                 },
#                 'text_to_audio': {
#                     'count': text_to_audio_count,
#                     'time_seconds': round(text_to_audio_time, 2),
#                     'time_hours': round(text_to_audio_time / 3600, 2)
#                 }
#             },
#             'annotations': annotations_data
#         }, status=status.HTTP_200_OK)



class MyStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get_audio_duration(self, annotation):
        try:
            if annotation.annotation_type == 'audio_to_text':
                if annotation.audio_sample and annotation.audio_sample.duration:
                    return annotation.audio_sample.duration
                elif annotation.audio_sample and annotation.audio_sample.file_path:
                    audio_path = annotation.audio_sample.file_path.path
                    if os.path.exists(audio_path):
                        audio = AudioSegment.from_file(audio_path)
                        return len(audio) / 1000.0
            else:
                if annotation.annotated_audio:
                    audio_path = annotation.annotated_audio.path
                    if os.path.exists(audio_path):
                        audio = AudioSegment.from_file(audio_path)
                        return len(audio) / 1000.0
        except Exception:
            pass

        return 0

    def get(self, request):
        user = request.user

        annotations = Annotation.objects.filter(user=user).select_related(
            'audio_sample', 'text_sample'
        )

        total_audio_duration = 0
        audio_to_text_count = 0
        text_to_audio_count = 0
        audio_to_text_duration = 0
        text_to_audio_duration = 0

        for annotation in annotations:
            duration = self.get_audio_duration(annotation)
            total_audio_duration += duration

            if annotation.annotation_type == 'audio_to_text':
                audio_to_text_count += 1
                audio_to_text_duration += duration
            else:
                text_to_audio_count += 1
                text_to_audio_duration += duration

        # ✅ ON GARDE LE SERIALIZER ORIGINAL
        annotations_data = AnnotationSerializer(
            annotations.order_by('-created_at'),
            many=True
        ).data

        return Response({
            'user': {
                'id': user.id,
                'full_name': user.get_full_name(),
                'email': user.email,
                'accent': user.accent,
            },
            'statistics': {
                'total_annotations': annotations.count(),
                'total_time_seconds': round(total_audio_duration, 2),
                'total_time_hours': round(total_audio_duration / 3600, 2),
                'audio_to_text': {
                    'count': audio_to_text_count,
                    'time_seconds': round(audio_to_text_duration, 2),
                    'time_hours': round(audio_to_text_duration / 3600, 2),
                },
                'text_to_audio': {
                    'count': text_to_audio_count,
                    'time_seconds': round(text_to_audio_duration, 2),
                    'time_hours': round(text_to_audio_duration / 3600, 2),
                }
            },
            'annotations': annotations_data
        }, status=status.HTTP_200_OK)


# class LeaderboardView(APIView):
#     """
#     GET /api/stats/leaderboard
#     Classement de tous les utilisateurs par temps d'annotation.
#     Chaque utilisateur voit :
#     - Son propre classement avec ses annotations détaillées
#     - Les scores des autres utilisateurs (nom + temps) SANS leurs annotations
#     """
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         current_user = request.user

#         # Récupérer tous les utilisateurs triés par temps d'annotation décroissant
#         all_users = CustomUser.objects.annotate(
#             annotation_count=Count('annotations')
#         ).order_by('-total_annotation_time')

#         leaderboard = []
#         current_user_rank = None

#         for index, user in enumerate(all_users, start=1):
#             user_data = {
#                 'rank': index,
#                 'user_id': user.id,
#                 'full_name': user.get_full_name(),
#                 'accent': user.accent,
#                 'region': user.region,
#                 'total_annotations': user.annotation_count,
#                 'total_time_hours': user.get_annotation_time_hours(),
#             }

#             # Si c'est l'utilisateur connecté, ajouter ses annotations
#             if user.id == current_user.id:
#                 current_user_rank = index
#                 annotations = Annotation.objects.filter(user=user).order_by('-created_at')
#                 user_data['my_annotations'] = AnnotationSerializer(annotations, many=True).data

#             leaderboard.append(user_data)

#         return Response({
#             'current_user_rank': current_user_rank,
#             'leaderboard': leaderboard
#         }, status=status.HTTP_200_OK)



class LeaderboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get_audio_duration(self, annotation):
        try:
            if annotation.annotation_type == 'audio_to_text':
                if annotation.audio_sample and annotation.audio_sample.duration:
                    return annotation.audio_sample.duration
                elif annotation.audio_sample and annotation.audio_sample.file_path:
                    audio_path = annotation.audio_sample.file_path.path
                    if os.path.exists(audio_path):
                        audio = AudioSegment.from_file(audio_path)
                        return len(audio) / 1000.0
            else:
                if annotation.annotated_audio:
                    audio_path = annotation.annotated_audio.path
                    if os.path.exists(audio_path):
                        audio = AudioSegment.from_file(audio_path)
                        return len(audio) / 1000.0
        except Exception:
            pass

        return 0

    def get(self, request):
        current_user = request.user

        users = CustomUser.objects.annotate(
            annotation_count=Count('annotations')
        )

        users_with_durations = []

        # ✅ Calcul réel de la durée pour chaque utilisateur
        for user in users:
            annotations = Annotation.objects.filter(user=user).select_related(
                'audio_sample', 'text_sample'
            )

            total_duration = 0
            for annotation in annotations:
                total_duration += self.get_audio_duration(annotation)

            users_with_durations.append({
                'user': user,
                'annotation_count': user.annotation_count,
                'total_seconds': total_duration,
                'total_hours': round(total_duration / 3600, 2)
            })

        # ✅ Trier par durée réelle décroissante
        users_with_durations.sort(
            key=lambda x: x['total_seconds'],
            reverse=True
        )

        leaderboard = []
        current_user_rank = None

        for index, data in enumerate(users_with_durations, start=1):
            user = data['user']

            user_data = {
                'rank': index,
                'user_id': user.id,
                'full_name': user.get_full_name(),
                'accent': user.accent,
                'region': user.region,
                'total_annotations': data['annotation_count'],
                'total_time_hours': data['total_hours'],
            }

            # ✅ Si utilisateur connecté → garder ses annotations
            if user.id == current_user.id:
                current_user_rank = index
                annotations = Annotation.objects.filter(
                    user=user
                ).order_by('-created_at')

                user_data['my_annotations'] = AnnotationSerializer(
                    annotations,
                    many=True
                ).data

            leaderboard.append(user_data)

        return Response({
            'current_user_rank': current_user_rank,
            'leaderboard': leaderboard
        }, status=status.HTTP_200_OK)