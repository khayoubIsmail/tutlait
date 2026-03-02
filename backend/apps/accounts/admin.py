# # Register your models here.
# # backend/apps/accounts/admin.py
# from django.contrib import admin
# from django.contrib.auth.admin import UserAdmin
# from .models import CustomUser, AudioSample, TextSample, Annotation


# @admin.register(CustomUser)
# class CustomUserAdmin(UserAdmin):
#     """Interface admin pour gérer les utilisateurs."""

#     list_display  = ['email', 'prenom', 'nom', 'accent', 'region',
#                      'total_annotation_time', 'is_active', 'created_at']
#     list_filter   = ['accent', 'region', 'annotation_mode', 'is_active']
#     search_fields = ['email', 'nom', 'prenom', 'etablissement']
#     ordering      = ['-created_at']

#     fieldsets = (
#         ('Connexion', {'fields': ('email', 'password')}),
#         ('Informations personnelles', {
#             'fields': ('nom', 'prenom', 'age', 'region', 'etablissement')
#         }),
#         ('Plateforme Tamazight', {
#             'fields': ('accent', 'annotation_mode', 'total_annotation_time')
#         }),
#         ('Permissions', {
#             'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')
#         }),
#         ('Dates', {'fields': ('created_at', 'updated_at', 'last_login')}),
#     )
#     readonly_fields   = ['created_at', 'updated_at', 'total_annotation_time']
#     add_fieldsets = (
#         (None, {
#             'classes': ('wide',),
#             'fields': ('email', 'nom', 'prenom', 'age', 'region',
#                        'etablissement', 'accent', 'password1', 'password2'),
#         }),
#     )


# @admin.register(AudioSample)
# class AudioSampleAdmin(admin.ModelAdmin):
#     list_display  = ['id', 'language', 'duration', 'created_at']
#     list_filter   = ['language']


# @admin.register(TextSample)
# class TextSampleAdmin(admin.ModelAdmin):
#     list_display  = ['id', 'language', 'created_at']
#     list_filter   = ['language']
#     search_fields = ['content']


# @admin.register(Annotation)
# class AnnotationAdmin(admin.ModelAdmin):
#     list_display  = ['id', 'user', 'annotation_type', 'time_spent', 'created_at']
#     list_filter   = ['annotation_type', 'created_at']
#     search_fields = ['user__email', 'user__nom']
#     raw_id_fields = ['user', 'audio_sample', 'text_sample']



# backend/apps/accounts/admin.py
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, AudioSample, TextSample, Annotation


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    """Interface admin pour gérer les utilisateurs."""

    list_display = ['email', 'prenom', 'nom', 'accent', 'region',
                    'total_annotation_time', 'is_active', 'created_at']
    list_filter = ['accent', 'region', 'annotation_mode', 'is_active']
    search_fields = ['email', 'nom', 'prenom', 'etablissement']
    ordering = ['-created_at']

    fieldsets = (
        ('Connexion', {'fields': ('email', 'password')}),
        ('Informations personnelles', {
            'fields': ('nom', 'prenom', 'age', 'region', 'etablissement')
        }),
        ('Plateforme Tamazight', {
            'fields': ('accent', 'annotation_mode', 'total_annotation_time')
        }),
        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')
        }),
        ('Dates', {'fields': ('created_at', 'updated_at', 'last_login')}),
    )
    readonly_fields = ['created_at', 'updated_at', 'total_annotation_time']
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'nom', 'prenom', 'age', 'region',
                       'etablissement', 'accent', 'password1', 'password2'),
        }),
    )


@admin.register(AudioSample)
class AudioSampleAdmin(admin.ModelAdmin):
    """Interface admin pour gérer les échantillons audio."""
    
    # ✅ AJOUTER file_path et accent DANS list_display
    list_display = ['id', 'get_filename', 'language', 'accent', 'duration', 'created_at']
    list_filter = ['language', 'accent', 'created_at']
    search_fields = ['id', 'language']
    ordering = ['-created_at']
    readonly_fields = ['created_at']
    
    # ✅ Afficher toutes les colonnes dans le formulaire de détail
    fieldsets = (
        ('Fichier Audio', {
            'fields': ('file_path', 'duration')
        }),
        ('Métadonnées', {
            'fields': ('language', 'accent', 'created_at')
        }),
    )
    
    # Méthode pour afficher juste le nom du fichier (pas le chemin complet)
    def get_filename(self, obj):
        if obj.file_path:
            return obj.file_path.name.split('/')[-1]
        return '-'
    get_filename.short_description = 'Fichier'


@admin.register(TextSample)
class TextSampleAdmin(admin.ModelAdmin):
    """Interface admin pour gérer les échantillons texte."""
    
    # ✅ AJOUTER content DANS list_display (tronqué à 50 caractères)
    list_display = ['id', 'get_content_preview', 'language', 'created_at']
    list_filter = ['language', 'created_at']
    search_fields = ['id', 'content']
    ordering = ['-created_at']
    readonly_fields = ['created_at']
    
    # ✅ Afficher toutes les colonnes dans le formulaire de détail
    fieldsets = (
        ('Contenu', {
            'fields': ('content',)
        }),
        ('Métadonnées', {
            'fields': ('language', 'created_at')
        }),
    )
    
    # Méthode pour afficher un aperçu du contenu
    def get_content_preview(self, obj):
        if obj.content:
            return obj.content[:50] + '...' if len(obj.content) > 50 else obj.content
        return '-'
    get_content_preview.short_description = 'Contenu'


@admin.register(Annotation)
class AnnotationAdmin(admin.ModelAdmin):
    """Interface admin pour gérer les annotations."""
    
    list_display = [
        'id', 
        'user', 
        'annotation_type', 
        'get_texte_complet',      # ← NOUVELLE MÉTHODE
        'get_audio_complet',      # ← NOUVELLE MÉTHODE
        'time_spent', 
        'created_at'
    ]
    list_filter = ['annotation_type', 'created_at']
    search_fields = ['user__email', 'user__nom', 'annotated_text']
    ordering = ['-created_at']
    readonly_fields = ['created_at']
    raw_id_fields = ['user', 'audio_sample', 'text_sample']
    
    fieldsets = (
        ('Utilisateur', {
            'fields': ('user',)
        }),
        ('Sources', {
            'fields': ('audio_sample', 'text_sample')
        }),
        ('Annotation', {
            'fields': ('annotation_type', 'annotated_text', 'annotated_audio')
        }),
        ('Métadonnées', {
            'fields': ('time_spent', 'created_at')
        }),
    )
    
    # ═══════════════════════════════════════════════════════════════════
    # MÉTHODE 1 : Afficher le TEXTE (source ou annoté selon le type)
    # ═══════════════════════════════════════════════════════════════════
    def get_texte_complet(self, obj):
        """
        Retourne le texte associé à l'annotation :
        - Pour audio→texte : le texte annoté (transcription)
        - Pour texte→audio : le texte source (text_sample.content)
        """
        if obj.annotation_type == 'audio_to_text':
            # Annotation audio→texte : afficher la transcription
            if obj.annotated_text:
                return obj.annotated_text[:50] + '...' if len(obj.annotated_text) > 50 else obj.annotated_text
            else:
                return '(Pas de transcription)'
        
        elif obj.annotation_type == 'text_to_audio':
            # Annotation texte→audio : afficher le texte source
            if obj.text_sample and obj.text_sample.content:
                return obj.text_sample.content[:50] + '...' if len(obj.text_sample.content) > 50 else obj.text_sample.content
            else:
                return '(Pas de texte source)'
        
        return '-'
    
    get_texte_complet.short_description = 'TEXTE ANNOTÉ'
    
    # ═══════════════════════════════════════════════════════════════════
    # MÉTHODE 2 : Afficher le CHEMIN AUDIO (source ou annoté selon le type)
    # ═══════════════════════════════════════════════════════════════════
    def get_audio_complet(self, obj):
        """
        Retourne le chemin du fichier audio associé :
        - Pour audio→texte : l'audio source (audio_sample.file_path)
        - Pour texte→audio : l'audio annoté (annotated_audio)
        """
        if obj.annotation_type == 'audio_to_text':
            # Annotation audio→texte : afficher l'audio source
            if obj.audio_sample and obj.audio_sample.file_path:
                return obj.audio_sample.file_path.name
            else:
                return '(Pas d\'audio source)'
        
        elif obj.annotation_type == 'text_to_audio':
            # Annotation texte→audio : afficher l'audio annoté
            if obj.annotated_audio:
                return obj.annotated_audio.name
            else:
                return '(Pas d\'audio annoté)'
        
        return '-'
    
    get_audio_complet.short_description = 'AUDIO'
# @admin.register(Annotation)
# class AnnotationAdmin(admin.ModelAdmin):
#     """Interface admin pour gérer les annotations."""
    
#     # ✅ AJOUTER annotated_text et annotated_audio DANS list_display
#     list_display = [
#         'id', 
#         'user', 
#         'annotation_type', 
#         'get_annotated_text_preview',
#         'has_audio',
#         'time_spent', 
#         'created_at'
#     ]
#     list_filter = ['annotation_type', 'created_at']
#     search_fields = ['user__email', 'user__nom', 'annotated_text']
#     ordering = ['-created_at']
#     readonly_fields = ['created_at']
#     raw_id_fields = ['user', 'audio_sample', 'text_sample']
    
#     # ✅ Afficher toutes les colonnes dans le formulaire de détail
#     fieldsets = (
#         ('Utilisateur', {
#             'fields': ('user',)
#         }),
#         ('Sources', {
#             'fields': ('audio_sample', 'text_sample')
#         }),
#         ('Annotation', {
#             'fields': ('annotation_type', 'annotated_text', 'annotated_audio')
#         }),
#         ('Métadonnées', {
#             'fields': ('time_spent', 'created_at')
#         }),
#     )
    
#     # Méthode pour afficher un aperçu du texte annoté
#     def get_annotated_text_preview(self, obj):
#         if obj.annotated_text:
#             return obj.annotated_text[:30] + '...' if len(obj.annotated_text) > 30 else obj.annotated_text
#         return '-'
#     get_annotated_text_preview.short_description = 'Texte annoté'
    
#     # Méthode pour indiquer si un audio est présent
#     def has_audio(self, obj):
#         return '✓' if obj.annotated_audio else '✗'
#     has_audio.short_description = 'Audio'