# backend/apps/accounts/serializers.py
from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import CustomUser
from django.core.exceptions import ValidationError


# class RegisterSerializer(serializers.ModelSerializer):
#     password = serializers.CharField(write_only=True, min_length=8)
#     confirm_password = serializers.CharField(write_only=True)

#     class Meta:
#         model = CustomUser
#         fields = [
#             'email', 'nom', 'prenom', 'age', 'region',
#             'etablissement',  # ✅ Pas dans required
#             'accent', 'password', 'confirm_password'
#         ]

#     def validate(self, data):
#         if data['password'] != data['confirm_password']:
#             raise serializers.ValidationError(
#                 {"confirm_password": "Les mots de passe ne correspondent pas."}
#             )
#         return data

#     def create(self, validated_data):
#         validated_data.pop('confirm_password')
        
#         # ✅ Établissement peut être vide
#         etablissement = validated_data.get('etablissement', '')
        
#         user = CustomUser.objects.create_user(
#             email=validated_data['email'],
#             nom=validated_data['nom'],
#             prenom=validated_data['prenom'],
#             age=validated_data['age'],
#             region=validated_data['region'],
#             etablissement=etablissement,  # ✅ Peut être vide
#             accent=validated_data['accent'],
#             password=validated_data['password'],
#         )
        
#         return user

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = [
            'email', 'nom', 'prenom', 'age', 'region',
            'etablissement', 'accent', 'password', 'confirm_password'
        ]

    def validate_email(self, value):
        """Vérifier que l'email n'existe pas déjà."""
        if CustomUser.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                "Un compte avec cet email existe déjà."
            )
        return value

    def validate_password(self, value):
        """Valider la force du mot de passe."""
        if len(value) < 8:
            raise serializers.ValidationError(
                "Le mot de passe doit contenir au moins 8 caractères."
            )
        
        # Vérifier la complexité
        if value.isdigit():
            raise serializers.ValidationError(
                "Le mot de passe ne peut pas être entièrement numérique."
            )
        
        if value.lower() == value:
            raise serializers.ValidationError(
                "Le mot de passe doit contenir au moins une majuscule."
            )
        
        return value

    def validate(self, data):
        """Validation croisée."""
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                "confirm_password": "Les mots de passe ne correspondent pas."
            })
        return data

    def create(self, validated_data):
        """Créer l'utilisateur."""
        validated_data.pop('confirm_password')
        
        user = CustomUser.objects.create_user(
            email=validated_data['email'],
            nom=validated_data['nom'],
            prenom=validated_data['prenom'],
            age=validated_data['age'],
            region=validated_data['region'],
            etablissement=validated_data.get('etablissement', ''),
            accent=validated_data['accent'],
            password=validated_data['password'],
        )
        
        # ✅ Utilisateur créé mais pas actif tant que l'email n'est pas vérifié
        user.is_active = False
        user.save()
        
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer pour afficher/modifier le profil utilisateur."""

    full_name              = serializers.SerializerMethodField()
    annotation_time_hours  = serializers.SerializerMethodField()

    class Meta:
        model  = CustomUser
        fields = [
            'id', 'nom', 'prenom', 'full_name', 'email',
            'age', 'region', 'etablissement', 'accent',
            'annotation_mode', 'total_annotation_time',
            'annotation_time_hours', 'created_at'
        ]
        read_only_fields = ['id', 'email', 'created_at',
                            'total_annotation_time', 'annotation_time_hours']

    def get_full_name(self, obj):
        return obj.get_full_name()

    def get_annotation_time_hours(self, obj):
        return obj.get_annotation_time_hours()


class ChangePasswordSerializer(serializers.Serializer):
    """Serializer pour changer le mot de passe."""

    old_password     = serializers.CharField(required=True, write_only=True)
    new_password     = serializers.CharField(required=True, write_only=True,
                                              validators=[validate_password])
    confirm_password = serializers.CharField(required=True, write_only=True)

    def validate(self, attrs):
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError(
                {"confirm_password": "Les nouveaux mots de passe ne correspondent pas."}
            )
        return attrs