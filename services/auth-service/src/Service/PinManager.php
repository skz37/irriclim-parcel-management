<?php

namespace App\Service;

use App\Entity\User;

/**
 * SRP: Implementation of PinManagerInterface.
 */
class PinManager implements PinManagerInterface
{
    /**
     * Generates a cryptographically secure 6-digit PIN.
     */
    public function generatePin(): string
    {
        return str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    }

    /**
     * Hashes the PIN for secure storage.
     */
    public function hashPin(string $pin): string
    {
        return password_hash($pin, PASSWORD_BCRYPT);
    }

    /**
     * Verifies the PIN against the hashed version.
     */
    public function verifyPin(string $pin, string $hash): bool
    {
        return password_verify($pin, $hash);
    }

    /**
     * Prepares the user for PIN verification (sets pinHash, pinExpiresAt, pinAttempts).
     */
    public function prepareUserForVerification(User $user, string $pinHash, int $ttlMinutes = 15): void
    {
        $user->setPinHash($pinHash);
        $user->setPinExpiresAt(new \DateTimeImmutable(sprintf('+%d minutes', $ttlMinutes)));
        $user->setPinAttempts(0);
    }
}
