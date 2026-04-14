<?php

namespace App\Security;

use Lexik\Bundle\JWTAuthenticationBundle\Event\AuthenticationFailureEvent;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Core\Exception\DisabledException;
use Symfony\Component\Security\Core\Exception\LockedException;
use Symfony\Component\Security\Http\Authentication\AuthenticationFailureHandlerInterface;

class AuthenticationFailureHandler implements AuthenticationFailureHandlerInterface
{
    public function onAuthenticationFailure(Request $request, AuthenticationException $exception): JsonResponse
    {
        $message = match (true) {
        $exception instanceof DisabledException                                           => 'Votre compte n\'est pas encore activé. Veuillez vérifier votre email.',
        $exception instanceof LockedException                                             => 'Votre compte a été banni.',
        $exception->getPrevious() instanceof DisabledException                            => 'Votre compte n\'est pas encore activé. Veuillez vérifier votre email.',
        $exception->getPrevious() instanceof LockedException                              => 'Votre compte a été banni.',
        default                                                                           => 'Email ou mot de passe incorrect.',
        };

        return new JsonResponse([
            'success' => false,
            'message' => $message,
        ], Response::HTTP_UNAUTHORIZED);
    }
}