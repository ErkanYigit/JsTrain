// Node.js: readline ile terminalden giriş alma
// Amaç: Kullanıcıdan isim ve yaş bilgisini alıp özet mesaj yazmak.

const readline = require('readline'); // Çekirdek readline modülü

// Arayüz oluştur (stdin/stdout ile)
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Soru sorma yardımcıları (Promise sarmalayıcı)
function sor(s) {
    return new Promise(resolve => rl.question(s, resolve));
}

(async () => {
    try {
        const isim = await sor('İsmin nedir? ');
        const yas = await sor('Yaşın kaç? ');

        const yasSayisi = Number(yas);
        if (Number.isNaN(yasSayisi)) {
            console.log('Lütfen sayısal bir yaş girin.');
        } else {
            console.log(`Merhaba ${isim}, ${yasSayisi} yaşındasın!`);
        }
    } finally {
        rl.close(); // Arayüzü kapat
    }
})();


