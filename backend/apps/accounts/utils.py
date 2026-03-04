# backend/apps/accounts/utils.py
import secrets
from datetime import timedelta
from django.utils import timezone
from django.core.mail import send_mail
from django.conf import settings
from django.template.loader import render_to_string

def generate_verification_token():
    """Génère un token de vérification sécurisé."""
    return secrets.token_urlsafe(32)


def send_verification_email(user):
    """Envoie un email de vérification à l'utilisateur."""
    
    # Générer le token
    token = generate_verification_token()
    user.verification_token = token
    user.verification_token_created = timezone.now()
    user.save()
    
    # Créer le lien de vérification
    verification_link = f"{settings.FRONTEND_URL}/verify-email/{token}"
    
    # Contenu de l'email
    subject = "Vérifiez votre adresse email — ASR Annotation"
    message = f"""
Bonjour {user.get_full_name()},

Merci pour votre inscription sur la plateforme ASR Annotation !

Pour activer votre compte, veuillez cliquer sur le lien ci-dessous :
{verification_link}

Ce lien est valide pendant 24 heures.

Si vous n'êtes pas à l'origine de cette inscription, ignorez cet email.

Cordialement,
L'équipe ASR Annotation
    """
    
    # Envoyer l'email
    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [user.email],
        fail_silently=False,
    )


def is_verification_token_valid(user):
    """Vérifie si le token de vérification est encore valide (< 24h)."""
    if not user.verification_token_created:
        return False
    
    expiration_time = user.verification_token_created + timedelta(hours=24)
    return timezone.now() < expiration_time