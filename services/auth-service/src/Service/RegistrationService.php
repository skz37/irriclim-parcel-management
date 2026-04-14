<?php

namespace App\Service;

use App\DTO\RegisterRequest;
use App\Entity\User;
use App\Enum\UserStatus;
use App\Repository\UserRepository;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

/**
 * SRP: Sole responsibility = initiate the registration flow.
 * SOLID: Depends on abstractions (PinNotifierInterface, PinManagerInterface) and UserRepository.
 */
class RegistrationService implements RegistrationServiceInterface
{
    public function __construct(
        private readonly UserRepository $userRepository,
        private readonly PinManagerInterface $pinManager,
        private readonly PinNotifierInterface $pinNotifier,
    ) {
    }

    public function initiate(RegisterRequest $request): void
    {
        $existing = $this->userRepository->findOneByEmail($request->getEmail());

        if ($existing !== null) {
            // Case 1: Account is already ACTIVE - cannot register again.
            if ($existing->isActive()) {
                throw new ConflictHttpException('Un compte avec cet email existe déjà.');
            }

            // Case 2: Account is BANNED - cannot register.
            if ($existing->isBanned()) {
                throw new ConflictHttpException('Cet email est banni.');
            }

            // Case 3: Account is PENDING - refresh the PIN and update data.
            if (!$existing->isPinExpired()) {
            throw new ConflictHttpException('Une demande d\'inscription est déjà en cours. Vérifiez votre email ou attendez l\'expiration du code.');
            }
            // PIN expiré → on met à jour et on renvoie un nouveau PIN
            $this->updatePendingUser($existing, $request);
            $user = $existing;
        } else {
            // Case 4: No account exists - create a new one in PENDING status.
            $user = $this->createNewPendingUser($request);
        }

        // Generate and send PIN
        $pin = $this->pinManager->generatePin();
        $pinHash = $this->pinManager->hashPin($pin);
        
        $this->pinManager->prepareUserForVerification($user, $pinHash);
        
        $this->userRepository->save($user, true);

        // Notify user
        $this->pinNotifier->sendPin(
            email: $user->getEmail(),
            firstName: $user->getFirstName(),
            pin: $pin,
        );
    }

    private function createNewPendingUser(RegisterRequest $request): User
    {
        $user = new User();
        $user->setEmail($request->getEmail());
        $user->setFirstName($request->getFirstName());
        $user->setLastName($request->getLastName());
        $user->setPassword($request->getHashedPassword());
        $user->setStatus(UserStatus::PENDING);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->setRoles(['ROLE_USER']);

        return $user;
    }

    private function updatePendingUser(User $user, RegisterRequest $request): void
    {
        $user->setFirstName($request->getFirstName());
        $user->setLastName($request->getLastName());
        $user->setPassword($request->getHashedPassword());
        $user->setUpdatedAt(new \DateTime());
    }
}
