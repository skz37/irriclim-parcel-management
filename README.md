# IrriClim - Gestion des Parcelles Agricoles 🗺️🌱

Interface moderne et complète pour la gestion intelligente de vos parcelles agricoles avec la palette de couleurs IrriClim.

## 📋 Prérequis

- **Node.js** (version 16 ou supérieure) - [Télécharger ici](https://nodejs.org)
- **npm** (inclus avec Node.js) ou yarn
- **VS Code** (recommandé) - [Télécharger ici](https://code.visualstudio.com)

## 🚀 Installation Rapide

### Étape 1 : Vérifier Node.js
Ouvrez un terminal et tapez :
```bash
node --version
```
Si vous voyez une version (ex: v18.x.x), c'est bon ! Sinon, installez Node.js.

### Étape 2 : Ouvrir le projet
1. Décompressez le fichier ZIP
2. Ouvrez VS Code
3. Fichier → Ouvrir le dossier
4. Sélectionnez le dossier `irriclim-parcel-management`

### Étape 3 : Installer les dépendances
Dans VS Code, ouvrez le terminal intégré :
- **Windows/Linux** : `Ctrl + ù` ou `Ctrl + `` ` ``
- **Mac** : `Cmd + ù` ou `Cmd + `` ` ``

Puis tapez :
```bash
npm install
```
⏳ Attendez 1-2 minutes que tout s'installe...

### Étape 4 : Lancer l'application
```bash
npm run dev
```

🎉 L'application s'ouvrira automatiquement dans votre navigateur à l'adresse :
`http://localhost:3000`

## ✨ Fonctionnalités

### 📊 Tableau de Bord
- ✅ **Statistiques en temps réel** :
  - Total des parcelles
  - Parcelles actives
  - Surface totale (hectares)
  - Consommation d'eau totale (m³)
- ✅ Cartes animées avec effets glassmorphisme
- ✅ Icônes dynamiques et dégradés

### 🗺️ Gestion des Parcelles
- ✅ **Vue Grille** : Cartes détaillées pour chaque parcelle
- ✅ **Vue Carte** : Interface préparée pour intégration cartographique
- ✅ Toggle entre les deux modes de visualisation
- ✅ Design responsive (mobile, tablette, desktop)

### 📝 Informations par Parcelle
- ✅ Nom et statut (Active, En repos, En préparation, Maintenance)
- ✅ Surface en hectares
- ✅ Localisation GPS et adresse
- ✅ Type de sol (Argileux, Limoneux, Sableux, Humifère, Calcaire)
- ✅ Système d'irrigation (Goutte à goutte, Aspersion, Pivot central, etc.)
- ✅ Cultures cultivées avec badges colorés
- ✅ Consommation d'eau en m³
- ✅ Date de dernière irrigation
- ✅ Notes personnalisées

### 📡 Capteurs en Temps Réel
- ✅ **Humidité ambiante** (%)
- ✅ **Température** (°C)
- ✅ **Humidité du sol** (%)
- ✅ Affichage visuel avec icônes et couleurs distinctives

### 🔍 Recherche et Filtres
- ✅ Recherche par nom ou adresse
- ✅ Filtrage par statut (Tous, Active, En repos, En préparation, Maintenance)
- ✅ Interface moderne avec animations

### ➕ CRUD Complet
- ✅ **Créer** : Ajouter une nouvelle parcelle
- ✅ **Lire** : Afficher toutes les informations
- ✅ **Modifier** : Éditer les parcelles existantes
- ✅ **Supprimer** : Avec confirmation de sécurité

### 🎨 Design Personnalisé
- ✅ Couleur personnalisable par parcelle (picker de couleur)
- ✅ Palette IrriClim (émeraude, turquoise, cyan)
- ✅ Animations fluides et professionnelles
- ✅ Effets de survol élégants
- ✅ Backdrop blur et glassmorphisme
- ✅ Orbes lumineux animés en arrière-plan

## 📁 Structure du Projet

```
irriclim-parcel-management/
├── src/
│   ├── App.jsx           # Composant principal de gestion des parcelles
│   ├── main.jsx          # Point d'entrée React
│   └── index.css         # Styles Tailwind CSS
├── index.html            # HTML de base
├── package.json          # Dépendances du projet
├── vite.config.js        # Configuration Vite
├── tailwind.config.js    # Configuration Tailwind
├── postcss.config.js     # Configuration PostCSS
├── .gitignore           # Fichiers à ignorer
└── README.md            # Ce fichier
```

## 🛠️ Commandes Disponibles

| Commande | Description |
|----------|-------------|
| `npm install` | Installer les dépendances |
| `npm run dev` | Lancer le serveur de développement |
| `npm run build` | Créer une version de production |
| `npm run preview` | Prévisualiser la version de production |

## 🎨 Technologies Utilisées

- **React 18** - Framework UI
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Bibliothèque d'icônes modernes
- **PostCSS** - Transformations CSS

## 📊 Données Incluses

Le projet inclut 4 parcelles d'exemple :

1. **Parcelle A1** - 5.2 ha
   - Sol argileux
   - Irrigation goutte à goutte
   - Cultures : Tomates, Poivrons
   - Statut : Active

2. **Parcelle B2** - 3.8 ha
   - Sol limoneux
   - Irrigation par aspersion
   - Culture : Maïs
   - Statut : Active

3. **Parcelle C3** - 7.5 ha
   - Sol sableux
   - Irrigation pivot central
   - Cultures : Blé, Orge
   - Statut : En repos

4. **Parcelle D4** - 4.5 ha
   - Sol argileux
   - Irrigation goutte à goutte
   - Culture : Fraises
   - Statut : Active

## 🔧 Personnalisation

### Modifier les Couleurs
Les couleurs principales sont dans `src/App.jsx`. Recherchez :
- `from-emerald-` : Vert émeraude
- `from-teal-` : Turquoise
- `from-cyan-` : Cyan
- `from-blue-` : Bleu

### Ajouter des Types de Sol
Dans `src/App.jsx`, ligne ~60 :
```javascript
const soilTypeOptions = ['Argileux', 'Limoneux', 'Sableux', 'Humifère', 'Calcaire'];
// Ajoutez vos types de sol ici
```

### Ajouter des Systèmes d'Irrigation
Dans `src/App.jsx`, ligne ~61 :
```javascript
const irrigationOptions = ['Goutte à goutte', 'Aspersion', 'Pivot central', 'Gravitaire', 'Micro-aspersion'];
// Ajoutez vos systèmes ici
```

### Intégrer une Vraie Carte
Pour la vue carte (mode map), vous pouvez intégrer :
- **Leaflet** : `npm install react-leaflet leaflet`
- **Google Maps** : `npm install @react-google-maps/api`
- **Mapbox** : `npm install react-map-gl mapbox-gl`

Exemple avec Leaflet :
```javascript
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

// Dans le mode map :
<MapContainer center={[35.7595, -5.8330]} zoom={13}>
  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
  {parcels.map(parcel => (
    <Marker key={parcel.id} position={[parcel.location.lat, parcel.location.lng]}>
      <Popup>{parcel.name}</Popup>
    </Marker>
  ))}
</MapContainer>
```

### Connecter à une API Backend
Dans `src/App.jsx`, remplacez les `useState` par des appels API :

```javascript
// Charger les parcelles
useEffect(() => {
  fetch('https://votre-api.com/parcels')
    .then(res => res.json())
    .then(data => setParcels(data));
}, []);

// Créer/Modifier une parcelle
const handleSubmit = async (e) => {
  e.preventDefault();
  
  const method = editingParcel ? 'PUT' : 'POST';
  const url = editingParcel 
    ? `https://votre-api.com/parcels/${editingParcel.id}`
    : 'https://votre-api.com/parcels';
  
  const response = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  
  const data = await response.json();
  // Mettre à jour l'état...
};
```

## 🐛 Dépannage

### Problème : "npm: command not found"
**Solution** : Installez Node.js depuis https://nodejs.org

### Problème : Erreur lors de npm install
**Solution** :
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problème : Le port 3000 est occupé
**Solution** : Vite utilisera automatiquement un autre port (3001, 3002, etc.)

### Problème : Les styles ne s'affichent pas
**Solution** :
```bash
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

### Problème : Erreur "Cannot find module"
**Solution** :
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📱 Design Responsive

L'interface s'adapte automatiquement :
- **Mobile** (< 768px) : Vue simple, cartes empilées
- **Tablet** (768px - 1024px) : Grille 2 colonnes
- **Desktop** (> 1024px) : Grille 3 colonnes

## ♿ Accessibilité

- ✅ Navigation au clavier complète
- ✅ Labels ARIA sur les éléments interactifs
- ✅ Contraste des couleurs optimisé (WCAG AA)
- ✅ Focus visible sur tous les éléments
- ✅ Messages d'erreur clairs

## 🚀 Déploiement

### Build de Production
```bash
npm run build
```
Les fichiers optimisés seront dans le dossier `dist/`

### Déployer sur Vercel
```bash
npm install -g vercel
vercel
```

### Déployer sur Netlify
1. Connectez votre repo GitHub
2. Build command : `npm run build`
3. Publish directory : `dist`

### Déployer sur GitHub Pages
```bash
npm install -D gh-pages
```

Ajoutez dans `package.json` :
```json
"homepage": "https://votre-username.github.io/irriclim-parcel",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Puis : `npm run deploy`

## 📊 Prochaines Fonctionnalités Suggérées

- [ ] **Intégration carte interactive** (Leaflet/Mapbox)
- [ ] **Export PDF/Excel** des données
- [ ] **Historique des modifications** par parcelle
- [ ] **Alertes automatiques** (irrigation, météo)
- [ ] **Graphiques de tendances** (consommation d'eau)
- [ ] **Photos des parcelles** (upload d'images)
- [ ] **Calendrier de tâches** par parcelle
- [ ] **Mode sombre**
- [ ] **Multi-utilisateurs** avec permissions
- [ ] **API REST complète**
- [ ] **Application mobile** (React Native)
- [ ] **Notifications push**
- [ ] **Intégration météo en temps réel**
- [ ] **Analyse de sol avancée**

## 📞 Support

Besoin d'aide ? Voici quelques ressources :
- [Documentation React](https://react.dev)
- [Documentation Vite](https://vitejs.dev)
- [Documentation Tailwind](https://tailwindcss.com)
- [Documentation Lucide Icons](https://lucide.dev)

## 📝 Notes de Version

### Version 1.0.0 (Actuelle)
- ✅ Interface complète de gestion des parcelles
- ✅ Vue grille et vue carte
- ✅ CRUD complet
- ✅ Recherche et filtres
- ✅ Capteurs en temps réel
- ✅ Design responsive
- ✅ Palette IrriClim
- ✅ Animations et transitions

## 📄 Licence

Ce projet est développé pour IrriClim.

---

## 🎯 Guide de Démarrage Express

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer l'application
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:3000
```

C'est tout ! Votre interface de gestion des parcelles est prête ! 🌱

---

Développé avec ❤️ pour IrriClim 🗺️

Bon développement ! 🚀

