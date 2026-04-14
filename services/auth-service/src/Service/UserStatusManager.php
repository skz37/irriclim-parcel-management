<?php

namespace App\Service;

use App\Entity\User;
use App\Enum\UserStatus;
use Doctrine\ORM\EntityManagerInterface;

/**
 * SRP: Responsibility = Secure transition of user status.
 * SOLID: Separation of status transition logic from entity manipulation.
 */
class UserStatusManager
{
    public function __construct(
        private readonly EntityManagerInterface $em
    ) {
    }

    /**
     * Activates a user by clearing PIN data and setting status to ACTIVE.
     */
    public function activate(User $user, bool $flush = true): void
    {
        $user->setStatus(UserStatus::ACTIVE);
        $user->setPinHash(null);
        $user->setPinExpiresAt(null);
        $user->setPinAttempts(0);

        if ($flush) {
            $this->em->flush();
        }
    }

    /**
     * Bans a user.
     */
    public function ban(User $user, bool $flush = true): void
    {
        $user->setStatus(UserStatus::BANNED);

        if ($flush) {
            $this->em->flush();
        }
    }
}
