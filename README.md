# Invoice Processing System - Frontend

React-basierte Webanwendung für die Verwaltung und Verarbeitung von Rechnungen mit Authentifizierung und modernem UI.

## 🎯 Features

- ✅ Benutzerregistrierung und Login
- ✅ JWT-basierte Authentifizierung
- ✅ Rechnungsmanagement (Erstellen, Anzeigen, Löschen)
- ✅ Responsive Design mit Material UI
- ✅ Fehlerbehandlung mit Benachrichtigungen
- ✅ Deutsche Fehlermeldungen
- ✅ Sichere Token-Verwaltung

## 🛠️ Tech Stack

- **React** 18.2.0
- **React Router DOM** 6.22.3
- **Material UI** 7.3.6
- **Vite** (Build Tool)
- **Axios** (HTTP Client)

## 📦 Installation

### Voraussetzungen
- Node.js (v16 oder höher)
- npm oder yarn
- Backend läuft auf `http://localhost:8080`

### Setup

1. **Repository klonen**
   ```bash
   cd frontend
   ```

2. **Dependencies installieren**
   ```bash
   npm install
   ```

3. **Umgebungsvariablen konfigurieren**
   
   Erstelle `.env` im `frontend/` Ordner:
   ```env
   VITE_API_URL=http://localhost:8080
   ```

   Für Production erstelle `.env.production`:
   ```env
   VITE_API_URL=https://your-backend-url.onrender.com
   ```
   
   **Wichtig**: API Endpoints verwenden jetzt das Präfix `/api/auth` für Authentifizierung.

4. **Development Server starten**
   ```bash
   npm run dev
   ```
   Öffne http://localhost:5173

## 🚀 Verfügbare Befehle

| Befehl | Beschreibung |
|--------|-------------|
| `npm run dev` | Development Server (Hot Reload) |
| `npm run build` | Production Build erstellen |
| `npm run preview` | Production Build vorschauen |
| `npm run lint` | ESLint Code-Qualität prüfen |

## 📁 Projektstruktur

```
frontend/
├── public/              # Statische Dateien
├── src/
│   ├── components/      # React Komponenten
│   │   ├── AddInvoice.jsx
│   │   ├── Header.jsx
│   │   ├── Invoices.jsx
│   │   ├── AuthCard.jsx
│   │   └── NotificationDisplay.jsx
│   ├── pages/           # Seiten
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── services/        # API Services
│   │   ├── api.js
│   │   └── constants/
│   ├── utils/           # Utility Funktionen
│   │   ├── errorHandler.js
│   │   ├── messageHandler.js
│   │   └── tokenHandler.js
│   ├── hooks/           # Custom Hooks
│   │   ├── useAuth.js
│   │   ├── useInvoices.js
│   │   └── useNotification.js
│   ├── App.jsx          # Main App Komponente
│   ├── main.jsx         # Entry Point
│   ├── App.css          # Global Styles
│   └── index.css        # Base Styles
├── package.json
├── vite.config.js       # Vite Konfiguration
├── eslint.config.js     # ESLint Konfiguration
└── .env                 # Development Umgebungsvariablen
```

## 🔐 Authentifizierung

### Login Flow

1. Benutzer registriert sich mit Benutzername und Passwort
2. Backend validiert und hasht Passwort
3. Login-Anfrage sendet Credentials
4. Backend gibt JWT Token zurück
5. Token wird in localStorage gespeichert
6. Token wird bei API-Requests im Header mitgesendet

### Token Handling

Tokens werden automatisch verwaltet:
- Im Header: `Authorization: Bearer <token>`
- Speicherung: localStorage
- Laufzeit: 24 Stunden
- Bei Ablauf: Automatische Logout

## 📡 API Endpoints

### Authentifizierung

| Methode | Endpoint | Beschreibung |
|---------|----------|-------------|
| POST | `/api/auth/register` | Neue Benutzer registrieren |
| POST | `/api/auth/login` | Benutzer anmelden |
| POST | `/api/auth/logout` | Benutzer abmelden |

### Rechnungen

| Methode | Endpoint | Beschreibung |
|---------|----------|-------------|
| GET | `/api/invoices` | Alle Rechnungen abrufen |
| POST | `/api/invoices` | Neue Rechnung erstellen |
| GET | `/api/invoices/:id` | Einzelne Rechnung abrufen |
| PUT | `/api/invoices/:id` | Rechnung aktualisieren |
| DELETE | `/api/invoices/:id` | Rechnung löschen |

## 🎨 UI Komponenten

### AuthCard
Wiederverwendbare Authentifizierungsformular-Komponente
- Props: `title`, `fields`, `onSubmit`, `footer`

### NotificationDisplay
Toast-Benachrichtigungen mit Material UI
- Types: `success`, `error`, `warning`, `info`

### Header
Navigation mit Logout-Funktion
- Zeigt Benutzername
- Logout Button

## 🔄 State Management

### Custom Hooks

**useAuth**
```javascript
const { isAuthenticated, user, login, logout } = useAuth();
```

**useInvoices**
```javascript
const { invoices, loading, error, fetchInvoices, addInvoice, deleteInvoice } = useInvoices();
```

**useNotification**
```javascript
const { showSuccess, showError, showWarning, showInfo, closeNotification } = useNotification();
```

## 🚨 Fehlerbehandlung

Alle Fehler werden mit deutschen Meldungen angezeigt:

| HTTP Status | Fehlercode | Meldung |
|------------|-----------|---------|
| 400 | WEAK_PASSWORD | Passwort zu kurz |
| 401 | INVALID_CREDENTIALS | Benutzername/Passwort falsch |
| 409 | USERNAME_ALREADY_EXISTS | Benutzername existiert |
| 500 | INTERNAL_SERVER_ERROR | Serverfehler |

## 🔗 Environment Variables

### Development
```env
VITE_API_URL=http://localhost:8080
```

### Production (Render)
```env
VITE_API_URL=https://invoice-server.onrender.com
```

## 📦 Dependencies

Alle Dependencies sind in `package.json` definiert:
- React & React Router für UI
- Material UI für Design
- Axios für HTTP-Requests
- react-toastify für Benachrichtigungen

## 🐛 Troubleshooting

### "Cannot find module" Error
```bash
npm install
```

### API Connection Error
- Prüfe `VITE_API_URL` in `.env`
- Backend muss auf `http://localhost:8080` laufen
- CORS muss aktiviert sein

### Vite Build Fehler
```bash
npm run build --verbose
```

## 🚀 Deployment auf Netlify

1. **GitHub Repository verbinden**
   - Gehe zu [Netlify](https://app.netlify.com/)
   - "Add new site" → "Import an existing project"
   - Wähle dein GitHub Repository

2. **Build Settings konfigurieren**
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`

3. **Environment Variables setzen**
   - Site settings → Environment variables
   - Key: `VITE_API_URL`
   - Value: `https://your-backend-url.onrender.com`

4. **Deploy**
   - Netlify deployed automatisch bei jedem `git push`
   - URL: `https://your-app-name.netlify.app`

5. **CORS Update im Backend**
   Nach Deployment das Backend aktualisieren:
   - In `SecurityConfig.java` und `AuthController.java`
   - CORS Origin von `http://localhost:5173` zu `https://your-app-name.netlify.app` ändern

## 🔌 API Endpoints

### Authentifizierung
- `POST /api/auth/register` - Benutzer registrieren
- `POST /api/auth/login` - Login mit Token
- `POST /api/auth/logout` - Logout

### Rechnungen
- `GET /invoices` - Alle Rechnungen
- `POST /invoices` - Neue Rechnung erstellen
- `DELETE /invoices/{id}` - Rechnung löschen

## 📝 Best Practices

- ✅ Token wird automatisch bei Logout gelöscht
- ✅ Alle API-Fehler werden abgefangen
- ✅ Responsive Design für Mobile/Desktop
- ✅ Loading States für besseres UX
- ✅ Validierung auf Frontend und Backend
