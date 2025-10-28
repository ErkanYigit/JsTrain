// Node.js: fs.readFile ile dosya okuma
// Amaç: Aynı klasördeki 'ornek.txt' dosyasını UTF-8 olarak okuyup ekrana yazmak.

const fs = require('fs'); // Çekirdek 'fs' modülünü dahil ediyoruz
const path = require('path'); // Güvenli yol birleştirme için 'path' modülü

// Okunacak dosyanın yolunu belirleyelim (script ile aynı dizin)
const dosyaYolu = path.join(__dirname, 'ornek.txt');

// İlk çalıştırmada dosya olmayabilir; örnek içerik oluşturmayı deneyelim (sessizce)
if (!fs.existsSync(dosyaYolu)) {
    fs.writeFileSync(dosyaYolu, 'Merhaba! Bu bir örnek metindir.\nİkinci satır.');
}

// fs.readFile: Callback tabanlı okuma
fs.readFile(dosyaYolu, 'utf8', (hata, icerik) => {
    // Hata varsa yakalayalım
    if (hata) {
        console.error('Dosya okunamadı:', hata.message);
        return; // Devam etmeyelim
    }

    // Başarılıysa içeriği yazdıralım
    console.log('Dosya içeriği:\n');
    console.log(icerik);
});


