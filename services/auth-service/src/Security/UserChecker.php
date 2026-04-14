<?php

namespace App\Security;

use App\Entity\User;
use Symfony\Component\Security\Core\Exception\DisabledException;
use Symfony\Component\Security\Core\Exception\LockedException;
use Symfony\Component\Security\Core\User\UserCheckerInterface;
use Symfony\Component\Security\Core\User\UserInterface;

/**
 * SRP: Responsibility = Verify user status during authentication.
 * SOLID: Separation of credentials verification and account status verification.
 */
class UserChecker implements UserCheckerInterface
{
    public function checkPreAuth(UserInterface $user): void
    {
        if (!$user instanceof User) {
            return;
        }

        if ($user->isBanned()) {
            // User is banned, throw a LockedException
            throw new LockedException('Votre compte a été banni par un administrateur.');
        }

        if ($user->isPending()) {
            // User is still pending verification, throw a DisabledException
            throw new DisabledException('Votre compte n\'est pas encore activé. Veuillez vérifier votre email.');
        }
    }

    public function checkPostAuth(UserInterface $user): void
    {
        // No checks needed after authentication in this context
    }
}
