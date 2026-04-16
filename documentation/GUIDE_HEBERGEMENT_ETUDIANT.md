# Guide d'Hébergement (Spécial Projet Étudiant)

Héberger un projet microservices peut coûter cher. Voici la stratégie la plus efficace et gratuite (ou très peu coûteuse) pour un projet étudiant comme IrriClim.

## 1. Choisir le Serveur (Offres Étudiantes)
Pour faire tourner 8+ conteneurs, il vous faut au moins **4 Go de RAM**.
*   **Oracle Cloud (Free Tier)** : C'est le Graal. Ils offrent des instances "ARM Ampere" avec jusqu'à **24 Go de RAM gratuitement**. C'est parfait pour ce projet.
*   **GitHub Student Developer Pack** : Offre des crédits (50$-100$) sur **DigitalOcean**, **Azure** ou **AWS**.
*   **Hetzner** : Si vous devez payer, c'est le moins cher (environ 5€/mois pour un serveur décent).

## 2. Préparation du Serveur (Ubuntu 22.04 recommandé)
Une fois connecté en SSH, exécutez ces étapes :

```bash
# 1. Mise à jour du système
sudo apt update && sudo apt upgrade -y

# 2. Installation de Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 3. Installation de Docker Compose
sudo apt install docker-compose-v2 -y

# 4. Configuration du SWAP (Crucial pour les petits serveurs)
# Si vous avez peu de RAM, cela crée de la "RAM virtuelle" sur le disque.
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

## 3. Déploiement du Projet
Clonez votre repo GitLab sur le serveur :

```bash
git clone -b Projet-v1 https://gitlab.com/pfag4c/iriclim.git
cd iriclim/infra

# Lancer le projet
sudo docker compose up -d
```

## 4. Rendre le site accessible (DNS & SSL)
Le jury doit accéder au site via un nom et non une adresse IP.
*   **Option Gratuite** : Utilisez [DuckDNS](https://www.duckdns.org/) ou [Cloudflare](https://www.cloudflare.com/) (si vous avez un domaine).
*   **SSL (HTTPS)** : Kong peut gérer le HTTPS, mais le plus simple est d'installer **Nginx Proxy Manager** en tant que conteneur supplémentaire pour gérer vos certificats SSL en un clic.

## 5. Présentation au Jury (Les "Pro-Tips")
*   **Backup Local** : Ayez toujours une version qui tourne sur votre PC portable le jour J au cas où le wifi de l'école ou le serveur tombe.
*   **Monitoring** : Installez **Portainer** (`docker run -d -p 9000:9000 ...`) pour montrer au jury une interface graphique de tous vos microservices qui tournent. Ça fait "très pro".
*   **Logs** : Sachez montrer les logs d'un service (`docker logs irriclim-ai-service`) si le jury vous demande comment vous débuggez.

## 6. Sécurité (Minimum Vital)
*   **Pare-feu** : N'ouvrez que les ports nécessaires (80, 443, 8000 pour Kong, et 22 pour SSH).
    `sudo ufw allow 80,443,8000,22/tcp && sudo ufw enable`
*   **Secrets** : Pensez à modifier les mots de passe par défaut dans le fichier `.env` sur le serveur.

---
**Note** : Si vous utilisez Oracle Cloud (ARM), assurez-vous que vos images Docker sont compatibles (multi-arch). La plupart des images officielles (Postgres, Redis) le sont.
