from django.shortcuts import render

# Create your views here.
# backend/apps/accounts/views.py
from rest_framework import status, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView
from django.contrib.auth import authenticate

from .utils import send_verification_email
from .utils import is_verification_token_valid

from .models import CustomUser
from .serializers import RegisterSerializer, UserProfileSerializer, ChangePasswordSerializer

from django.core.mail import send_mail
from django.conf import settings
import secrets

# class RegisterView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         serializer = RegisterSerializer(data=request.data)

#         if serializer.is_valid():
#             user = serializer.save()
            
#             # ✅ ENVOYER L'EMAIL DE VÉRIFICATION
#             try:
#                 send_verification_email(user)
#             except Exception as e:
#                 # Si l'envoi échoue, log l'erreur mais ne bloque pas l'inscription
#                 print(f"Erreur envoi email: {e}")
            
#             # NE PAS générer de tokens tout de suite
#             # L'utilisateur doit d'abord vérifier son email
            
#             return Response({
#                 'message': 'Compte créé avec succès. Veuillez vérifier votre email pour activer votre compte.',
#                 'email': user.email,
#             }, status=status.HTTP_201_CREATED)

#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class RegisterView(APIView):
    """
    POST /api/auth/register/
    Inscription d'un nouvel utilisateur.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            try:
                user = serializer.save()
                
                # ✅ ENVOYER L'EMAIL DE VÉRIFICATION
                try:
                    send_verification_email(user)
                    email_sent = True
                except Exception as e:
                    print(f"Erreur envoi email: {e}")
                    email_sent = False
                
                # ✅ RETOURNER UN MESSAGE DE SUCCÈS (pas de tokens)
                return Response({
                    'message': 'Compte créé avec succès. Un email de vérification a été envoyé.',
                    'email': user.email,
                    'email_sent': email_sent,
                }, status=status.HTTP_201_CREATED)
                
            except Exception as e:
                # Erreur lors de la création
                return Response(
                    {'error': f'Erreur lors de la création du compte: {str(e)}'},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )

        # ✅ RETOURNER LES ERREURS SPÉCIFIQUES PAR CHAMP
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyEmailView(APIView):
    """
    GET /api/auth/verify-email/<token>
    Vérifie l'email de l'utilisateur via le token.
    """
    permission_classes = [AllowAny]

    def get(self, request, token):
        try:
            user = CustomUser.objects.get(verification_token=token)
            
            # Vérifier si le token est encore valide
            if not is_verification_token_valid(user):
                return Response(
                    {'error': 'Le lien de vérification a expiré. Veuillez demander un nouveau lien.'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Vérifier l'email
            user.email_verified = True
            user.is_active = True  # Activer le compte
            user.verification_token = None  # Supprimer le token
            user.save()
            
            # Générer les tokens JWT
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'message': 'Email vérifié avec succès ! Vous pouvez maintenant vous connecter.',
                'tokens': {
                    'access': str(refresh.access_token),
                    'refresh': str(refresh),
                }
            }, status=status.HTTP_200_OK)
            
        except CustomUser.DoesNotExist:
            return Response(
                {'error': 'Lien de vérification invalide.'},
                status=status.HTTP_404_NOT_FOUND
            )


class ResendVerificationEmailView(APIView):
    """
    POST /api/auth/resend-verification
    Renvoie un email de vérification.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        
        try:
            user = CustomUser.objects.get(email=email)
            
            if user.email_verified:
                return Response(
                    {'message': 'Cet email est déjà vérifié.'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            send_verification_email(user)
            
            return Response(
                {'message': 'Email de vérification renvoyé avec succès.'},
                status=status.HTTP_200_OK
            )
            
        except CustomUser.DoesNotExist:
            return Response(
                {'error': 'Aucun compte trouvé avec cet email.'},
                status=status.HTTP_404_NOT_FOUND
            )

class LoginView(APIView):
    """
    POST /api/auth/login
    Connexion avec email + mot de passe.
    Retourne les tokens JWT access et refresh.
    Accessible sans authentification.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        email    = request.data.get('email', '').lower().strip()
        password = request.data.get('password', '')

        if not email or not password:
            return Response(
                {'error': 'Email et mot de passe sont obligatoires.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Authentifier avec Django
        user = authenticate(request, username=email, password=password)

        if user is None:
            return Response(
                {'error': 'Email ou mot de passe incorrect.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if not user.is_active:
            return Response(
                {'error': 'Ce compte est désactivé.'},
                status=status.HTTP_403_FORBIDDEN
            )

        # Générer les tokens JWT
        refresh = RefreshToken.for_user(user)

        return Response({
            'message': f'Bienvenue, {user.get_full_name()} !',
            'user': UserProfileSerializer(user).data,
            'tokens': {
                'access':  str(refresh.access_token),
                'refresh': str(refresh),
            }
        }, status=status.HTTP_200_OK)


class MeView(APIView):
    """
    GET  /api/auth/me  → Retourne le profil de l'utilisateur connecté
    PUT  /api/auth/me  → Met à jour le profil (sauf email et mot de passe)
    Requiert un token JWT valide dans le header Authorization.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request):
        serializer = UserProfileSerializer(
            request.user,
            data=request.data,
            partial=True   # Permet de n'envoyer que les champs à modifier
        )
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Profil mis à jour.',
                'user': serializer.data
            }, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutView(APIView):
    """
    POST /api/auth/logout
    Invalide le refresh token (blacklist).
    Requiert un token JWT valide.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data.get('refresh')
            if not refresh_token:
                return Response(
                    {'error': 'Refresh token requis.'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            token = RefreshToken(refresh_token)
            token.blacklist()
            return Response(
                {'message': 'Déconnexion réussie.'},
                status=status.HTTP_200_OK
            )
        except Exception:
            return Response(
                {'error': 'Token invalide ou déjà révoqué.'},
                status=status.HTTP_400_BAD_REQUEST
            )


class ChangePasswordView(APIView):
    """
    POST /api/auth/change-password
    Change le mot de passe de l'utilisateur connecté.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)

        if serializer.is_valid():
            user = request.user
            # Vérifier l'ancien mot de passe
            if not user.check_password(serializer.validated_data['old_password']):
                return Response(
                    {'error': 'Ancien mot de passe incorrect.'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            user.set_password(serializer.validated_data['new_password'])
            user.save()
            return Response(
                {'message': 'Mot de passe modifié avec succès.'},
                status=status.HTTP_200_OK
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class ForgotPasswordView(APIView):
    """
    POST /api/auth/forgot-password/
    Envoie un email de réinitialisation.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        
        try:
            user = CustomUser.objects.get(email=email)
        except CustomUser.DoesNotExist:
            # Ne pas révéler si l'email existe ou non (sécurité)
            return Response(
                {'message': 'Si cet email existe, un lien de réinitialisation a été envoyé.'},
                status=status.HTTP_200_OK
            )
        
        # Générer un token
        token = secrets.token_urlsafe(32)
        user.verification_token = token
        user.verification_token_created = timezone.now()
        user.save()
        
        # Envoyer l'email
        reset_link = f"{settings.FRONTEND_URL}/reset-password/{token}"
        
        subject = "Réinitialisation de votre mot de passe — ASR Annotation"
        message = f"""
Bonjour {user.get_full_name()},

Vous avez demandé la réinitialisation de votre mot de passe.

Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe :
{reset_link}

Ce lien est valide pendant 1 heure.

Si vous n'avez pas fait cette demande, ignorez cet email.

Cordialement,
L'équipe ASR Annotation
        """
        
        try:
            send_mail(
                subject,
                message,
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                fail_silently=False,
            )
        except Exception as e:
            print(f"Erreur envoi email: {e}")
        
        return Response(
            {'message': 'Si cet email existe, un lien de réinitialisation a été envoyé.'},
            status=status.HTTP_200_OK
        )


class ResetPasswordView(APIView):
    """
    POST /api/auth/reset-password/<token>/
    Réinitialise le mot de passe.
    """
    permission_classes = [AllowAny]

    def post(self, request, token):
        new_password = request.data.get('password')
        confirm_password = request.data.get('confirm_password')
        
        if not new_password or not confirm_password:
            return Response(
                {'error': 'Les deux mots de passe sont requis.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if new_password != confirm_password:
            return Response(
                {'error': 'Les mots de passe ne correspondent pas.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if len(new_password) < 8:
            return Response(
                {'error': 'Le mot de passe doit contenir au moins 8 caractères.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            user = CustomUser.objects.get(verification_token=token)
        except CustomUser.DoesNotExist:
            return Response(
                {'error': 'Lien de réinitialisation invalide.'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Vérifier si le token est encore valide (1 heure)
        if not user.verification_token_created:
            return Response(
                {'error': 'Lien de réinitialisation invalide.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        expiration_time = user.verification_token_created + timedelta(hours=1)
        if timezone.now() > expiration_time:
            return Response(
                {'error': 'Le lien de réinitialisation a expiré.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Changer le mot de passe
        user.set_password(new_password)
        user.verification_token = None
        user.save()
        
        return Response(
            {'message': 'Mot de passe réinitialisé avec succès.'},
            status=status.HTTP_200_OK
        )