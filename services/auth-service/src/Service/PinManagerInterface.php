<?php

namespace App\Service;

use App\Entity\User;

/**
 * DIP: Interface for handling PIN generation, hashing, and verification.
 */
interface PinManagerInterface
{
    /**
     * Generates a cryptographically secure 6-digit PIN.
     */
    public function generatePin(): string;

    /**
     * Hashes the PIN for secure storage.
     */
    public function hashPin(string $pin): string;

    /**
     * Verifies the PIN against the hashed version.
     */
    public function verifyPin(string $pin, string $hash): bool;

    /**
     * Prepares the user for PIN verification (sets pinHash, pinExpiresAt, pinAttempts).
     */
    public function prepareUserForVerification(User $user, string $pinHash, int $ttlMinutes = 15): void;
}
