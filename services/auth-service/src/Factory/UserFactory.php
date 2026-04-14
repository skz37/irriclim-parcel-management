<?php

namespace App\Factory;

use App\DTO\RegisterRequest;
use App\Entity\User;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class UserFactory
{
    public function __construct(
        private UserPasswordHasherInterface $passwordHasher,
    ) {
    }

    public function createFromRequest(RegisterRequest $request): User
    {
        $user = new User();
        $user->setEmail($request->getEmail());
        $user->setFirstName($request->getFirstName());
        $user->setLastName($request->getLastName());
        $user->setRoles(['ROLE_USER']);
        $user->setCreatedAt(new \DateTimeImmutable());
        $user->setPassword($this->passwordHasher->hashPassword($user, $request->getPassword()));
        $user->setStatus(\App\Enum\UserStatus::PENDING);

        return $user;
    }
}
