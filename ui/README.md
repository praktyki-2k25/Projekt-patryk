# 🎨 API Dashboard - Interfejs UI

## 📝 Opis
Nowoczesny interfejs użytkownika do zarządzania API. Dashboard umożliwia testowanie endpointów, zarządzanie użytkownikami, przeglądanie zadań i monitorowanie statystyk.

## 🚀 Jak uruchomić UI?

### Metoda 1: Bezpośrednio w przeglądarce
1. **Uruchom serwer API:**
   ```bash
   cd C:\Users\szczo\Desktop\Projekts\moje-pierwsze-api-AP
   npm start
   ```

2. **Otwórz plik HTML:**
   - Przejdź do folderu `ui`
   - Kliknij dwukrotnie na `index.html`
   - Alternatywnie otwórz plik w przeglądarce: `file:///C:/Users/szczo/Desktop/Projekts/moje-pierwsze-api-AP/ui/index.html`

### Metoda 2: Serwer HTTP (zalecane)
1. **Zainstaluj serwer HTTP (jeśli nie masz):**
   ```bash
   npm install -g http-server
   ```

2. **Uruchom serwer w folderze ui:**
   ```bash
   cd C:\Users\szczo\Desktop\Projekts\moje-pierwsze-api-AP\ui
   http-server -p 8080
   ```

3. **Otwórz w przeglądarce:**
   ```
   http://localhost:8080
   ```

## 🎯 Funkcje Dashboard

### 🏠 Dashboard
- **Statystyki w czasie rzeczywistym**
  - Liczba użytkowników
  - Liczba zadań
  - Ukończone zadania
  - Średni wiek użytkowników

- **Wykres miast**
  - Wizualizacja rozkładu użytkowników po miastach

- **Ostatnia aktywność**
  - Nowi użytkownicy
  - Nowe/ukończone zadania

### 👥 Zarządzanie użytkownikami
- **Lista użytkowników z filtrowaniem:**
  - Filtrowanie po mieście
  - Filtrowanie po wieku (zakres)
  - Sortowanie (imię, email, wiek, data)
  - Paginacja

- **Operacje CRUD:**
  - ✅ Dodawanie nowych użytkowników
  - ✅ Edycja istniejących użytkowników
  - ✅ Usuwanie użytkowników
  - ✅ Przeglądanie szczegółów

### 📋 Zadania (Todos)
- **Przegląd wszystkich zadań**
- **Informacje o zadaniach:**
  - Tytuł i opis
  - Priorytet (niski/średni/wysoki)
  - Status (ukończone/w toku)
  - Właściciel zadania

### 🧪 Test API
- **Konstruktor żądań:**
  - Wybór metody HTTP (GET, POST, PUT, DELETE)
  - Wprowadzanie URL endpointu
  - Edycja body dla POST/PUT

- **Podgląd odpowiedzi:**
  - Status kod odpowiedzi
  - Czas odpowiedzi
  - Sformatowany JSON

- **Szybkie akcje:**
  - Gotowe przyciski do testowania popularnych endpointów

## 🛠️ Technologie użyte

### Frontend
- **HTML5** - struktura strony
- **CSS3** - stylowanie z nowoczesnymi efektami
  - CSS Grid i Flexbox
  - Gradient backgrounds
  - Backdrop filters
  - Smooth animations
- **Vanilla JavaScript** - logika aplikacji
  - Fetch API do komunikacji z serwerem
  - Async/await
  - ES6+ features

### Design
- **Font Awesome** - ikony
- **Glassmorphism** - przezroczyste elementy z efektem szkła
- **Gradient design** - nowoczesne gradienty
- **Responsive design** - dostosowanie do różnych ekranów

## 📱 Responsywność
- **Desktop** - pełna funkcjonalność
- **Tablet** - dostosowany layout
- **Mobile** - zoptymalizowane dla małych ekranów

## 🔗 Endpointy API wykorzystywane przez UI

### Użytkownicy
```
GET    /api/users          - Lista użytkowników (z filtrowaniem)
GET    /api/users/:id      - Szczegóły użytkownika
POST   /api/users          - Dodawanie użytkownika
PUT    /api/users/:id      - Aktualizacja użytkownika
DELETE /api/users/:id      - Usuwanie użytkownika
```

### Statystyki
```
GET    /api/stats          - Statystyki systemu
```

### Zadania
```
GET    /api/todos          - Lista wszystkich zadań
```

### Podstawowe
```
GET    /                   - Sprawdzenie połączenia
GET    /about              - Informacje o API
GET    /time               - Aktualny czas
```

## 🎨 Funkcje UI

### Powiadomienia (Toast)
- **Typy powiadomień:**
  - ✅ Success (zielone)
  - ❌ Error (czerwone)
  - ℹ️ Info (niebieskie)
  - ⚠️ Warning (żółte)

- **Auto-znikanie** po 5 sekundach
- **Możliwość ręcznego zamknięcia**

### Modal do zarządzania użytkownikami
- **Formularz z walidacją**
- **Tryb dodawania i edycji**
- **Responsywny design**

### Status połączenia
- **Wskaźnik w nawigacji:**
  - 🟢 Połączono
  - 🔴 Rozłączono
  - 🟡 Łączenie...

### Auto-odświeżanie
- **Automatyczne odświeżanie co 30 sekund**
- **Tylko aktywnej sekcji**
- **Możliwość ręcznego odświeżenia**

## 🎯 Jak korzystać z Dashboard

### 1. Uruchomienie
1. Upewnij się, że serwer API działa na porcie 3001
2. Otwórz `ui/index.html` w przeglądarce
3. Sprawdź status połączenia w prawym górnym rogu

### 2. Nawigacja
- Kliknij zakładki w górnej nawigacji
- Dashboard - statystyki i przegląd
- Użytkownicy - zarządzanie użytkownikami
- Zadania - przegląd todos
- Test API - testowanie endpointów

### 3. Zarządzanie użytkownikami
1. Przejdź do sekcji "Użytkownicy"
2. Użyj filtrów do wyszukiwania
3. Kliknij "Dodaj użytkownika" dla nowego wpisu
4. Użyj przycisków akcji do edycji/usuwania

### 4. Testowanie API
1. Przejdź do sekcji "Test API"
2. Wybierz metodę HTTP
3. Wprowadź URL endpointu
4. Dla POST/PUT dodaj JSON w body
5. Kliknij "Wyślij" lub użyj szybkich akcji

## 🚨 Rozwiązywanie problemów

### Problem: Brak połączenia z API
**Objawy:** Status "Rozłączono", błędy ładowania danych
**Rozwiązanie:**
1. Sprawdź czy serwer API działa: `http://localhost:3001`
2. Upewnij się, że serwer używa portu 3001
3. Sprawdź czy nie blokuje firewall/antywirus

### Problem: CORS Error
**Objawy:** Błędy CORS w konsoli przeglądarki
**Rozwiązanie:**
1. Serwer ma już skonfigurowane nagłówki CORS
2. Jeśli problem występuje, użyj serwera HTTP zamiast otwierania pliku bezpośrednio

### Problem: UI nie ładuje się poprawnie
**Objawy:** Brak stylów, błędy JavaScript
**Rozwiązanie:**
1. Sprawdź czy wszystkie pliki są w odpowiednich lokalizacjach
2. Sprawdź konsolę przeglądarki (F12) dla błędów
3. Upewnij się, że masz połączenie z internetem (dla Font Awesome)

## 📊 Struktura plików UI

```
ui/
├── index.html          # Główny plik HTML
├── style.css           # Style CSS
├── script.js           # Logika JavaScript
└── README.md           # Ta dokumentacja
```

## 🔮 Przyszłe usprawnienia

- **🔐 Autentykacja użytkowników**
- **📈 Zaawansowane wykresy (Chart.js)**
- **🌙 Tryb ciemny**
- **💾 Eksport danych do CSV/PDF**
- **🔔 Powiadomienia push**
- **📱 Progressive Web App (PWA)**
- **🌐 Internacjonalizacja (i18n)**

## 📞 Wsparcie

W przypadku problemów:
1. Sprawdź konsolę przeglądarki (F12)
2. Upewnij się, że serwer API działa
3. Sprawdź dokumentację API w głównym README.md

---

**Autor:** Claude  
**Data:** 2025-09-15  
**Wersja:** 1.0.0