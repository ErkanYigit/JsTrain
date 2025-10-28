// Node.js: async/await ile dosya okuma-yazma zinciri
// Amaç: Bir dosyayı okuyup dönüştürmek, başka bir dosyaya yazmak (fs.promises)

const fs = require('fs');
const fsp = require('fs/promises'); // Promise tabanlı fs API
const path = require('path');

const girisDosyasi = path.join(__dirname, 'giris.txt');
const cikisDosyasi = path.join(__dirname, 'cikis.txt');

// Başlangıç için bir giriş dosyası oluşturalım (yoksa)
if (!fs.existsSync(girisDosyasi)) {
    fs.writeFileSync(girisDosyasi, 'nodejs \n öğreniyorum \n harika!');
}

async function islemZinciri() {
    try {
        // 1) Oku
        const ham = await fsp.readFile(girisDosyasi, 'utf8');

        // 2) Dönüştür (satırları kırp, büyük harfe çevir, numaralandır)
        const satirlar = ham
            .split('\n')
            .map(s => s.trim())
            .filter(Boolean)
            .map((s, i) => `${i + 1}. ${s.toUpperCase()}`)
            .join('\n');

        // 3) Yaz
        await fsp.writeFile(cikisDosyasi, satirlar, 'utf8');

        // 4) Kontrol için tekrar oku
        const sonuc = await fsp.readFile(cikisDosyasi, 'utf8');
        console.log('Dönüştürülen içerik:\n');
        console.log(sonuc);
    } catch (err) {
        console.error('İşlem başarısız:', err.message);
    }
}

islemZinciri();


