#!/usr/bin/env node

// add-sample-users.js - Dodawanie przykładowych użytkowników
// Użycie: node add-sample-users.js

const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

// Lista 30 przykładowych użytkowników
const sampleUsers = [
    { name: "Anna Kowalska", email: "anna.kowalska@email.com", age: 28, city: "Warszawa" },
    { name: "Piotr Nowak", email: "piotr.nowak@email.com", age: 34, city: "Kraków" },
    { name: "Maria Wiśniewska", email: "maria.wisniewska@email.com", age: 26, city: "Gdańsk" },
    { name: "Tomasz Wójcik", email: "tomasz.wojcik@email.com", age: 31, city: "Wrocław" },
    { name: "Katarzyna Kamińska", email: "katarzyna.kaminska@email.com", age: 29, city: "Poznań" },
    { name: "Michał Lewandowski", email: "michal.lewandowski@email.com", age: 33, city: "Łódź" },
    { name: "Agnieszka Zielińska", email: "agnieszka.zielinska@email.com", age: 27, city: "Warszawa" },
    { name: "Paweł Szymański", email: "pawel.szymanski@email.com", age: 30, city: "Kraków" },
    { name: "Magdalena Woźniak", email: "magdalena.wozniak@email.com", age: 25, city: "Gdańsk" },
    { name: "Łukasz Dąbrowski", email: "lukasz.dabrowski@email.com", age: 32, city: "Wrocław" },
    { name: "Joanna Kozłowska", email: "joanna.kozlowska@email.com", age: 28, city: "Poznań" },
    { name: "Marcin Jankowski", email: "marcin.jankowski@email.com", age: 35, city: "Łódź" },
    { name: "Aleksandra Mazur", email: "aleksandra.mazur@email.com", age: 24, city: "Warszawa" },
    { name: "Grzegorz Krawczyk", email: "grzegorz.krawczyk@email.com", age: 36, city: "Kraków" },
    { name: "Natalia Piotrowska", email: "natalia.piotrowska@email.com", age: 23, city: "Gdańsk" },
    { name: "Krzysztof Grabowski", email: "krzysztof.grabowski@email.com", age: 38, city: "Wrocław" },
    { name: "Monika Pawłowska", email: "monika.pawlowska@email.com", age: 26, city: "Poznań" },
    { name: "Rafał Michalski", email: "rafal.michalski@email.com", age: 29, city: "Łódź" },
    { name: "Ewelina Nowicka", email: "ewelina.nowicka@email.com", age: 27, city: "Warszawa" },
    { name: "Adam Ostaszewski", email: "adam.ostaszewski@email.com", age: 31, city: "Kraków" },
    { name: "Beata Rutkowska", email: "beata.rutkowska@email.com", age: 33, city: "Gdańsk" },
    { name: "Damian Sikora", email: "damian.sikora@email.com", age: 28, city: "Wrocław" },
    { name: "Justyna Włodarczyk", email: "justyna.wlodarczyk@email.com", age: 25, city: "Poznań" },
    { name: "Sebastian Adamczyk", email: "sebastian.adamczyk@email.com", age: 37, city: "Łódź" },
    { name: "Karolina Dudek", email: "karolina.dudek@email.com", age: 24, city: "Warszawa" },
    { name: "Bartosz Majewski", email: "bartosz.majewski@email.com", age: 30, city: "Kraków" },
    { name: "Wioletta Stępień", email: "wioletta.stepien@email.com", age: 32, city: "Gdańsk" },
    { name: "Maciej Borkowski", email: "maciej.borkowski@email.com", age: 35, city: "Wrocław" },
    { name: "Izabela Jaworska", email: "izabela.jaworska@email.com", age: 26, city: "Poznań" },
    { name: "Dominik Marciniak", email: "dominik.marciniak@email.com", age: 34, city: "Łódź" }
];

// Lista przykładowych zadań
const sampleTodos = [
    { title: "Nauka React.js", description: "Ukończyć kurs React na platformie online", priority: "high" },
    { title: "Projekt strony internetowej", description: "Stworzyć responsywną stronę dla klienta", priority: "medium" },
    { title: "Code review", description: "Przejrzeć kod w projekcie zespołowym", priority: "medium" },
    { title: "Aktualizacja dokumentacji", description: "Zaktualizować README projektu", priority: "low" },
    { title: "Optymalizacja bazy danych", description: "Poprawić wydajność zapytań SQL", priority: "high" },
    { title: "Testy jednostkowe", description: "Napisać testy dla modułu autoryzacji", priority: "medium" },
    { title: "Backup systemu", description: "Wykonać kopię zapasową bazy danych", priority: "high" },
    { title: "Spotkanie z klientem", description: "Omówić wymagania nowego projektu", priority: "medium" },
    { title: "Refaktoryzacja kodu", description: "Uporządkować kod w module płatności", priority: "low" },
    { title: "Aktualizacja bibliotek", description: "Zaktualizować zależności projektu", priority: "medium" },
    { title: "Analiza wydajności", description: "Sprawdzić czasy ładowania aplikacji", priority: "high" },
    { title: "Implementacja API", description: "Dodać nowe endpointy do REST API", priority: "high" },
    { title: "Szkolenie zespołu", description: "Przeprowadzić warsztaty z Git", priority: "low" },
    { title: "Bezpieczeństwo aplikacji", description: "Audyt bezpieczeństwa systemu", priority: "high" },
    { title: "Konfiguracja CI/CD", description: "Ustawić pipeline na GitLab", priority: "medium" },
    { title: "Monitoring systemu", description: "Dodać alerty do Grafana", priority: "medium" },
    { title: "Migracja danych", description: "Przenieść dane ze starego systemu", priority: "high" },
    { title: "UX Research", description: "Przeprowadzić badania użytkowników", priority: "low" },
    { title: "Mobile App", description: "Rozpocząć prace nad aplikacją mobilną", priority: "medium" },
    { title: "Docker Setup", description: "Skonteneryzować aplikację", priority: "medium" }
];

async function addSampleData() {
    console.log('\n🚀 DODAWANIE PRZYKŁADOWYCH UŻYTKOWNIKÓW I ZADAŃ\n');
    console.log('=' .repeat(60));

    try {
        // Otwórz bazę danych
        const db = await open({
            filename: './database.sqlite',
            driver: sqlite3.Database
        });

        console.log('📦 Połączono z bazą danych...');

        // Sprawdź ile użytkowników już jest w bazie
        const currentUsers = await db.get('SELECT COUNT(*) as count FROM users');
        console.log(`📊 Aktualna liczba użytkowników: ${currentUsers.count}`);

        let addedUsers = 0;
        let addedTodos = 0;

        // Dodaj użytkowników
        console.log('\n👥 Dodawanie użytkowników...');
        for (const user of sampleUsers) {
            try {
                // Sprawdź czy email już istnieje
                const existingUser = await db.get('SELECT id FROM users WHERE email = ?', user.email);
                
                if (!existingUser) {
                    const result = await db.run(
                        'INSERT INTO users (name, email, age, city) VALUES (?, ?, ?, ?)',
                        [user.name, user.email, user.age, user.city]
                    );
                    console.log(`✅ Dodano: ${user.name} (ID: ${result.lastID})`);
                    addedUsers++;
                } else {
                    console.log(`⚠️  Pominięto: ${user.name} (email już istnieje)`);
                }
            } catch (error) {
                console.log(`❌ Błąd przy dodawaniu ${user.name}: ${error.message}`);
            }
        }

        // Pobierz wszystkich użytkowników do przypisania zadań
        const allUsers = await db.all('SELECT id, name FROM users');
        
        // Dodaj zadania (losowo przypisane do użytkowników)
        console.log('\n📋 Dodawanie zadań...');
        for (const todo of sampleTodos) {
            try {
                // Losowo wybierz użytkownika
                const randomUser = allUsers[Math.floor(Math.random() * allUsers.length)];
                
                // Losowo określ czy zadanie jest ukończone (30% szans)
                const completed = Math.random() < 0.3 ? 1 : 0;
                
                await db.run(
                    'INSERT INTO todos (title, description, priority, user_id, completed) VALUES (?, ?, ?, ?, ?)',
                    [todo.title, todo.description, todo.priority, randomUser.id, completed]
                );
                
                const status = completed ? '✅' : '⏳';
                console.log(`${status} Dodano zadanie: "${todo.title}" → ${randomUser.name}`);
                addedTodos++;
            } catch (error) {
                console.log(`❌ Błąd przy dodawaniu zadania "${todo.title}": ${error.message}`);
            }
        }

        // Podsumowanie
        console.log('\n📊 PODSUMOWANIE:');
        console.log('-'.repeat(60));
        console.log(`👥 Dodano użytkowników: ${addedUsers}`);
        console.log(`📋 Dodano zadań: ${addedTodos}`);

        // Aktualne statystyki
        const finalStats = await db.get(`
            SELECT 
                (SELECT COUNT(*) FROM users) as total_users,
                (SELECT COUNT(*) FROM todos) as total_todos,
                (SELECT COUNT(*) FROM todos WHERE completed = 1) as completed_todos,
                (SELECT AVG(age) FROM users) as avg_age
        `);

        console.log('\n📈 AKTUALNE STATYSTYKI BAZY:');
        console.log('-'.repeat(60));
        console.log(`👥 Łączna liczba użytkowników: ${finalStats.total_users}`);
        console.log(`📋 Łączna liczba zadań: ${finalStats.total_todos}`);
        console.log(`✅ Ukończone zadania: ${finalStats.completed_todos}`);
        console.log(`🎂 Średni wiek: ${Math.round(finalStats.avg_age)} lat`);

        // Statystyki miast
        const cityStats = await db.all(`
            SELECT city, COUNT(*) as count 
            FROM users 
            WHERE city IS NOT NULL 
            GROUP BY city 
            ORDER BY count DESC
        `);

        console.log('\n🏙️  ROZKŁAD PO MIASTACH:');
        console.log('-'.repeat(60));
        cityStats.forEach(city => {
            console.log(`📍 ${city.city}: ${city.count} użytkowników`);
        });

        await db.close();
        
        console.log('\n🎉 GOTOWE!');
        console.log('✅ Dane zostały dodane do bazy');
        console.log('🔄 Odśwież Dashboard aby zobaczyć nowe dane');
        console.log('\n💡 Wskazówki:');
        console.log('   - Otwórz Dashboard: http://localhost:8080');
        console.log('   - Sprawdź statystyki w sekcji Dashboard');
        console.log('   - Przeglądaj użytkowników z filtrami');
        console.log('   - Zobacz zadania w sekcji "Zadania"');
        console.log('\n' + '=' .repeat(60));

    } catch (error) {
        console.error('❌ BŁĄD:', error.message);
        console.log('\n💡 Upewnij się, że:');
        console.log('   1. Serwer API był uruchomiony wcześniej (żeby utworzyć bazę)');
        console.log('   2. Plik database.sqlite istnieje');
        console.log('   3. Masz zainstalowane pakiety: npm install');
    }
}

// Uruchom skrypt
addSampleData();