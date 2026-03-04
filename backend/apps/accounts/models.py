# Create your models here.
# backend/apps/accounts/models.py
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models


class AccentChoices(models.TextChoices):
    SOUSS   = 'souss',   'Chelha (Souss)'
    RIFIYA  = 'rifiya',  'Rifiya'
    ATLAS   = 'atlas',   'Tamazight (Atlas)'


class AnnotationModeChoices(models.TextChoices):
    TEXT_TO_AUDIO = 'text_to_audio', 'Texte vers Audio'
    AUDIO_TO_TEXT = 'audio_to_text', 'Audio vers Texte'


class CustomUserManager(BaseUserManager):
    """Manager personnalisé pour CustomUser — utilise email au lieu de username."""

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("L'adresse email est obligatoire.")
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)   # Hache le mot de passe automatiquement
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        return self.create_user(email, password, **extra_fields)


class CustomUser(AbstractBaseUser, PermissionsMixin):
    """
    Modèle utilisateur personnalisé pour la plateforme d'annotation Tamazight.
    L'email remplace le username comme identifiant principal.
    """

    # ── Informations personnelles ──────────────────────────────────
    nom          = models.CharField(max_length=100, verbose_name="Nom")
    prenom       = models.CharField(max_length=100, verbose_name="Prénom")
    email        = models.EmailField(unique=True, verbose_name="Email")
    age          = models.PositiveIntegerField(verbose_name="Âge")
    region       = models.CharField(max_length=150, verbose_name="Région")
    etablissement = models.CharField(max_length=200, blank=True, null=True, verbose_name="Établissement")

    # ── Champs spécifiques à la plateforme ────────────────────────
    accent = models.CharField(
        max_length=20,
        choices=AccentChoices.choices,
        verbose_name="Accent / Variante Tamazight"
    )
    annotation_mode = models.CharField(
        max_length=20,
        choices=AnnotationModeChoices.choices,
        default=AnnotationModeChoices.AUDIO_TO_TEXT,
        verbose_name="Mode d'annotation préféré"
    )
    total_annotation_time = models.FloatField(
        default=0.0,
        verbose_name="Temps total d'annotation (secondes)"
    )

    # ── Champs Django obligatoires ─────────────────────────────────
    is_active    = models.BooleanField(default=True)
    is_staff     = models.BooleanField(default=False)
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    objects = CustomUserManager()

    USERNAME_FIELD  = 'email'     # Login par email
    # REQUIRED_FIELDS = ['nom', 'prenom', 'age', 'region', 'accent']
    REQUIRED_FIELDS = ['nom', 'prenom', 'age', 'region', 'etablissement', 'accent']
    
    #--- CHAMPS VERIFICATION D'EMAIL -------------------------------------------
    email_verified = models.BooleanField(
        default=False,
        verbose_name="Email vérifié"
    )
    verification_token = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        verbose_name="Token de vérification"
    )
    verification_token_created = models.DateTimeField(
        blank=True,
        null=True,
        verbose_name="Date création token"
    )


    class Meta:
        verbose_name = "Utilisateur"
        verbose_name_plural = "Utilisateurs"
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.prenom} {self.nom} ({self.email})"

    def get_full_name(self):
        return f"{self.prenom} {self.nom}"

    def get_annotation_time_hours(self):
        """Retourne le temps d'annotation en heures (arrondi à 2 décimales)."""
        return round(self.total_annotation_time / 3600, 2)



# ─────────────────────────────────────────────────────────────────────
# MODÈLES POUR LES DONNÉES D'ANNOTATION
# ─────────────────────────────────────────────────────────────────────

class AudioSample(models.Model):
    """Fichier audio source en Tamazight (pré-chargé dans la BDD pour annotation)."""

    file_path  = models.FileField(upload_to='audio_samples/', verbose_name="Fichier audio")
    duration   = models.FloatField(verbose_name="Durée (secondes)")
    language   = models.CharField(max_length=50, default='tamazight', verbose_name="Langue")
    accent     = models.CharField(  # ← NOUVEAU CHAMP
        max_length=20,
        choices=AccentChoices.choices,
        default=AccentChoices.SOUSS,
        verbose_name="Accent / Variante Tamazight"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Échantillon Audio"
        verbose_name_plural = "Échantillons Audio"

    def __str__(self):
        return f"Audio #{self.pk} — {self.duration}s ({self.get_accent_display()})"


class TextSample(models.Model):
    """Texte source en Arabe classique (pré-chargé dans la BDD pour annotation)."""

    content    = models.TextField(verbose_name="Contenu du texte")
    language   = models.CharField(max_length=50, default='arabic', verbose_name="Langue")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Échantillon Texte"
        verbose_name_plural = "Échantillons Texte"

    def __str__(self):
        return f"Texte #{self.pk} — {self.content[:50]}..."


class Annotation(models.Model):
    """
    Enregistre chaque annotation faite par un utilisateur.
    Une annotation = un utilisateur + (un audio OU un texte source) + sa contribution.
    """

    class AnnotationTypeChoices(models.TextChoices):
        AUDIO_TO_TEXT = 'audio_to_text', 'Audio vers Texte'
        TEXT_TO_AUDIO = 'text_to_audio', 'Texte vers Audio'

    user            = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE,
        related_name='annotations',
        verbose_name="Annotateur"
    )
    audio_sample    = models.ForeignKey(
        AudioSample,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='annotations',
        verbose_name="Audio source"
    )
    text_sample     = models.ForeignKey(
        TextSample,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='annotations',
        verbose_name="Texte source"
    )
    annotated_text  = models.TextField(
        null=True, blank=True,
        verbose_name="Texte annoté (traduction en arabe)"
    )
    annotated_audio = models.FileField(
        upload_to='annotated_audio/',
        null=True, blank=True,
        verbose_name="Audio annoté (enregistrement tamazight)"
    )
    annotation_type = models.CharField(
        max_length=20,
        choices=AnnotationTypeChoices.choices,
        verbose_name="Type d'annotation"
    )
    time_spent      = models.FloatField(
        default=0.0,
        verbose_name="Temps passé (secondes)"
    )
    created_at      = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Annotation"
        verbose_name_plural = "Annotations"
        ordering = ['-created_at']

    def __str__(self):
        return f"Annotation #{self.pk} par {self.user.get_full_name()} [{self.annotation_type}]"

    def save(self, *args, **kwargs):
        """Met à jour le temps total d'annotation de l'utilisateur à chaque sauvegarde."""
        super().save(*args, **kwargs)
        # Recalcule le temps total de l'utilisateur
        from django.db.models import Sum
        total = Annotation.objects.filter(user=self.user).aggregate(
            total=Sum('time_spent')
        )['total'] or 0.0
        CustomUser.objects.filter(pk=self.user.pk).update(
            total_annotation_time=total
        )



class DeletionReasonChoices(models.TextChoices):
    CONFIDENTIAL = 'confidential', 'Informations confidentielles'
    ERROR = 'error', 'Annotation incorrecte'


class DeletionRequest(models.Model):
    """Demande de suppression d'annotation par un utilisateur."""
    
    annotation = models.ForeignKey(
        Annotation,
        on_delete=models.CASCADE,
        related_name='deletion_requests'
    )
    user = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE
    )
    reason = models.CharField(
        max_length=20,
        choices=DeletionReasonChoices.choices
    )
    details = models.TextField(
        blank=True,
        verbose_name="Détails supplémentaires"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    is_approved = models.BooleanField(default=False)
    
    class Meta:
        verbose_name = "Demande de suppression"
        verbose_name_plural = "Demandes de suppression"