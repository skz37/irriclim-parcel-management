# Script pour démarrer le frontend React
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " IrriClim Frontend - Démarrage" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[INFO] Vérification que le backend est démarré..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081/api/parcels" -Method Get -TimeoutSec 2 -ErrorAction Stop
    Write-Host "[OK] Backend accessible sur http://localhost:8081" -ForegroundColor Green
}
catch {
    Write-Host "[ATTENTION] Le backend ne semble pas démarré!" -ForegroundColor Red
    Write-Host "Veuillez d'abord démarrer le backend avec:" -ForegroundColor Yellow
    Write-Host "  cd C:\Users\SKZ\Desktop\irriclim-parcel-backend" -ForegroundColor Yellow
    Write-Host "  java `"-Dspring.profiles.active=test`" `"-Dserver.port=8081`" -jar target\irriclim-parcel-backend-1.0.0.jar" -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Voulez-vous continuer quand même? (o/n)"
    if ($continue -ne "o") {
        exit
    }
}

Write-Host ""
Write-Host "[INFO] Démarrage du serveur de développement Vite..." -ForegroundColor Yellow
Write-Host "Frontend sera accessible sur: http://localhost:5173" -ForegroundColor Green
Write-Host ""

cd frontend
npm run dev
