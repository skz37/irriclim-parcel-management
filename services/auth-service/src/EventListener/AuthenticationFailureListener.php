<?php

namespace App\EventListener;

use Lexik\Bundle\JWTAuthenticationBundle\Event\AuthenticationFailureEvent;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\DisabledException;
use Symfony\Component\Security\Core\Exception\LockedException;

/**
 * SRP: Responsibility = Format authentication failure responses as JSON.
 * This ensures that specific exceptions (like AccountStatusException) return 403 for React.
 */
class AuthenticationFailureListener
{
    public function onAuthenticationFailureResponse(AuthenticationFailureEvent $event): void
    {
        $exception = $event->getException();
        $message = 'Identifiants invalides.';
        $statusCode = Response::HTTP_UNAUTHORIZED; // 401

        if ($exception->getPrevious() instanceof DisabledException || $exception instanceof DisabledException) {
            $message = $exception->getMessage();
            $statusCode = Response::HTTP_FORBIDDEN; // 403
        }

        if ($exception->getPrevious() instanceof LockedException || $exception instanceof LockedException) {
            $message = $exception->getMessage();
            $statusCode = Response::HTTP_FORBIDDEN; // 403
        }

        $response = new JsonResponse([
            'success' => false,
            'message' => $message,
        ], $statusCode);

        $event->setResponse($response);
    }
}
