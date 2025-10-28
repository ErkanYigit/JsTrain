// Node.js: try/catch ile hata yönetimi
// Amaç: Senkron ve asenkron (async/await) hataları yakalayıp anlamlı mesajlar göstermek.

const fs = require('fs/promises');
const path = require('path');

async function guvenliOku(dosya) {
    try {
        const icerik = await fs.readFile(dosya, 'utf8');
        return icerik;
    } catch (err) {
        // Hata türüne göre özelleştirilebilir
        if (err.code === 'ENOENT') {
            console.error('Dosya bulunamadı:', dosya);
        } else {
            console.error('Okuma hatası:', err.message);
        }
        return null;
    }
}

function guvenliParse(jsonMetin) {
    try {
        return JSON.parse(jsonMetin);
    } catch (err) {
        console.error('Geçersiz JSON:', err.message);
        return null;
    }
}

(async () => {
    // Bilerek var olmayan bir dosya adı
    const dosya = path.join(__dirname, 'yok.json');
    const icerik = await guvenliOku(dosya);

    if (!icerik) {
        console.log('Okunacak içerik yok, devam ediliyor...');
    }

    // Geçersiz JSON örneği
    const bozuk = '{"ad": "Test"'; // Kapanmayan JSON
    const obj = guvenliParse(bozuk);
    console.log('Parse edilen obje:', obj); // null olacaktır
})();


