# backend/apps/annotations/utils.py
import os
from pydub import AudioSegment
from django.core.files.base import ContentFile
import tempfile

def convert_audio_to_wav(audio_file):
    """
    Convertit un fichier audio (webm, mp3, etc.) en WAV.
    Retourne un ContentFile contenant l'audio WAV.
    """
    try:
        # Créer un fichier temporaire pour l'audio d'entrée
        with tempfile.NamedTemporaryFile(delete=False, suffix='.webm') as temp_input:
            # Écrire le contenu de l'audio uploadé
            for chunk in audio_file.chunks():
                temp_input.write(chunk)
            temp_input_path = temp_input.name
        
        # Charger l'audio avec pydub
        audio = AudioSegment.from_file(temp_input_path)
        
        # Créer un fichier temporaire pour le WAV de sortie
        with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as temp_output:
            temp_output_path = temp_output.name
        
        # Exporter en WAV
        audio.export(
            temp_output_path,
            format='wav',
            parameters=[
                '-ar', '16000',  # Sample rate 16kHz (bon pour la parole)
                '-ac', '1',      # Mono
            ]
        )
        
        # Lire le fichier WAV converti
        with open(temp_output_path, 'rb') as f:
            wav_data = f.read()
        
        # Nettoyer les fichiers temporaires
        os.remove(temp_input_path)
        os.remove(temp_output_path)
        
        # Retourner un ContentFile
        return ContentFile(wav_data, name=audio_file.name.replace('.webm', '.wav'))
        
    except Exception as e:
        print(f"Erreur conversion audio : {e}")
        # En cas d'erreur, retourner le fichier original
        return audio_file


def get_audio_duration(audio_file):
    """
    Calcule la durée d'un fichier audio en secondes.
    """
    try:
        with tempfile.NamedTemporaryFile(delete=False) as temp_file:
            for chunk in audio_file.chunks():
                temp_file.write(chunk)
            temp_file_path = temp_file.name
        
        audio = AudioSegment.from_file(temp_file_path)
        duration = len(audio) / 1000.0  # Convertir ms en secondes
        
        os.remove(temp_file_path)
        return duration
        
    except Exception as e:
        print(f"Erreur calcul durée : {e}")
        return 10.0  # Valeur par défaut