#!/usr/bin/env node

// diagnose.js - Narzędzie diagnostyczne dla API
// Użycie: node diagnose.js

const http = require('http');

console.log('\n🔍 DIAGNOZA API SERWERA\n');
console.log('=' .repeat(50));

// Test połączenia z różnymi portami
async function testPort(port) {
    return new Promise((resolve) => {
        const req = http.request({
            hostname: 'localhost',
            port: port,
            path: '/',
            method: 'GET',
            timeout: 3000
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                resolve({
                    port: port,
                    status: res.statusCode,
                    success: true,
                    data: data
                });
            });
        });

        req.on('error', (error) => {
            resolve({
                port: port,
                success: false,
                error: error.message
            });
        });

        req.on('timeout', () => {
            req.destroy();
            resolve({
                port: port,
                success: false,
                error: 'Timeout'
            });
        });

        req.end();
    });
}

async function runDiagnosis() {
    console.log('\n🔌 TESTOWANIE PORTÓW:');
    console.log('-'.repeat(50));

    // Testuj popularne porty
    const ports = [3000, 3001, 8000, 8080];
    
    for (const port of ports) {
        process.stdout.write(`Port ${port}: `);
        
        const result = await testPort(port);
        
        if (result.success) {
            console.log(`✅ DZIAŁA (Status: ${result.status})`);
            
            // Sprawdź czy to nasz API
            try {
                const response = JSON.parse(result.data);
                if (response.message || response.author) {
                    console.log(`   📡 To wygląda jak nasze API!`);
                    console.log(`   📄 Odpowiedź: ${result.data.substring(0, 100)}...`);
                }
            } catch (e) {
                console.log(`   ⚠️  Nie jest to JSON API`);
            }
        } else {
            console.log(`❌ BŁĄD: ${result.error}`);
        }
    }

    console.log('\n📂 SPRAWDZANIE PLIKÓW:');
    console.log('-'.repeat(50));

    const fs = require('fs');
    const files = [
        'server.js',
        'database.js', 
        'database.sqlite',
        'package.json',
        'ui/index.html',
        'ui/script.js'
    ];

    files.forEach(file => {
        if (fs.existsSync(file)) {
            const stats = fs.statSync(file);
            console.log(`✅ ${file} (${(stats.size / 1024).toFixed(1)} KB)`);
        } else {
            console.log(`❌ ${file} - BRAK PLIKU`);
        }
    });

    console.log('\n🔧 SPRAWDZANIE KONFIGURACJI:');
    console.log('-'.repeat(50));

    try {
        // Sprawdź server.js
        const serverContent = fs.readFileSync('server.js', 'utf8');
        const portMatch = serverContent.match(/const PORT = (\d+)/);
        if (portMatch) {
            console.log(`✅ Port w server.js: ${portMatch[1]}`);
        } else {
            console.log(`❌ Nie znaleziono portu w server.js`);
        }

        // Sprawdź UI config
        if (fs.existsSync('ui/script.js')) {
            const uiContent = fs.readFileSync('ui/script.js', 'utf8');
            const apiUrlMatch = uiContent.match(/API_BASE_URL: '([^']+)'/);
            if (apiUrlMatch) {
                console.log(`✅ URL API w UI: ${apiUrlMatch[1]}`);
            } else {
                console.log(`❌ Nie znaleziono URL API w UI`);
            }
        }

    } catch (error) {
        console.log(`❌ Błąd odczytu konfiguracji: ${error.message}`);
    }

    console.log('\n📦 SPRAWDZANIE PAKIETÓW:');
    console.log('-'.repeat(50));

    try {
        const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        console.log(`✅ Nazwa projektu: ${packageJson.name}`);
        console.log(`✅ Wersja: ${packageJson.version}`);
        
        if (packageJson.dependencies) {
            console.log(`✅ Zależności:`);
            Object.keys(packageJson.dependencies).forEach(dep => {
                console.log(`   - ${dep}: ${packageJson.dependencies[dep]}`);
            });
        }

        // Sprawdź czy node_modules istnieje
        if (fs.existsSync('node_modules')) {
            console.log(`✅ node_modules istnieje`);
        } else {
            console.log(`❌ node_modules nie istnieje - uruchom: npm install`);
        }

    } catch (error) {
        console.log(`❌ Błąd odczytu package.json: ${error.message}`);
    }

    console.log('\n💡 REKOMENDACJE:');
    console.log('-'.repeat(50));

    // Znajdź działający port API
    const workingPort = await findWorkingApiPort();
    
    if (workingPort) {
        console.log(`✅ Serwer API działa na porcie: ${workingPort}`);
        console.log(`🔗 URL: http://localhost:${workingPort}`);
        
        if (workingPort !== 3001) {
            console.log(`⚠️  UWAGA: UI oczekuje portu 3001, ale API działa na ${workingPort}`);
            console.log(`🔧 Opcje naprawy:`);
            console.log(`   1. Zmień port w server.js na 3001`);
            console.log(`   2. Zmień API_BASE_URL w ui/script.js na http://localhost:${workingPort}`);
        }
    } else {
        console.log(`❌ Serwer API nie działa`);
        console.log(`🔧 Jak uruchomić:`);
        console.log(`   1. Sprawdź czy jesteś w odpowiednim folderze`);
        console.log(`   2. Uruchom: npm install`);
        console.log(`   3. Uruchom: npm start`);
        console.log(`   4. Sprawdź czy port nie jest zajęty`);
    }

    console.log('\n🎯 SZYBKI TEST:');
    console.log('-'.repeat(50));
    console.log(`Spróbuj otworzyć w przeglądarce:`);
    console.log(`- http://localhost:3001/ (główny endpoint)`);
    console.log(`- http://localhost:3001/api/users (lista użytkowników)`);
    console.log(`- http://localhost:3001/api/stats (statystyki)`);

    console.log('\n' + '='.repeat(50));
    console.log('✅ Diagnoza zakończona\n');
}

async function findWorkingApiPort() {
    const ports = [3001, 3000, 8000, 8080];
    
    for (const port of ports) {
        const result = await testPort(port);
        if (result.success && result.data.includes('message')) {
            return port;
        }
    }
    return null;
}

// Uruchom diagnozę
runDiagnosis().catch(console.error);