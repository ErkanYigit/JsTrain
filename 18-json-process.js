// Node.js: JSON dosyası okuyup işlemek (parse/stringify)
// Amaç: 'veri.json' dosyasını okuyup objeye çevirmek, bazı alanları değiştirmek ve tekrar yazmak.

const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const jsonYolu = path.join(__dirname, 'veri.json');

// İlk kez çalıştırma için örnek bir JSON oluştur (yoksa)
if (!fs.existsSync(jsonYolu)) {
    const ornek = {
        uygulama: 'JSON Ornek',
        surum: '1.0.0',
        kullanicilar: [
            { id: 1, isim: 'Ahmet', aktif: true },
            { id: 2, isim: 'Ayşe', aktif: false }
        ]
    };
    fs.writeFileSync(jsonYolu, JSON.stringify(ornek, null, 2), 'utf8');
}

async function calistir() {
    try {
        // Oku ve parse et
        const ham = await fsp.readFile(jsonYolu, 'utf8');
        const data = JSON.parse(ham);

        // İşle: pasif kullanıcıları aktif yap, sürümü artır
        const guncel = {
            ...data,
            surum: '1.0.1',
            kullanicilar: data.kullanicilar.map(k => ({ ...k, aktif: true }))
        };

        // Güzelleştirilmiş (pretty) JSON olarak yaz (2 boşluk girinti)
        await fsp.writeFile(jsonYolu, JSON.stringify(guncel, null, 2), 'utf8');

        console.log('Güncel JSON içeriği:\n');
        console.log(JSON.stringify(guncel, null, 2));
    } catch (err) {
        console.error('JSON işleme hatası:', err.message);
    }
}

calistir();


