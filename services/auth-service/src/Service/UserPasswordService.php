<?php
namespace App\Service;

use App\DTO\ForgotPasswordRequest;
use App\DTO\UpdatePasswordRequest;
use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class UserPasswordService
{
    public function __construct(
        private readonly UserRepository $userRepository,
        private readonly EntityManagerInterface $em,
        private readonly UserPasswordHasherInterface $passwordHasher,
        private readonly MailerInterface $mailer,
        #[Autowire('%mailer.from_address%')] private readonly string $fromAddress,
        #[Autowire('%env(FRONTEND_URL)%')] private readonly string $frontendUrl
    ) {}

    // 1- Envoi de l'email de réinitialisation
    public function requestPasswordReset(ForgotPasswordRequest $dto): void
    {
        $email = trim((string) ($dto->email ?? ''));
        $user = $this->userRepository->findOneBy(['email' => $email]);
        
        // Sécurité : On fait semblant que tout va bien même si l'email n'existe pas ou n'est pas actif
        if (!$user || !$user->isActive()) { return; }

        $token = bin2hex(random_bytes(32)); // Token sécurisé de 64 caractères
        
        $user->setResetToken($token);
        // Expiration en UTC pour éviter les ambiguïtés de fuseau avec PostgreSQL "timestamp without time zone".
        $user->setResetTokenExpiresAt(
            (new \DateTimeImmutable('now', new \DateTimeZone('UTC')))->modify('+1 hour')
        );
        $this->em->flush();

        // Création du Magic Link
        $resetLink = rtrim($this->frontendUrl, '/') . '/reset-password?token=' . $token;

        $message = (new Email())
            ->from($this->fromAddress)
            ->to($user->getEmail())
            ->subject('Réinitialisation de votre mot de passe')
            ->html("<p>Cliquez ici pour choisir un nouveau mot de passe : <br><br> <a href='{$resetLink}' style='padding: 10px 20px; background-color: #2d6a4f; color: white; text-decoration: none;'>Réinitialiser mon mot de passe</a></p>");
        
        $this->mailer->send($message);
    }

    // 2- Validation du nouveau mot de passe via l'email
    public function resetPasswordWithToken(UpdatePasswordRequest $dto): void
    {
        $token = trim((string) ($dto->token ?? ''));
        if ($token === '') {
            throw new \Exception("Le lien de réinitialisation est invalide ou expiré.", 400);
        }

        $user = $this->userRepository->findOneBy(['resetToken' => $token]);
        $expiresAt = $user?->getResetTokenExpiresAt();

        if ($user === null || $expiresAt === null) {
            throw new \Exception("Le lien de réinitialisation est invalide ou expiré.", 400);
        }

        $nowUtc = new \DateTimeImmutable('now', new \DateTimeZone('UTC'));
        $expiresUtc = $expiresAt->setTimezone(new \DateTimeZone('UTC'));
        if ($expiresUtc->getTimestamp() < $nowUtc->getTimestamp()) {
            throw new \Exception("Le lien de réinitialisation est invalide ou expiré.", 400);
        }

        $user->setPassword($this->passwordHasher->hashPassword($user, $dto->plainPassword));
        $user->setResetToken(null);
        $user->setResetTokenExpiresAt(null);
        
        $this->em->flush();
    }

    // 3- Modification manuelle depuis le profil utilisateur connecté
    public function changePassword(User $user, UpdatePasswordRequest $dto): void
    {
        if (!$this->passwordHasher->isPasswordValid($user, $dto->currentPassword)) {
            throw new \Exception("L'ancien mot de passe est incorrect.", 400);
        }

        $user->setPassword($this->passwordHasher->hashPassword($user, $dto->plainPassword));
        $this->em->flush();
    }
}
