# backend/populate_db.py
"""
Script pour peupler la base de données avec des exemples de AudioSample et TextSample.
Exécuter avec : python manage.py shell < populate_db.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.accounts.models import AudioSample, TextSample, AccentChoices

# ── Créer des AudioSample de test ─────────────────────────────────
audio_samples = [
    {
        'duration': 15.5,
        'language': 'tamazight',
        'accent': AccentChoices.SOUSS,
    },
    {
        'duration': 12.0,
        'language': 'tamazight',
        'accent': AccentChoices.RIFIYA,
    },
    {
        'duration': 18.3,
        'language': 'tamazight',
        'accent': AccentChoices.ATLAS,
    },
    {
        'duration': 20.0,
        'language': 'tamazight',
        'accent': AccentChoices.SOUSS,
    },
]

print("📂 Création des AudioSample...")
for data in audio_samples:
    AudioSample.objects.create(**data)
    print(f"   ✅ Audio créé : {data['accent']} ({data['duration']}s)")

# ── Créer des TextSample de test ──────────────────────────────────
text_samples = [
    {'content': 'مرحبا بكم في منصة التعليق على اللغة الأمازيغية', 'language': 'arabic'},
    {'content': 'نحن نعمل على تطوير نظام ترجمة بين الأمازيغية والعربية', 'language': 'arabic'},
    {'content': 'هذا النص يحتاج إلى تسجيل صوتي بالأمازيغية', 'language': 'arabic'},
    {'content': 'شكرا لمساهمتكم في هذا المشروع البحثي', 'language': 'arabic'},
]

print("\n📝 Création des TextSample...")
for data in text_samples:
    TextSample.objects.create(**data)
    print(f"   ✅ Texte créé : {data['content'][:40]}...")

print("\n✅ Base de données peuplée avec succès !")
print(f"   Total AudioSample : {AudioSample.objects.count()}")
print(f"   Total TextSample  : {TextSample.objects.count()}")