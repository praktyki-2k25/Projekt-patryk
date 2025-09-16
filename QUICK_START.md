# 🚀 SZYBKI START - Rozwiązywanie problemów z portem

## ❌ Problem: UI nie łączy się z API

### 🔍 1. Diagnoza (URUCHOM TO NAJPIERW!)
```bash
npm run diagnose
```

### 🔧 2. Automatyczna naprawa
```bash
npm run fix-ui
```

### 📋 3. Ręczne kroki naprawcze

#### A) Uruchom serwer API:
```bash
npm start
```

#### B) Sprawdź na jakim porcie działa serwer
- Sprawdź output z `npm start`
- Serwer powinien być na porcie 3001
- Jeśli jest na innym porcie (np. 3002), zanotuj go

#### C) Zaktualizuj konfigurację UI (jeśli potrzeba):
```bash
# Jeśli serwer działa na porcie 3002:
node fix-ui-config.js 3002

# Lub edytuj ręcznie ui/script.js:
# Zmień: API_BASE_URL: 'http://localhost:3001'
# Na:    API_BASE_URL: 'http://localhost:TWÓJ_PORT'
```

#### D) Uruchom UI:
```bash
# Metoda 1: Bezpośrednio
cd ui
start index.html

# Metoda 2: Serwer HTTP (zalecane)
npm run ui
# Następnie otwórz: http://localhost:8080
```

## 🔧 Dostępne komendy naprawcze

```bash
npm run diagnose    # Sprawdź wszystko
npm run fix-ui      # Napraw konfigurację UI
npm run db:view     # Sprawdź bazę danych
npm run ui          # Uruchom UI na serwerze
```

## ✅ Jak sprawdzić czy działa?

1. **Serwer API** - otwórz: `http://localhost:3001/api/stats`
2. **Dashboard UI** - sprawdź status połączenia (prawy górny róg)
3. **Baza danych** - uruchom: `npm run db:view`

## 🆘 Jeśli nadal nie działa:

1. **Sprawdź czy masz zainstalowane pakiety:**
   ```bash
   npm install
   ```

2. **Sprawdź czy port nie jest zajęty:**
   ```bash
   netstat -an | findstr :3001
   ```

3. **Restartuj projekt:**
   ```bash
   # Zamknij serwer (Ctrl+C)
   npm start
   ```

4. **Sprawdź konsolę przeglądarki:**
   - Naciśnij F12
   - Sprawdź zakładkę "Console"
   - Szukaj błędów CORS lub sieci

---

💡 **Pro tip:** Zawsze uruchom `npm run diagnose` gdy masz problemy!