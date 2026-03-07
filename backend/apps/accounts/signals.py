# backend/apps/accounts/signals.py
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from .models import Annotation, CustomUser
from pydub import AudioSegment
import os

def calculate_user_total_duration(user):
    """Calcule la durée totale audio pour un utilisateur."""
    annotations = Annotation.objects.filter(user=user).select_related('audio_sample')
    
    total_duration = 0
    for annotation in annotations:
        try:
            if annotation.annotation_type == 'audio_to_text':
                if annotation.audio_sample and annotation.audio_sample.duration:
                    total_duration += annotation.audio_sample.duration
                elif annotation.audio_sample and annotation.audio_sample.file_path:
                    audio_path = annotation.audio_sample.file_path.path
                    if os.path.exists(audio_path):
                        audio = AudioSegment.from_file(audio_path)
                        total_duration += len(audio) / 1000.0
            else:
                if annotation.annotated_audio:
                    audio_path = annotation.annotated_audio.path
                    if os.path.exists(audio_path):
                        audio = AudioSegment.from_file(audio_path)
                        total_duration += len(audio) / 1000.0
        except Exception as e:
            print(f"Erreur calcul durée: {e}")
            continue
    
    return total_duration


@receiver(post_save, sender=Annotation)
def update_user_total_time_on_save(sender, instance, created, **kwargs):
    """Met à jour le temps total quand une annotation est créée/modifiée."""
    total_duration = calculate_user_total_duration(instance.user)
    instance.user.total_annotation_time = total_duration
    instance.user.save(update_fields=['total_annotation_time'])


@receiver(post_delete, sender=Annotation)
def update_user_total_time_on_delete(sender, instance, **kwargs):
    """Met à jour le temps total quand une annotation est supprimée."""
    total_duration = calculate_user_total_duration(instance.user)
    instance.user.total_annotation_time = total_duration
    instance.user.save(update_fields=['total_annotation_time'])