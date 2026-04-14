<?php

namespace App\Service;

use App\Entity\User;

/**
 * DIP: Interface for PinVerificationService.
 */
interface PinVerificationServiceInterface
{
    public function verify(string $email, string $pin): User;
}
