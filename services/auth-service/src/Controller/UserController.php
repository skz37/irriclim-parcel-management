<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use App\DTO\UpdatePasswordRequest;
use App\Service\UserPasswordService;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/auth')]
class UserController extends AbstractController
{
    #[Route('/me', name: 'app_user_me', methods: ['GET'])]
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
    public function getMe(): JsonResponse
    {
        $user = $this->getUser(); // Hna Symfony kigib l-User men l-Token

        return $this->json([

            'id' => $user->getId(),
            'email' => $user->getUserIdentifier(),
            'roles' => $user->getRoles(),
            'status' => $user->getStatus()->value,

        ]);
    }

    #[Route('/change-password', name: 'app_user_change_password', methods: ['PUT'])]
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
    public function changePassword(Request $request, UserPasswordService $passwordService, ValidatorInterface $validator): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $dto = UpdatePasswordRequest::fromArray($data);

        $errors = $validator->validate($dto);
        if ($errors->count() > 0) {
            return $this->json(['success' => false, 'message' => 'Vérifiez la complexité du nouveau mot de passe et sa confirmation.'], 422);
        }

        try {
            // $this->getUser() renvoie l'entité User car on est protégé par le JWT
            $passwordService->changePassword($this->getUser(), $dto);
            return $this->json(['success' => true, 'message' => 'Mot de passe mis à jour avec succès.']);
        } catch (\Exception $e) {
            return $this->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }


}
