# backend/apps/annotations/serializers.py
from rest_framework import serializers
from apps.accounts.models import Annotation, AudioSample, TextSample


class AudioSampleSerializer(serializers.ModelSerializer):
    """Serializer pour les échantillons audio."""
    accent_display = serializers.CharField(source='get_accent_display', read_only=True)

    class Meta:
        model = AudioSample
        fields = ['id', 'file_path', 'duration', 'language', 'accent', 'accent_display', 'created_at']
        read_only_fields = ['id', 'created_at']


class TextSampleSerializer(serializers.ModelSerializer):
    """Serializer pour les échantillons texte."""

    class Meta:
        model = TextSample
        fields = ['id', 'content', 'language', 'created_at']
        read_only_fields = ['id', 'created_at']


class AnnotationSerializer(serializers.ModelSerializer):
    """Serializer complet pour afficher une annotation."""
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)
    audio_sample = AudioSampleSerializer(read_only=True)
    text_sample = TextSampleSerializer(read_only=True)
    annotation_type_display = serializers.CharField(source='get_annotation_type_display', read_only=True)

    class Meta:
        model = Annotation
        fields = [
            'id', 'user', 'user_name',
            'audio_sample', 'text_sample',
            'annotated_text', 'annotated_audio',
            'annotation_type', 'annotation_type_display',
            'time_spent', 'created_at'
        ]
        read_only_fields = ['id', 'user', 'created_at']


class CreateAudioToTextAnnotationSerializer(serializers.Serializer):
    """
    Serializer pour créer une annotation audio → texte.
    Deux modes possibles :
    1. Annoter un audio existant (audio_sample_id + annotated_text)
    2. Uploader un nouvel audio (audio_file + annotated_text optionnel)
    """
    audio_sample_id = serializers.IntegerField(required=False, allow_null=True)
    audio_file = serializers.FileField(required=False, allow_null=True)
    annotated_text = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    time_spent = serializers.FloatField(required=True, min_value=0)

    def validate(self, attrs):
        """Valider qu'au moins un audio est fourni."""
        audio_sample_id = attrs.get('audio_sample_id')
        audio_file = attrs.get('audio_file')

        if not audio_sample_id and not audio_file:
            raise serializers.ValidationError(
                "Vous devez fournir soit 'audio_sample_id' soit 'audio_file'."
            )

        if audio_sample_id and audio_file:
            raise serializers.ValidationError(
                "Fournissez soit 'audio_sample_id' soit 'audio_file', pas les deux."
            )

        return attrs


class CreateTextToAudioAnnotationSerializer(serializers.Serializer):
    """
    Serializer pour créer une annotation texte → audio.
    Deux modes possibles :
    1. Annoter un texte existant (text_sample_id + audio_file)
    2. Fournir un nouveau texte (custom_text + audio_file)
    """
    text_sample_id = serializers.IntegerField(required=False, allow_null=True)
    custom_text = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    audio_file = serializers.FileField(required=True)
    time_spent = serializers.FloatField(required=True, min_value=0)

    def validate(self, attrs):
        """Valider qu'au moins un texte est fourni."""
        text_sample_id = attrs.get('text_sample_id')
        custom_text = attrs.get('custom_text')

        if not text_sample_id and not custom_text:
            raise serializers.ValidationError(
                "Vous devez fournir soit 'text_sample_id' soit 'custom_text'."
            )

        if text_sample_id and custom_text:
            raise serializers.ValidationError(
                "Fournissez soit 'text_sample_id' soit 'custom_text', pas les deux."
            )

        return attrs


class UpdateAnnotationSerializer(serializers.ModelSerializer):
    """Serializer pour modifier une annotation existante."""

    class Meta:
        model = Annotation
        fields = ['annotated_text', 'annotated_audio', 'time_spent']

    def validate(self, attrs):
        """Empêcher la suppression complète des données."""
        instance = self.instance
        annotation_type = instance.annotation_type

        if annotation_type == 'audio_to_text':
            # Pour audio→texte, le texte annoté doit exister
            if not attrs.get('annotated_text') and not instance.annotated_text:
                raise serializers.ValidationError(
                    "Le texte annoté ne peut pas être vide pour une annotation audio→texte."
                )
        elif annotation_type == 'text_to_audio':
            # Pour texte→audio, l'audio annoté doit exister
            if not attrs.get('annotated_audio') and not instance.annotated_audio:
                raise serializers.ValidationError(
                    "L'audio annoté ne peut pas être vide pour une annotation texte→audio."
                )

        return attrs