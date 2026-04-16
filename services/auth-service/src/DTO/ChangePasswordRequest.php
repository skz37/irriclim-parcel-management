<?php

namespace App\DTO;

use Symfony\Component\Validator\Constraints as Assert;

class ChangePasswordRequest
{
    #[Assert\NotBlank(message: 'L\'ancien mot de passe est obligatoire.')]
    private string $oldPassword = '';

    #[Assert\NotBlank(message: 'Le nouveau mot de passe est obligatoire.')]
    #[Assert\Length(min: 8, minMessage: 'Le mot de passe doit faire au moins {{ limit }} caractères.')]
    private string $newPassword = '';

    public function getOldPassword(): string
    {
        return $this->oldPassword;
    }

    public function getNewPassword(): string
    {
        return $this->newPassword;
    }

    public static function fromArray(array $data): self
    {
        $dto = new self();
        $dto->oldPassword = $data['oldPassword'] ?? '';
        $dto->newPassword = $data['newPassword'] ?? '';

        return $dto;
    }
}
