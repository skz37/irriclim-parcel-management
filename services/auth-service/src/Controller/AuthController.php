<?php

namespace App\Controller;

use App\DTO\RegisterRequest;
use App\DTO\VerifyPinRequest;
use App\Entity\User;
use App\Service\PinVerificationServiceInterface;
use App\Service\RegistrationServiceInterface;
use App\Service\UserPasswordService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use App\DTO\ForgotPasswordRequest;
use App\DTO\UpdatePasswordRequest;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use Symfony\Component\Validator\ConstraintViolationListInterface;

use App\Repository\UserRepository;

#[Route('/api/auth', name: 'api_auth_')]
class AuthController extends AbstractController
{
    public function __construct(
        private readonly RegistrationServiceInterface $registrationService,
        private readonly PinVerificationServiceInterface $pinVerificationService,
        private readonly ValidatorInterface $validator,
        private readonly UserPasswordHasherInterface $passwordHasher,
        private readonly UserRepository $userRepository,
    ) {
    }

    #[Route('/register', name: 'register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $registerRequest = RegisterRequest::fromArray($data);

        $errors = $this->validator->validate($registerRequest);
        if ($errors->count() > 0) {
            return $this->buildValidationErrorResponse($errors);
        }

        // Hash password here (controller has access to the hasher);
        // PendingUser stores the hash — no re-hashing at verification time.
        $registerRequest->hashPassword($this->passwordHasher, new User());

        try {
            $this->registrationService->initiate($registerRequest);

            return $this->json([
                'success' => true,
                'message' => 'Un code PIN a été envoyé à votre adresse email. Veuillez le saisir pour finaliser votre inscription.',
            ], Response::HTTP_ACCEPTED); // 202
        } catch (\Exception $e) {
            $statusCode = method_exists($e, 'getStatusCode')
                ? $e->getStatusCode()
                : Response::HTTP_INTERNAL_SERVER_ERROR;

            return $this->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], $statusCode);
        }
    }

    #[Route('/verify-pin', name: 'verify_pin', methods: ['POST'])]
    public function verifyPin(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $verifyRequest = VerifyPinRequest::fromArray($data);

        $errors = $this->validator->validate($verifyRequest);
        if ($errors->count() > 0) {
            return $this->buildValidationErrorResponse($errors);
        }

        try {
            $user = $this->pinVerificationService->verify(
                email: $verifyRequest->getEmail(),
                pin: $verifyRequest->getPin(),
            );

            return $this->json([
                'success' => true,
                'message' => 'Compte créé avec succès.',
                'user' => [
                    'id' => $user->getId(),
                    'email' => $user->getEmail(),
                    'firstName' => $user->getFirstName(),
                    'lastName' => $user->getLastName(),
                    'roles' => $user->getRoles(),
                    'createdAt' => $user->getCreatedAt()?->format('Y-m-d H:i:s'),
                ],
            ], Response::HTTP_CREATED); // 201
        } catch (\Exception $e) {
            $statusCode = method_exists($e, 'getStatusCode')
                ? $e->getStatusCode()
                : Response::HTTP_INTERNAL_SERVER_ERROR;

            return $this->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], $statusCode);
        }
    }

    #[Route('/forgot-password', name: 'forgot_password', methods: ['POST'])]
    public function forgotPassword(Request $request, UserPasswordService $passwordService): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $dto = ForgotPasswordRequest::fromArray($data);

        $errors = $this->validator->validate($dto);

        if ($errors->count() > 0) {
            return $this->buildValidationErrorResponse($errors);
        }


        $passwordService->requestPasswordReset($dto);
        return $this->json([
            'success' => true,
            'message' => 'Si un compte existe, un lien de réinitialisation a été envoyé par email.'
        ]);
    }

    #[Route('/reset-password', name: 'reset_password', methods: ['POST'])]
    public function resetPassword(Request $request, UserPasswordService $passwordService): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $dto = UpdatePasswordRequest::fromArray($data);
        $errors = $this->validator->validate($dto);

        if ($errors->count() > 0) {
            return $this->buildValidationErrorResponse($errors);
        }

        try {
            $passwordService->resetPasswordWithToken($dto);
            return $this->json([
                'success' => true,
                'message' => 'Mot de passe réinitialisé avec succès.'
            ]);

        } catch (\Exception $e) {
            return $this->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }

    #[Route('/me', name: 'me', methods: ['GET'])]
    public function me(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        if (!$user) {
            return $this->json(['message' => 'Non authentifié'], Response::HTTP_UNAUTHORIZED);
        }

        return $this->json([
            'success' => true,
            'user' => [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'roles' => $user->getRoles(),
                'status' => $user->getStatus(),
                'createdAt' => $user->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            ]
        ]);
    }

    #[Route('/change-password', name: 'change_password', methods: ['POST'])]
    public function changePassword(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        if (!$user) {
            return $this->json(['message' => 'Non authentifié'], Response::HTTP_UNAUTHORIZED);
        }

        $data = json_decode($request->getContent(), true) ?? [];
        $passRequest = \App\DTO\ChangePasswordRequest::fromArray($data);

        $errors = $this->validator->validate($passRequest);
        if ($errors->count() > 0) {
            return $this->buildValidationErrorResponse($errors);
        }

        // Verify old password
        if (!$this->passwordHasher->isPasswordValid($user, $passRequest->getOldPassword())) {
            return $this->json([
                'success' => false,
                'message' => 'L\'ancien mot de passe est incorrect.'
            ], Response::HTTP_BAD_REQUEST);
        }

        // Hash and set new password
        $hashedPassword = $this->passwordHasher->hashPassword($user, $passRequest->getNewPassword());
        $user->setPassword($hashedPassword);
        $user->setUpdatedAt(new \DateTime());

        $this->userRepository->save($user, true);

        return $this->json([
            'success' => true,
            'message' => 'Mot de passe mis à jour avec succès.'
        ]);
    }

    #[Route('/login', name: 'login', methods: ['POST'])]
    public function login(): JsonResponse
    {
        // Handled by LexikJWT Bundle
        return $this->json(['message' => 'Check your security.yaml configuration']);
    }

    private function buildValidationErrorResponse(ConstraintViolationListInterface $errors): JsonResponse
    {
        $violations = [];
        foreach ($errors as $error) {
            $violations[] = [
                'field' => $error->getPropertyPath(),
                'message' => $error->getMessage(),
            ];
        }

        return $this->json([
            'success' => false,
            'message' => 'Données invalides.',
            'errors' => $violations,
        ], Response::HTTP_UNPROCESSABLE_ENTITY);
    }
}