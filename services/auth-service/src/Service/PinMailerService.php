<?php

namespace App\Service;

use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Component\Mailer\MailerInterface;

/**
 * Concrete implementation of PinNotifierInterface using Symfony Mailer.
 * OCP: to add SMS support, create PinSmsService implementing the same interface.
 */
class PinMailerService implements PinNotifierInterface
{
    public function __construct(
        private readonly MailerInterface $mailer,
        private readonly string $fromAddress,
        private readonly string $frontendUrl,
    ) {
    }

    public function sendPin(string $email, string $firstName, string $pin): void
    {
        $verifyLink = sprintf(
            '%s/verify-pin?email=%s',
            rtrim($this->frontendUrl, '/'),
            urlencode($email)
        );

        $message = (new TemplatedEmail())
            ->from($this->fromAddress)
            ->to($email)
            ->subject('IrriClim — Votre code de vérification')
            ->htmlTemplate('emails/pin_verification.html.twig')
            ->text("Bonjour {$firstName},\n\nVotre code de vérification est : {$pin}\n\nCe code expire dans 15 minutes.")
            ->context([
                'firstName' => $firstName,
                'pin' => $pin,
                'verifyLink' => $verifyLink,
            ]);

        $this->mailer->send($message);
    }
}
