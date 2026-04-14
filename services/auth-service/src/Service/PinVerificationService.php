<?php

namespace App\Service;

use App\Entity\User;
use App\Repository\UserRepository;
use Symfony\Component\HttpKernel\Exception\GoneHttpException;
use Symfony\Component\HttpKernel\Exception\TooManyRequestsHttpException;
use Symfony\Component\HttpKernel\Exception\UnauthorizedHttpException;

/**
 * SRP: Sole responsibility = verify the PIN and activate the account.
 * SOLID: Depends on abstractions (PinManagerInterface) and specialized managers (UserStatusManager).
 */
class PinVerificationService implements PinVerificationServiceInterface
{
    private const MAX_ATTEMPTS = 5;

    public function __construct(
        private readonly UserRepository $userRepository,
        private readonly PinManagerInterface $pinManager,
        private readonly UserStatusManager $statusManager,
    ) {
    }

    public function verify(string $email, string $pin): User
    {
        $user = $this->userRepository->findOneByEmail($email);

        // Check if user exists and is in PENDING status
        if ($user === null || !$user->isPending()) {
            // Generic 401 to avoid email enumeration
            throw new UnauthorizedHttpException('', 'Code ou email invalide.');
        }

        // Check expiry
        if ($user->isPinExpired()) {
            throw new GoneHttpException('Votre code PIN a expiré. Veuillez recommencer inscription pour recevoir un nouveau code');
        }

        // Check attempt limit
        if ($user->getPinAttempts() >= self::MAX_ATTEMPTS) {
            throw new TooManyRequestsHttpException(null, 'Trop de tentatives. Veuillez vous réinscrire.');
        }

        // PIN comparison via PinManager
        if (!$this->pinManager->verifyPin($pin, $user->getPinHash())) {
            $user->incrementPinAttempts();
            $this->userRepository->save($user, true);
            throw new UnauthorizedHttpException('', 'Code PIN incorrect.');
        }

        // All checks pass: Activate the user
        $this->statusManager->activate($user);

        return $user;
    }
}
