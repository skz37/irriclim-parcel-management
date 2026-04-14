<?php

namespace App\Enum;

/**
 * PHP 8.3 Enum for User lifecycle status.
 * SOLID: Open/Closed (easy to add new statuses like SUSPENDED/DELETED).
 */
enum UserStatus: string
{
    case PENDING = 'pending';
    case ACTIVE  = 'active';
    case BANNED  = 'banned';

    public function label(): string
    {
        return match($this) {
            self::PENDING => 'En attente de vérification',
            self::ACTIVE  => 'Actif',
            self::BANNED  => 'Banni',
        };
    }
}
