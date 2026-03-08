# # backend/import_data.py
# import os
# import django
# import csv
# from pathlib import Path

# # Setup Django
# os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
# django.setup()

# from apps.accounts.models import AudioSample, TextSample
# from pydub import AudioSegment

# def import_audio_samples(csv_path):
#     """Importer les échantillons audio depuis un CSV."""
    
#     with open(csv_path, 'r', encoding='utf-8') as f:
#         reader = csv.DictReader(f)
        
#         for row in reader:
#             file_path = row['file_path']
            
#             # Vérifier que le fichier existe
#             if not os.path.exists(file_path):
#                 print(f"❌ Fichier introuvable : {file_path}")
#                 continue
            
#             # Calculer la durée si non fournie
#             duration = float(row.get('duration', 0))
#             if duration == 0:
#                 try:
#                     audio = AudioSegment.from_file(file_path)
#                     duration = len(audio) / 1000.0  # ms → secondes
#                 except Exception as e:
#                     print(f"❌ Erreur calcul durée {file_path}: {e}")
#                     continue
            
#             # Créer l'enregistrement
#             try:
#                 audio_sample = AudioSample.objects.create(
#                     file_path=file_path,
#                     duration=duration,
#                     language=row.get('language', 'tamazight'),
#                     accent=row.get('accent', 'souss'),
#                 )
#                 print(f"✅ Audio importé : {file_path} ({duration:.1f}s)")
#             except Exception as e:
#                 print(f"❌ Erreur import {file_path}: {e}")


# def import_text_samples(csv_path):
#     """Importer les échantillons texte depuis un CSV."""
    
#     with open(csv_path, 'r', encoding='utf-8') as f:
#         reader = csv.DictReader(f)
        
#         for row in reader:
#             content = row['content']
            
#             if not content.strip():
#                 print("❌ Contenu vide, ignoré")
#                 continue
            
#             try:
#                 text_sample = TextSample.objects.create(
#                     content=content,
#                     language=row.get('language', 'arabic'),
#                 )
#                 print(f"✅ Texte importé : {content[:50]}...")
#             except Exception as e:
#                 print(f"❌ Erreur import texte: {e}")


# if __name__ == '__main__':
#     print("🚀 Import des données en cours...\n")
    
#     # Chemins vers les fichiers CSV
#     BASE_DIR = Path(__file__).resolve().parent
    
#     audio_csv = BASE_DIR / 'data' / 'audio_samples.csv'
#     text_csv = BASE_DIR / 'data' / 'text_samples.csv'
    
#     # Import
#     if audio_csv.exists():
#         print("📁 Import des audios...")
#         import_audio_samples(audio_csv)
#     else:
#         print(f"⚠️  Fichier introuvable : {audio_csv}")
    
#     print()
    
#     if text_csv.exists():
#         print("📝 Import des textes...")
#         import_text_samples(text_csv)
#     else:
#         print(f"⚠️  Fichier introuvable : {text_csv}")
    
#     print("\n✅ Import terminé !")



# backend/import_data.py
import os
import django
import csv
from pathlib import Path

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.accounts.models import AudioSample
from pydub import AudioSegment


def import_audio_samples(csv_path):
    """Importer les échantillons audio depuis un CSV."""

    with open(csv_path, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)

        for row in reader:
            file_path = row['file_path']

            # Vérifier que le fichier existe
            if not os.path.exists(file_path):
                print(f"❌ Fichier introuvable : {file_path}")
                continue

            # Calculer la durée si non fournie
            duration = float(row.get('duration', 0))
            if duration == 0:
                try:
                    audio = AudioSegment.from_file(file_path)
                    duration = len(audio) / 1000.0  # ms → secondes
                except Exception as e:
                    print(f"❌ Erreur calcul durée {file_path}: {e}")
                    continue

            # Créer l'enregistrement
            try:
                audio_sample = AudioSample.objects.create(
                    file_path=file_path,
                    duration=duration,
                    language=row.get('language', 'tamazight'),
                    accent=row.get('accent', 'souss'),
                )

                print(f"✅ Audio importé : {file_path} ({duration:.1f}s)")

            except Exception as e:
                print(f"❌ Erreur import {file_path}: {e}")


if __name__ == '__main__':
    print("🚀 Import des audios en cours...\n")

    BASE_DIR = Path(__file__).resolve().parent
    audio_csv = BASE_DIR / 'data' / 'audio_samples.csv'

    if audio_csv.exists():
        print("📁 Import des audios...")
        import_audio_samples(audio_csv)
    else:
        print(f"❌ Fichier introuvable : {audio_csv}")

    print("\n✅ Import terminé !")