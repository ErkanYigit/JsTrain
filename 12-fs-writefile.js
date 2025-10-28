// Node.js: fs.writeFile ile dosyaya yazma
// Amaç: 'cikti.txt' adlı dosyaya metin yazmak ve başarı/hata durumunu bildirmek.

const fs = require('fs'); // Dosya sistemi modülü
const path = require('path'); // Yol işlemleri

const hedefDosya = path.join(__dirname, 'cikti.txt');
const icerik = [
    'Merhaba Node.js!',
    'Bu içerik fs.writeFile ile oluşturuldu.',
    `Tarih: ${new Date().toLocaleString('tr-TR')}`
].join('\n');

// fs.writeFile: Asenkron yazma (varsa üzerine yazar)
fs.writeFile(hedefDosya, icerik, 'utf8', (hata) => {
    if (hata) {
        console.error('Dosyaya yazılamadı:', hata.message);
        return;
    }
    console.log('Yazma başarılı! Dosya yolu:', hedefDosya);
});


