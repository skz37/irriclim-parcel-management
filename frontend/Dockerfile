FROM node:18-alpine

WORKDIR /app

# Optimisation des dépendances
COPY package.json package-lock.json* ./
RUN npm install

# Copie des fichiers sources (les ignorés par .dockerignore ne viendront pas)
COPY . .

EXPOSE 3000

# Vite doit écouter sur 0.0.0.0 pour être proxyfié depuis l'extérieur du conteneur Docker
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
