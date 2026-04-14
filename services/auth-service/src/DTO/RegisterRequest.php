<?php

namespace App\DTO;

use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Validator\Constraints as Assert;

// UniqueEntity removed: duplicate check is now in RegistrationService (SRP)
final class RegisterRequest
{
    private string $hashedPassword = '';

    public function __construct(
        #[Assert\NotBlank(message: 'Email est obligatoire.')]
        #[Assert\Email(message: 'Email "{{ value }}" non valide.')]
        private string $email = '',

        #[Assert\NotBlank(message: 'Le mot de passe est obligatoire.')]
        #[Assert\Regex(
            pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/',
            message: 'Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre.'
        )]
        private string $password = '',

        #[Assert\NotBlank(message: 'La confirmation du mot de passe est obligatoire.')]
        #[Assert\EqualTo(
            propertyPath: 'password',
            message: 'La confirmation du mot de passe ne correspond pas.'
        )]
        private string $passwordConfirmation = '',

        #[Assert\NotBlank(message: 'Le prénom est obligatoire.')]
        #[Assert\Length(max: 100)]
        private string $firstName = '',

        #[Assert\NotBlank(message: 'Le nom est obligatoire.')]
        #[Assert\Length(max: 100)]
        private string $lastName = '',
    ) {
    }

    public static function fromArray(array $data): self
    {
        return new self(
            email: trim((string) ($data['email'] ?? '')),
            password: (string) ($data['password'] ?? ''),
            passwordConfirmation: (string) ($data['passwordConfirmation'] ?? ''),
            firstName: trim((string) ($data['firstName'] ?? '')),
            lastName: trim((string) ($data['lastName'] ?? '')),
        );
    }

    /**
     * Hash the plain password using a temporary User shell.
     * Must be called in the controller AFTER validation,
     * BEFORE passing the DTO to RegistrationService.
     */
    public function hashPassword(UserPasswordHasherInterface $hasher, UserInterface $userShell): void
    {
        $this->hashedPassword = $hasher->hashPassword($userShell, $this->password);
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getPassword(): string
    {
        return $this->password;
    }

    public function getpasswordConfirmation(): string
    {
        return $this->passwordConfirmation;
    }

    public function getHashedPassword(): string
    {
        return $this->hashedPassword;
    }

    public function getFirstName(): string
    {
        return $this->firstName;
    }

    public function getLastName(): string
    {
        return $this->lastName;
    }
}
