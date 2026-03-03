from django.shortcuts import render

# Create your views here.
# backend/apps/annotations/views.py
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from django.db.models import Q
from django.shortcuts import get_object_or_404

from apps.accounts.models import Annotation, AudioSample, TextSample
from .serializers import (
    AnnotationSerializer,
    AudioSampleSerializer,
    TextSampleSerializer,
    CreateAudioToTextAnnotationSerializer,
    CreateTextToAudioAnnotationSerializer,
    UpdateAnnotationSerializer
)

from .utils import convert_audio_to_wav, get_audio_duration

# ═══════════════════════════════════════════════════════════════════
# ENDPOINTS POUR LES TÂCHES (récupérer audio/texte depuis la BDD)
# ═══════════════════════════════════════════════════════════════════

class GetAudioTaskView(APIView):
    """
    GET /api/tasks/audio-to-text/next
    Retourne un audio sample aléatoire filtré par l'accent de l'utilisateur.
    L'audio doit correspondre à l'accent de l'utilisateur connecté.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_accent = request.user.accent

        # Récupérer tous les audios correspondant à l'accent de l'utilisateur
        available_audios = AudioSample.objects.filter(accent=user_accent)

        if not available_audios.exists():
            return Response(
                {'message': f"Aucun audio disponible pour l'accent {user_accent}."},
                status=status.HTTP_404_NOT_FOUND
            )

        # Retourner un audio aléatoire
        audio_sample = available_audios.order_by('?').first()
        serializer = AudioSampleSerializer(audio_sample)

        return Response({
            'message': 'Tâche audio récupérée avec succès.',
            'audio_sample': serializer.data
        }, status=status.HTTP_200_OK)


class GetTextTaskView(APIView):
    """
    GET /api/tasks/text-to-audio/next
    Retourne un texte sample aléatoire depuis la base de données.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        available_texts = TextSample.objects.all()

        if not available_texts.exists():
            return Response(
                {'message': "Aucun texte disponible pour annotation."},
                status=status.HTTP_404_NOT_FOUND
            )

        text_sample = available_texts.order_by('?').first()
        serializer = TextSampleSerializer(text_sample)

        return Response({
            'message': 'Tâche texte récupérée avec succès.',
            'text_sample': serializer.data
        }, status=status.HTTP_200_OK)


# ═══════════════════════════════════════════════════════════════════
# ENDPOINTS POUR CRÉER DES ANNOTATIONS
# ═══════════════════════════════════════════════════════════════════

class CreateAudioToTextAnnotationView(APIView):
    """
    POST /api/annotations/audio-to-text
    Crée une annotation audio → texte.

    Cas 1 : Annoter un audio existant
        - audio_sample_id (int)
        - annotated_text (string) — obligatoire
        - time_spent (float)

    Cas 2 : Uploader un nouvel audio ET l'annoter
        - audio_file (file)
        - annotated_text (string) — obligatoire
        - time_spent (float)

    Cas 3 : Uploader un nouvel audio SANS annotation (stockage dans AudioSample)
        - audio_file (file)
        - time_spent (float)
        - annotated_text VIDE ou absent
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CreateAudioToTextAnnotationSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        audio_sample_id = data.get('audio_sample_id')
        audio_file = data.get('audio_file')
        annotated_text = data.get('annotated_text', '').strip()
        time_spent = data.get('time_spent')

        user = request.user
        audio_sample_instance = None

        # CAS 1 : Annoter un audio existant
        if audio_sample_id:
            try:
                audio_sample_instance = AudioSample.objects.get(pk=audio_sample_id)
            except AudioSample.DoesNotExist:
                return Response(
                    {'error': f"Audio sample avec l'ID {audio_sample_id} introuvable."},
                    status=status.HTTP_404_NOT_FOUND
                )

            if not annotated_text:
                return Response(
                    {'error': "Le texte annoté est obligatoire pour annoter un audio existant."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            annotation = Annotation.objects.create(
                user=user,
                audio_sample=audio_sample_instance,
                annotated_text=annotated_text,
                annotation_type='audio_to_text',
                time_spent=time_spent
            )

            return Response({
                'message': 'Annotation audio→texte créée avec succès.',
                'annotation': AnnotationSerializer(annotation).data
            }, status=status.HTTP_201_CREATED)

        # CAS 2 & 3 : Nouvel audio uploadé
        if audio_file:
            # ✅ CONVERTIR EN WAV
            wav_file = convert_audio_to_wav(audio_file)
            
            # ✅ CALCULER LA DURÉE
            duration = get_audio_duration(audio_file)

            # Créer un nouvel AudioSample
            new_audio_sample = AudioSample.objects.create(
                file_path=wav_file,  # ← Maintenant c'est un fichier WAV
                duration=duration,
                language='tamazight',
                accent=user.accent
            )

            # CAS 3 : Pas d'annotation fournie
            if not annotated_text:
                return Response({
                    'message': 'Audio enregistré avec succès dans la base de données (format WAV).',
                    'audio_sample': AudioSampleSerializer(new_audio_sample).data
                }, status=status.HTTP_201_CREATED)

            # CAS 2 : Annotation fournie
            annotation = Annotation.objects.create(
                user=user,
                audio_sample=new_audio_sample,
                annotated_text=annotated_text,
                annotation_type='audio_to_text',
                time_spent=time_spent
            )

            return Response({
                'message': 'Audio uploadé et annoté avec succès (converti en WAV).',
                'annotation': AnnotationSerializer(annotation).data
            }, status=status.HTTP_201_CREATED)


class CreateTextToAudioAnnotationView(APIView):
    """
    POST /api/annotations/text-to-audio
    Crée une annotation texte → audio.

    Cas 1 : Annoter un texte existant
        - text_sample_id (int)
        - audio_file (file) — obligatoire
        - time_spent (float)

    Cas 2 : Fournir un texte personnalisé
        - custom_text (string)
        - audio_file (file) — obligatoire
        - time_spent (float)
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CreateTextToAudioAnnotationSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        text_sample_id = data.get('text_sample_id')
        custom_text = data.get('custom_text', '').strip()
        audio_file = data.get('audio_file')
        time_spent = data.get('time_spent')

        user = request.user
        text_sample_instance = None

        # CAS 1 : Annoter un texte existant
        if text_sample_id:
            try:
                text_sample_instance = TextSample.objects.get(pk=text_sample_id)
            except TextSample.DoesNotExist:
                return Response(
                    {'error': f"Texte sample avec l'ID {text_sample_id} introuvable."},
                    status=status.HTTP_404_NOT_FOUND
                )

        # CAS 2 : Texte personnalisé
        elif custom_text:
            text_sample_instance = TextSample.objects.create(
                content=custom_text,
                language='arabic'
            )

        # ✅ CONVERTIR L'AUDIO EN WAV
        wav_file = convert_audio_to_wav(audio_file)

        # Créer l'annotation
        annotation = Annotation.objects.create(
            user=user,
            text_sample=text_sample_instance,
            annotated_audio=wav_file,  # ← Maintenant c'est un fichier WAV
            annotation_type='text_to_audio',
            time_spent=time_spent
        )

        return Response({
            'message': 'Annotation texte→audio créée avec succès (audio converti en WAV).',
            'annotation': AnnotationSerializer(annotation).data
        }, status=status.HTTP_201_CREATED)


# ═══════════════════════════════════════════════════════════════════
# ENDPOINTS POUR GÉRER SES ANNOTATIONS (CRUD)
# ═══════════════════════════════════════════════════════════════════

class MyAnnotationsView(APIView):
    """
    GET /api/annotations/me
    Liste toutes les annotations de l'utilisateur connecté.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        annotations = Annotation.objects.filter(user=request.user).order_by('-created_at')
        serializer = AnnotationSerializer(annotations, many=True)

        return Response({
            'count': annotations.count(),
            'annotations': serializer.data
        }, status=status.HTTP_200_OK)


class AnnotationDetailView(APIView):
    """
    GET    /api/annotations/<id>    → Voir une annotation
    PUT    /api/annotations/<id>    → Modifier une annotation
    DELETE /api/annotations/<id>    → Supprimer une annotation

    L'utilisateur ne peut voir/modifier/supprimer QUE ses propres annotations.
    """
    permission_classes = [IsAuthenticated]

    def get_annotation(self, request, annotation_id):
        """Helper pour récupérer une annotation de l'utilisateur connecté."""
        annotation = get_object_or_404(Annotation, pk=annotation_id, user=request.user)
        return annotation

    def get(self, request, annotation_id):
        annotation = self.get_annotation(request, annotation_id)
        serializer = AnnotationSerializer(annotation)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, annotation_id):
        annotation = self.get_annotation(request, annotation_id)
        serializer = UpdateAnnotationSerializer(annotation, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Annotation mise à jour avec succès.',
                'annotation': AnnotationSerializer(annotation).data
            }, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, annotation_id):
        annotation = self.get_annotation(request, annotation_id)
        annotation.delete()

        return Response(
            {'message': 'Annotation supprimée avec succès.'},
            status=status.HTTP_200_OK
        )
    

class RequestAnnotationDeletionView(APIView):
    """Demander la suppression d'une annotation."""
    permission_classes = [IsAuthenticated]

    def post(self, request, annotation_id):
        try:
            annotation = Annotation.objects.get(pk=annotation_id, user=request.user)
        except Annotation.DoesNotExist:
            return Response(
                {'error': 'Annotation introuvable.'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        reason = request.data.get('reason')
        details = request.data.get('details', '')
        
        if reason not in ['confidential', 'error']:
            return Response(
                {'error': 'Raison invalide.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Créer la demande
        DeletionRequest.objects.create(
            annotation=annotation,
            user=request.user,
            reason=reason,
            details=details
        )
        
        # Marquer l'annotation comme "en attente de suppression"
        # (tu peux ajouter un champ `deletion_pending` au modèle Annotation)
        
        return Response(
            {'message': 'Demande de suppression envoyée à l\'administrateur.'},
            status=status.HTTP_200_OK
        )