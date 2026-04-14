<?php

namespace App\Service;

use App\DTO\RegisterRequest;

/**
 * DIP: Interface for RegistrationService.
 */
interface RegistrationServiceInterface
{
    public function initiate(RegisterRequest $request): void;
}
