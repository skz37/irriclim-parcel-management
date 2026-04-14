<?php

namespace App\Service;

interface PinNotifierInterface
{
    /**
     * Send the plain-text PIN to the given email address.
     * The PIN must NOT be hashed at this point.
     */
    public function sendPin(string $email, string $firstName, string $pin): void;
}
