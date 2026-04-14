FROM python:3.10-slim

# Eviter l'écriture de fichiers .pyc
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

# Installation des dépendances
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copie des fichiers sources (app et modèles artefacts)
COPY app/ ./app/
COPY artifacts/ ./artifacts/

EXPOSE 8084

# Lancement du serveur uvicorn pour FastAPI
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8084"]
