// Node.js: EventEmitter ile özel olay oluşturma
// Amaç: Özel bir "islem" olayı tanımlayıp tetiklemek, dinlemek ve parametre geçirmek.

const EventEmitter = require('events'); // Çekirdek events modülü

class Islemler extends EventEmitter {
    baslat(veri) {
        // İşlem başlatıldığında olay yayınla
        this.emit('basladi', { zaman: new Date(), veri });

        // Sahte bir asenkron iş: 700ms sonra bitti olayı
        setTimeout(() => {
            // Örnek: başarımı keyfi belirleyelim
            const basarili = Math.random() > 0.2;
            if (basarili) {
                this.emit('bitti', { sonuc: 'ok', sureMs: 700 });
            } else {
                this.emit('hata', new Error('İşlem başarısız oldu'));
            }
        }, 700);
    }
}

const islemler = new Islemler();

// Olayları dinleyelim
islemler.on('basladi', (bilgi) => {
    console.log('İşlem başladı:', bilgi);
});

islemler.on('bitti', (bilgi) => {
    console.log('İşlem bitti:', bilgi);
});

islemler.on('hata', (err) => {
    console.error('Hata yakalandı:', err.message);
});

// Tetikle
islemler.baslat({ islemId: Date.now(), aciklama: 'Örnek işlem' });


