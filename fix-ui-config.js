#!/usr/bin/env node

// fix-ui-config.js - Automatyczne naprawianie konfiguracji UI
// Użycie: node fix-ui-config.js [port]

const fs = require('fs');
const path = require('path');

function fixUIConfig(newPort = 3001) {
    console.log('\n🔧 NAPRAWA KONFIGURACJI UI\n');
    console.log('=' .repeat(50));

    const scriptPath = path.join('ui', 'script.js');
    
    // Sprawdź czy plik istnieje
    if (!fs.existsSync(scriptPath)) {
        console.log('❌ Plik ui/script.js nie istnieje!');
        console.log('💡 Sprawdź czy folder ui został utworzony poprawnie');
        return false;
    }

    try {
        // Odczytaj plik
        console.log('📖 Odczytywanie ui/script.js...');
        let content = fs.readFileSync(scriptPath, 'utf8');
        
        // Znajdź obecną konfigurację
        const currentMatch = content.match(/API_BASE_URL: '([^']+)'/);
        if (currentMatch) {
            const currentUrl = currentMatch[1];
            console.log(`📍 Obecny URL: ${currentUrl}`);
            
            const currentPort = currentUrl.match(/:(\d+)/);
            if (currentPort && currentPort[1] == newPort) {
                console.log(`✅ Port już jest poprawnie ustawiony na ${newPort}`);
                return true;
            }
        }
        
        // Zamień URL
        const newUrl = `http://localhost:${newPort}`;
        const updatedContent = content.replace(
            /API_BASE_URL: '[^']+'/,
            `API_BASE_URL: '${newUrl}'`
        );
        
        // Sprawdź czy zmiana została wykonana
        if (updatedContent === content) {
            console.log('❌ Nie znaleziono wzorca API_BASE_URL do zamiany!');
            console.log('💡 Sprawdź format pliku ui/script.js');
            return false;
        }
        
        // Zapisz plik
        console.log(`🔄 Aktualizacja URL na: ${newUrl}`);
        fs.writeFileSync(scriptPath, updatedContent, 'utf8');
        
        console.log('✅ Konfiguracja UI została zaktualizowana!');
        console.log(`📱 Dashboard UI będzie łączyć się z: ${newUrl}`);
        
        return true;
        
    } catch (error) {
        console.error('❌ Błąd podczas aktualizacji:', error.message);
        return false;
    }
}

// Pobierz port z argumentów lub użyj domyślnego
const args = process.argv.slice(2);
const targetPort = args[0] ? parseInt(args[0]) : 3001;

if (isNaN(targetPort) || targetPort < 1000 || targetPort > 65535) {
    console.log('❌ Nieprawidłowy port! Użyj portu między 1000-65535');
    console.log('💡 Przykład: node fix-ui-config.js 3001');
    process.exit(1);
}

console.log(`🎯 Ustawianie portu na: ${targetPort}`);

const success = fixUIConfig(targetPort);

if (success) {
    console.log('\n🚀 Następne kroki:');
    console.log('   1. Uruchom serwer: npm start');
    console.log('   2. Otwórz ui/index.html w przeglądarce');
    console.log('   3. Sprawdź status połączenia w prawym górnym rogu');
    console.log('\n✅ Gotowe!');
} else {
    console.log('\n❌ Naprawa nieudana');
    console.log('💡 Sprawdź ręcznie plik ui/script.js');
    console.log(`   Ustaw: API_BASE_URL: 'http://localhost:${targetPort}'`);
}

console.log('\n' + '=' .repeat(50));