<?php
namespace App\DTO;

use Symfony\Component\Validator\Constraints as Assert;

class ForgotPasswordRequest
{
    #[Assert\NotBlank(message: "l'email est requis. ")]
    #[Assert\Email(message: "L'email n'est pas valide.")]
    public string $email;

    public static function fromArray(array $data): self
        {
            $dto = new self();
            $dto->email = trim((string) ($data['email'] ?? ''));
            return $dto;
        }
}