# 🚀 Moje Pierwsze API + Dashboard UI

## 📝 Opis projektu
Kompletny projekt REST API z bazą danych SQLite oraz nowoczesnym interfejsem użytkownika. Stworzony podczas warsztatów z REST API i Postmana, rozszerzony o pełnofunkcjonalny dashboard do zarządzania danymi.

## 👤 Autor
- **Imię i nazwisko:** [Patryk Szczotka]
- **Data utworzenia:** [09.09.2025]
- **Firma/Szkoła:** [Praktyki]
- **Dashboard UI:** Dodany 15.09.2025

## 🛠️ Technologie

### Backend
- Node.js (wbudowany moduł `http`)
- SQLite3 + sqlite
- JavaScript ES6+

### Frontend (Nowy Dashboard UI)
- HTML5 + CSS3
- Vanilla JavaScript
- Font Awesome
- Responsive Design
- Glassmorphism UI

## 📋 Wymagania
- Node.js (wersja 14 lub wyższa)
- Przeglądarka internetowa
- Opcjonalnie: Postman do testowania API

## 🚀 Jak uruchomić projekt?

### 1. Backend (API Server)
```bash
# Przejdź do folderu projektu
cd C:\Users\szczo\Desktop\Projekts\moje-pierwsze-api-AP

# Zainstaluj zależności
npm install

# Uruchom serwer
npm start
```

Serwer uruchomi się na: `http://localhost:3001`

### 2. Frontend (Dashboard UI)
```bash
# Przejdź do folderu UI
cd ui

# Otwórz plik HTML w przeglądarce
# Metoda 1: Bezpośrednio
start index.html

# Metoda 2: Serwer HTTP (zalecane)
npx http-server -p 8080
```

Dashboard będzie dostępny na: `http://localhost:8080`

## 🎯 Nowy Dashboard UI - Funkcje

### 🏠 Dashboard
- **📊 Statystyki w czasie rzeczywistym**
  - Liczba użytkowników, zadań, ukończonych zadań
  - Średni wiek użytkowników
- **🗺️ Wykres rozkładu miast**
- **⏰ Ostatnia aktywność** (nowi użytkownicy, zadania)

### 👥 Zarządzanie użytkownikami
- **📋 Lista z zaawansowanym filtrowaniem:**
  - Filtrowanie po mieście, wieku
  - Sortowanie, paginacja
- **✨ Pełne operacje CRUD:**
  - ➕ Dodawanie użytkowników
  - ✏️ Edycja danych
  - 🗑️ Usuwanie (z potwierdzeniem)
  - 👁️ Podgląd szczegółów

### 📋 Przegląd zadań (Todos)
- **Karty zadań** z priorytetami
- **Status ukończenia**
- **Informacja o właścicielu**

### 🧪 Test API
- **🔧 Konstruktor żądań HTTP**
- **📱 Podgląd odpowiedzi w czasie rzeczywistym**
- **⚡ Szybkie akcje** dla popularnych endpointów

## 📍 Endpointy API

### Podstawowe endpointy
```
GET    /                   - Hello World
GET    /about              - Informacje o autorze  
GET    /time               - Aktualny czas
GET    /greeting           - Powitanie z parametrami
GET    /counter            - Licznik odwiedzin
POST   /echo               - Echo danych
GET    /my-endpoint        - Generator kawałów programistycznych
```

### Endpointy z bazą danych (NOWE)
```
GET    /api/users          - Lista użytkowników (z filtrowaniem)
GET    /api/users/:id      - Szczegóły użytkownika + jego zadania
POST   /api/users          - Tworzenie nowego użytkownika
PUT    /api/users/:id      - Aktualizacja użytkownika
DELETE /api/users/:id      - Usuwanie użytkownika
GET    /api/stats          - Statystyki systemu
GET    /api/todos          - Lista wszystkich zadań
```

### Przykład użycia API z filtrowaniem
```
GET /api/users?city=Warszawa&age_min=25&age_max=35&sort=name&order=asc&page=1&limit=10
```

## 💾 Baza danych

### Tabele
1. **users** - Użytkownicy (id, name, email, age, city, created_at)
2. **todos** - Zadania (id, title, description, completed, priority, user_id, created_at)

### Przykładowe dane
Baza automatycznie ładuje przykładowe dane przy pierwszym uruchomieniu.

### Narzędzie do podglądu bazy
```bash
node db-view.js
```

## 🎨 Dashboard UI - Features

### 🔔 Powiadomienia Toast
- ✅ Success, ❌ Error, ℹ️ Info, ⚠️ Warning
- Auto-znikanie po 5 sekundach

### 📱 Responsive Design
- 💻 Desktop - pełna funkcjonalność
- 📱 Tablet - dostosowany layout  
- 📞 Mobile - zoptymalizowane

### 🎭 Nowoczesny Design
- **Glassmorphism** - przezroczyste elementy
- **Gradient backgrounds** - kolorowe tła
- **Smooth animations** - płynne animacje
- **Backdrop filters** - efekty rozmycia

### 🔄 Auto-refresh
- Automatyczne odświeżanie co 30 sekund
- Wskaźnik statusu połączenia
- Możliwość ręcznego odświeżenia

## 🧪 Testowanie

### W Dashboard UI
1. Przejdź do sekcji "Test API"
2. Wybierz metodę i endpoint
3. Dla POST/PUT dodaj JSON body
4. Zobacz odpowiedź w czasie rzeczywistym

### W Postmanie
Przykładowe testy:
```javascript
// Test statusu
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Test struktury danych
pm.test("Response has users array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.users).to.be.an('array');
});
```

## 📚 Czego się nauczyłem?

### Backend
- [x] Serwer HTTP w Node.js
- [x] REST API endpoints
- [x] Baza danych SQLite
- [x] CRUD operations
- [x] Walidacja danych
- [x] Obsługa błędów
- [x] Paginacja i filtrowanie

### Frontend  
- [x] Nowoczesny CSS (Grid, Flexbox, Gradients)
- [x] Vanilla JavaScript (ES6+)
- [x] Fetch API i async/await
- [x] DOM manipulation
- [x] Event handling
- [x] Responsive design
- [x] UX/UI patterns

## 🎯 Zadania wykonane

- [x] ✅ Podstawowe endpointy API
- [x] ✅ Baza danych SQLite
- [x] ✅ Operacje CRUD na użytkownikach
- [x] ✅ Statystyki i raporty
- [x] ✅ Nowoczesny Dashboard UI
- [x] ✅ Responsive design
- [x] ✅ Testowanie API w UI
- [x] ✅ Dokumentacja projektu

## 🚨 Rozwiązywanie problemów

### Problem: Dashboard nie łączy się z API
**Sprawdź:**
1. Czy serwer API działa na porcie 3001
2. Status połączenia w prawym górnym rogu UI
3. Konsolę przeglądarki (F12) dla błędów CORS

### Problem: Baza danych nie działa
**Sprawdź:**
1. Czy plik `database.sqlite` istnieje
2. Czy zainstalowane są pakiety: `npm install`
3. Uruchom: `node db-view.js` dla diagnozy

## 📁 Struktura projektu

```
moje-pierwsze-api-AP/
├── server.js           # Główny serwer API
├── database.js         # Moduł bazy danych
├── database.sqlite     # Plik bazy SQLite
├── db-view.js          # Narzędzie do podglądu bazy
├── package.json        # Konfiguracja npm
├── README.md           # Ta dokumentacja
└── ui/                 # 🆕 Dashboard UI
    ├── index.html      # Główny plik HTML
    ├── style.css       # Style (Glassmorphism)
    ├── script.js       # Logika JavaScript
    └── README.md       # Dokumentacja UI
```

## 🔮 Przyszłe usprawnienia

### Backend
- [ ] JWT Authentication
- [ ] Rate limiting
- [ ] Logging middleware
- [ ] Input validation library
- [ ] Error handling middleware

### Frontend
- [ ] 🌙 Dark mode toggle
- [ ] 📈 Charts (Chart.js)
- [ ] 💾 Export do CSV/PDF  
- [ ] 🔔 Real-time notifications
- [ ] 📱 Progressive Web App
- [ ] 🌐 Internationalization

## 🔗 Przydatne linki

- [Node.js Documentation](https://nodejs.org/docs/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [Postman Learning](https://learning.postman.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## 📞 Wsparcie

W przypadku problemów:
1. Sprawdź konsolę przeglądarki (F12)
2. Sprawdź czy serwer API działa
3. Użyj `node db-view.js` do diagnozy bazy
4. Sprawdź dokumentację w folderze `ui/`

## 📄 Licencja
MIT

---

**🚀 Projekt Evolution:**
- ⭐ **v1.0** - Podstawowe API (09.09.2025)
- ⭐ **v2.0** - Baza danych SQLite (dodana)  
- ⭐ **v3.0** - Dashboard UI (15.09.2025) 🆕

*Projekt stworzony podczas warsztatów API i rozszerzony o nowoczesny interfejs*