<?php

namespace App\DTO;

use Symfony\Component\Validator\Constraints as Assert;

final class VerifyPinRequest
{
    public function __construct(
        #[Assert\NotBlank(message: 'Email est obligatoire.')]
        #[Assert\Email(message: 'Email "{{ value }}" non valide.')]
        private string $email = '',

        #[Assert\NotBlank(message: 'Le code PIN est obligatoire.')]
        #[Assert\Regex(
            pattern: '/^\d{6}$/',
            message: 'Le code PIN doit contenir exactement 6 chiffres.'
        )]
        private string $pin = '',
    ) {
    }

    public static function fromArray(array $data): self
    {
        return new self(
            email: trim((string) ($data['email'] ?? '')),
            pin: trim((string) ($data['pin'] ?? '')),
        );
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getPin(): string
    {
        return $this->pin;
    }
}
