# 🚁 Drone Hub - Professional Drone Marketplace

> Une plateforme e-commerce exceptionnelle de vente et location de drones professionnels

![Next.js](https://img.shields.io/badge/Next.js-15.3.1-black?logo=next.js)
![MedusaJS](https://img.shields.io/badge/MedusaJS-2.10.3-7C3AED?logo=medusa)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC?logo=tailwind-css)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)

---

## 🎯 Vue d'ensemble

**Drone Hub** est une plateforme e-commerce complète de vente et location de drones avec une expérience utilisateur exceptionnelle.

### ✨ Fonctionnalités Principales

- 🌐 **Multilingue** : Français (🇫🇷) / English (🇺🇸) avec switch en temps réel
- 💰 **Multi-devises** : EUR / USD automatique selon la langue
- 🛒 **Panier unifié** : Gère les achats ET les locations dans un seul panier
- 📅 **Location interactive** : Sélection dates + calcul prix en temps réel
- 🎨 **Design moderne** : Shadcn UI + Framer Motion + TailwindCSS
- 🚀 **Performance** : Next.js 15 avec Turbopack
- 📱 **Responsive** : Mobile, tablette, desktop

---

## 🚀 Démarrage Rapide (5 minutes)

### Prérequis

- **Docker Desktop** (v20+) avec Docker Compose v2
- Ports **3000**, **9000**, **5432**, **6379** disponibles

### Installation

```bash
# 1. Démarrer tous les services
docker-compose up -d

# 2. Attendre ~30 secondes (vérifier les logs)
docker-compose logs -f medusa

# 3. Exécuter les migrations
docker-compose exec medusa yarn medusa db:migrate

# 4. Charger les données de test (4 drones)
docker-compose exec medusa yarn seed

# ✅ Application prête !
```

### Accès

| Service | URL | Description |
|---------|-----|-------------|
| 🌐 **Frontend** | http://localhost:3000 | Application Next.js |
| 🔌 **API Backend** | http://localhost:9000 | MedusaJS API |
| 🗄️ **PostgreSQL** | localhost:5432 | Base de données |
| ⚡ **Redis** | localhost:6379 | Cache |

### 🎮 Test Rapide

1. **Ouvrir** http://localhost:3000
2. **Cliquer** sur 🇫🇷 ou 🇺🇸 pour changer la langue
3. **Explorer** les 4 drones (DJI Mavic 3 Pro, Mini 4 Pro, etc.)
4. **Cliquer** sur un produit → Onglet "Rental" → Sélectionner des dates
5. **Observer** le calcul du prix en temps réel
6. **Ajouter au panier** → Vérifier le badge du panier (coin supérieur droit)

---

## 📦 Produits Seedés

| Drone | Prix Achat | Prix Location/jour | Mode |
|-------|------------|-------------------|------|
| **DJI Mavic 3 Pro** | 2199€ / $2399 | 99€ / $109 | Vente + Location |
| **DJI Mini 4 Pro** | 799€ / $879 | 39€ / $45 | Vente + Location |
| **DJI FPV Racing** | 1299€ / $1399 | 59€ / $65 | Vente + Location |
| **Autel EVO II Pro** | 1699€ / $1849 | 79€ / $85 | Vente + Location |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│       FRONTEND (Next.js 15 + React 19)  │
│       Port: 3000                        │
│                                         │
│  Features:                              │
│  ✓ Language Switcher (FR/EN)           │
│  ✓ Product Catalog avec filtres        │
│  ✓ Product Detail avec tabs            │
│  ✓ Rental Module (DatePicker)          │
│  ✓ Unified Cart (Dropdown + Full Page) │
│  ✓ Animations Framer Motion            │
│                                         │
│  Stack:                                 │
│  • Next.js 15.3.1 (Turbopack)          │
│  • TailwindCSS 3                        │
│  • Shadcn UI (Radix primitives)        │
│  • Framer Motion                        │
└─────────────┬───────────────────────────┘
              │
              │ HTTP GET /store/products-enhanced
              │ Header: x-publishable-api-key
              │ Param: ?locale=fr
              ↓
┌─────────────────────────────────────────┐
│       BACKEND (MedusaJS v2.10.3)        │
│       Port: 9000                        │
│                                         │
│  Custom API:                            │
│  • /store/products-enhanced             │
│    → Retourne produits enrichis         │
│    → Metadata (prices, commercialization) │
│    → Traductions FR/EN                  │
│                                         │
│  Seed Data:                             │
│  • 4 drones avec metadata complète      │
│  • 2 régions (FR/US)                    │
│  • 2 devises (EUR/USD)                  │
└─────────────┬───────────────────────────┘
              │
              ↓
┌─────────────────────────────────────────┐
│       DATABASE (PostgreSQL 16)          │
│       Port: 5432                        │
│                                         │
│  Tables:                                │
│  • product (avec metadata JSONB)        │
│  • product_variant                      │
│  • region, currency                     │
└─────────────────────────────────────────┘
```

---

## 📱 Pages & Routes

### Routes Disponibles

```
/en                          → Home (EN) + Hero + Catalog
/fr                          → Home (FR) + Hero + Catalog
/en/products                 → Catalog (EN)
/fr/products                 → Catalog (FR)
/en/products/[handle]        → Product Detail (EN)
/fr/products/[handle]        → Product Detail (FR)
```

### Exemples d'URLs

- http://localhost:3000/en
- http://localhost:3000/fr
- http://localhost:3000/en/products/dji-mavic-3-pro
- http://localhost:3000/fr/products/dji-mini-4-pro

---

## 🌍 Système Multilingue

### Language Switcher

Le composant `LanguageSwitcher` permet de basculer entre FR 🇫🇷 et EN 🇺🇸 :

- **Persistence** : localStorage (`drone-hub-locale`)
- **Auto-currency** : FR → EUR, EN → USD
- **Recharge API** : Fetch produits avec nouvelle locale

### Traductions

**40+ clés de traduction** dans `LocaleContext` :

```typescript
// Navigation
t("nav.home")           // → "Home" / "Accueil"
t("nav.products")       // → "Products" / "Produits"

// Common
t("common.add_to_cart") // → "Add to Cart" / "Ajouter au Panier"
t("common.rent_now")    // → "Rent Now" / "Louer Maintenant"

// Product
t("product.available_for_sale")   // → "Available for Purchase" / "Disponible à la vente"
t("product.rental_price")         // → "Rental Price" / "Prix de Location"

// Rental
t("rental.select_dates")          // → "Select rental dates" / "Sélectionner les dates"
t("rental.duration")              // → "Duration" / "Durée"
```

---

## 🛒 Panier Unifié

### Caractéristiques

Le système de panier gère **2 types d'items** :

#### 1️⃣ **Purchase Items** (Achats)
```typescript
{
  type: "purchase",
  productId: "prod_xxx",
  price: 219900,  // centimes
  currency: "eur"
}
```

#### 2️⃣ **Rental Items** (Locations)
```typescript
{
  type: "rental",
  productId: "prod_xxx",
  price: 39600,    // 4 jours × 99€
  currency: "eur",
  rentalStartDate: new Date("2025-11-10"),
  rentalEndDate: new Date("2025-11-14"),
  rentalDays: 4
}
```

### MiniCart (Dropdown)

Accessible depuis l'icône panier dans le header :

- **Badge animé** avec nombre d'items
- **Liste des items** avec images
- **Différenciation** : Badges verts (Purchase) / bleus (Rental)
- **Dates de location** affichées avec icône calendrier
- **Total calculé** en temps réel
- **Animations** Framer Motion (entry/exit)

---

## 📅 Module de Location

### Fonctionnement

Le `RentalModule` est le cœur de l'expérience de location :

#### Étape 1 : Sélection des dates
- **DateRangePicker** avec 2 mois affichés
- **Validation** : Interdiction des dates passées
- **Range complet** : Start date + End date requis

#### Étape 2 : Calcul automatique
```typescript
const days = calculateRentalDays(startDate, endDate)
const totalPrice = dailyRate × days
```

#### Étape 3 : Affichage animé
- **Durée** : "4 days" / "4 jours"
- **Détail** : "99€ × 4 days = 396€"
- **Animation** : Card verte avec scale + opacity

#### Étape 4 : Confirmation
- Bouton **"Change Dates"** pour modifier
- Bouton **"Rent Now"** pour ajouter au panier
- Callback `onRent(startDate, endDate, totalPrice)`

---

## 🎨 Design System

### Shadcn UI Components

**5 composants UI créés** :

| Composant | Fichier | Utilisation |
|-----------|---------|-------------|
| **Button** | `components/ui/button.tsx` | Variants: default, outline, ghost, link |
| **Card** | `components/ui/card.tsx` | Header, Content, Footer |
| **Calendar** | `components/ui/calendar.tsx` | Date selection (react-day-picker) |
| **Popover** | `components/ui/popover.tsx` | DateRangePicker container |
| **DateRangePicker** | `components/ui/date-range-picker.tsx` | From/To date selection |

### TailwindCSS Variables

**CSS Variables** définies dans `globals.css` :

```css
:root {
  --primary: 217 91% 60%;        /* Bleu #3B82F6 */
  --secondary: 210 40% 96%;      /* Gris clair */
  --accent: 239 84% 67%;         /* Bleu-indigo */
  --radius: 0.5rem;              /* Border radius */
}
```

### Animations Framer Motion

**Micro-interactions** partout :

- **Hover effects** : Scale 110% sur ProductCard
- **Entry animations** : Opacity + Y-translate
- **Stagger delays** : 0.1s entre chaque card
- **Button animations** : whileTap scale 95%
- **Cart dropdown** : Slide-in from right

---

## 📚 API Backend

### Endpoint Principal

**GET** `/store/products-enhanced`

**Authentication** :
```bash
x-publishable-api-key: pk_4260e2da267a7f5269f10cc0f733005fe5c54d9cc8fc7f05ac9cb89e06efb9bc
```

**Query Params** :
- `locale` (optionnel) : `en` | `fr` (default: `en`)

**Response Example** :
```json
{
  "products": [
    {
      "id": "prod_01K9HQWMGM1FK9W3ZVBK6YFJEE",
      "title": "DJI Mavic 3 Pro",
      "handle": "dji-mavic-3-pro",
      "thumbnail": "https://images.unsplash.com/...",
      "commercialization_mode": "both",
      "sale_price_eur": 219900,
      "sale_price_usd": 239900,
      "rental_daily_rate_eur": 9900,
      "rental_daily_rate_usd": 10900,
      "translations": {
        "en": {
          "title": "DJI Mavic 3 Pro",
          "description": "Professional cinema camera drone..."
        },
        "fr": {
          "title": "DJI Mavic 3 Pro",
          "description": "Drone caméra cinéma professionnel..."
        }
      },
      "available_for_sale": true,
      "available_for_rental": true
    }
  ],
  "count": 4
}
```

**Test avec cURL** :
```bash
curl -H 'x-publishable-api-key: pk_4260e2da267a7f5269f10cc0f733005fe5c54d9cc8fc7f05ac9cb89e06efb9bc' \
  'http://localhost:9000/store/products-enhanced?locale=fr'
```

---

## 🔧 Commandes Docker

### Démarrage

```bash
# Build initial (première fois)
docker-compose build

# Démarrer tous les services
docker-compose up -d

# Vérifier les logs
docker-compose logs -f

# Logs d'un service spécifique
docker-compose logs -f medusa
docker-compose logs -f web
```

### Migrations & Seed

```bash
# Exécuter les migrations
docker-compose exec medusa yarn medusa db:migrate

# Charger les données de test
docker-compose exec medusa yarn seed
```

### Rebuild Frontend

```bash
# Si vous modifiez le code web/src/
docker-compose stop web
docker-compose build web
docker-compose up -d web

# Vérifier que le serveur démarre
docker-compose logs -f web
```

### Nettoyage

```bash
# Arrêter les containers
docker-compose down

# Arrêter + supprimer les volumes (DB)
docker-compose down -v
```

---

## 🐛 Troubleshooting

### Problème : Web container crash au démarrage

**Symptôme** : `docker-compose logs web` montre une erreur

**Solution** :
```bash
# Vérifier les variables d'env
docker-compose exec web env | grep NEXT_PUBLIC

# Rebuild complet
docker-compose down
docker-compose build web --no-cache
docker-compose up -d web
```

### Problème : Produits ne s'affichent pas

**Symptôme** : Catalogue vide ou erreur 401

**Solution** :
```bash
# 1. Vérifier que le seed a été exécuté
docker-compose exec medusa yarn seed

# 2. Tester l'API directement
curl -H 'x-publishable-api-key: pk_4260e2da267a7f5269f10cc0f733005fe5c54d9cc8fc7f05ac9cb89e06efb9bc' \
  http://localhost:9000/store/products-enhanced
```

### Problème : Database connection failed

**Symptôme** : Medusa ne démarre pas, erreur PostgreSQL

**Solution** :
```bash
# Vérifier que PostgreSQL est ready
docker-compose ps

# Restart complet
docker-compose down
docker-compose up -d medusa_db
# Attendre 10 secondes
docker-compose up -d medusa
```

### Problème : Port déjà utilisé

**Symptôme** : `Error: bind: address already in use`

**Solution** :
```bash
# Trouver le process sur le port
# Windows PowerShell:
Get-NetTCPConnection -LocalPort 3000
Stop-Process -Id <PID>

# Ou changer le port dans docker-compose.yml
ports:
  - "3001:3000"  # Au lieu de 3000:3000
```

---

## 📖 Stack Technique Complète

| Catégorie | Technologie | Version | Rôle |
|-----------|-------------|---------|------|
| **Frontend** | Next.js | 15.3.1 | Framework React SSR |
| | React | 19.0.0-rc | Bibliothèque UI |
| | TypeScript | 5.0+ | Type safety |
| | TailwindCSS | 3.0 | Styling utility-first |
| | Shadcn UI | Latest | Components (Radix) |
| | Framer Motion | 11+ | Animations |
| | date-fns | 4+ | Date manipulation |
| | react-day-picker | 9+ | Calendar UI |
| | lucide-react | Latest | Icons (500+) |
| **Backend** | MedusaJS | 2.10.3 | E-commerce engine |
| | Node.js | 20+ | Runtime |
| **Database** | PostgreSQL | 16 | RDBMS |
| | Redis | 7 | Cache & sessions |
| **DevOps** | Docker | 20+ | Containerization |
| | Docker Compose | v2 | Multi-container |

---

## 🎯 Fonctionnalités Exceptionnelles

### 🚀 Performance

- ✅ **Next.js 15 Turbopack** : Build 700% plus rapide
- ✅ **Image Optimization** : Next.js Image avec lazy loading
- ✅ **Code Splitting** : Pages chargées à la demande
- ✅ **API Cache** : localStorage pour réduire les appels

### 🎨 UX/UI

- ✅ **Animations fluides** : 60fps avec Framer Motion
- ✅ **Micro-interactions** : Hover, scale, translate
- ✅ **Loading states** : Spinners élégants
- ✅ **Success feedback** : Toasts "Added to cart"
- ✅ **Responsive** : Mobile-first design

### ♿ Accessibilité

- ✅ **ARIA labels** : Navigation au clavier
- ✅ **Focus states** : Rings visibles
- ✅ **Contrast** : WCAG AA compliant
- ✅ **Screen reader** : Support complet

---

## 📄 License

MIT License - voir [LICENSE](LICENSE)

---

## 🙏 Crédits

**Développé pour** : Le Drone Hub Challenge

**Technologies** :
- Frontend: Next.js 15 + React 19 + TailwindCSS + Shadcn UI + Framer Motion
- Backend: MedusaJS v2.10.3
- Database: PostgreSQL 16 + Redis 7
- Infrastructure: Docker Compose

**Features** :
- ✅ Multi-language (FR/EN)
- ✅ Multi-currency (EUR/USD)
- ✅ Unified Cart (Purchase + Rental)
- ✅ Interactive Rental Module
- ✅ Real-time Price Calculation
- ✅ Modern UI/UX with animations
- ✅ Fully responsive

---

<div align="center">
  <p>Fait avec ❤️ et beaucoup de ☕</p>
  <p>
    <a href="http://localhost:3000">🚀 Demo Live</a> •
    <a href="http://localhost:9000">📡 API</a> •
    <a href="#-api-backend">📖 Docs</a>
  </p>
</div>
