// Node.js: Promise ile gecikmeli işlem
// Amaç: Belirtilen ms kadar bekleyip sonuç döndüren bir Promise ve zincir kullanımı

function bekle(ms) {
    // Yeni bir Promise döner; ms sonra resolve çağrılır
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Bekleme bitti: ${ms}ms`);
        }, ms);
    });
}

// Promise zinciri
bekle(500)
    .then(sonuc1 => {
        console.log('1:', sonuc1);
        return bekle(1000); // Yeni bir Promise döndür
    })
    .then(sonuc2 => {
        console.log('2:', sonuc2);
        return bekle(1500);
    })
    .then(sonuc3 => {
        console.log('3:', sonuc3);
        console.log('Tüm beklemeler tamamlandı.');
    })
    .catch(hata => {
        console.error('Hata:', hata);
    });


