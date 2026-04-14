<?php
namespace App\DTO;

use Symfony\Component\Validator\Constraints as Assert;

class UpdatePasswordRequest
{
    public ?string $token = null;//optionnel : si user clique sur un lien email
    public ?string $currentPassword = null;//optionnel : si user est connecter et qu on modifie son profil

    #[Assert\NotBlank(message: "le nouveau mot de passe est requis. ")]
    #[Assert\Length(min: 8, minMessage: "Le mot de passe doit faire au moins 8 caractères. ")]

    public string $plainPassword;

    #[Assert\EqualTo(propertyPath: "plainPassword", message: "Les mots de passe ne correspondent pas. ")]

    public string $confirmPassword;
    public static function fromArray(array $data): self
    {
        $dto = new self();
        $token = $data['token'] ?? null;
        $dto->token = is_string($token) ? trim($token) : null;
        $current = $data['currentPassword'] ?? null;
        $dto->currentPassword = is_string($current) ? trim($current) : null;
        $dto->plainPassword = trim((string) ($data['newPassword'] ?? ''));
        $dto->confirmPassword = trim((string) ($data['confirmPassword'] ?? ''));

        return $dto;
    }
}