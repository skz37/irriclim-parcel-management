# Utilisation de PHP 8.3 FPM sur Alpine pour la légèreté
FROM php:8.3-fpm-alpine

# Paramètres de base
ENV APP_HOME /var/www/html
WORKDIR $APP_HOME

# 1. Installation des dépendances système nécessaires
RUN apk add --no-cache \
    bash \
    git \
    unzip \
    icu-dev \
    libpq-dev \
    libzip-dev \
    libxml2-dev \
    autoconf \
    g++ \
    make \
    linux-headers

# 2. Installation des extensions PHP (Harmonisation Prof + IrriClim)
RUN docker-php-ext-install \
    pdo_pgsql \
    intl \
    zip \
    sockets \
    opcache \
    bcmath

# 3. Installation de Xdebug (pour le debug) et APCu (pour la performance) via PECL
RUN pecl install xdebug apcu \
    && docker-php-ext-enable xdebug apcu

# 4. Installation de Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# 5. Gestion des permissions (on utilise l'utilisateur www-data d'Alpine)
RUN chown -R www-data:www-data $APP_HOME

# On repasse en utilisateur root pour les dernières configs si besoin, 
# mais FPM tournera en www-data
USER root

EXPOSE 9000
CMD ["php-fpm"]