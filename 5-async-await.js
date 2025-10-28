// Asenkron fonksiyon örnekleri
async function asenkronOrnekleri() {
    console.log('1. İşlem başladı');
    
    // Promise ile zamanlayıcı
    function bekle(sure) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(`Bekleme tamamlandı: ${sure}ms`);
            }, sure);
        });
    }
    
    // Sıralı işlemler
    console.log('2. İlk bekleme başlıyor...');
    const sonuc1 = await bekle(1000);
    console.log('3.', sonuc1);
    
    console.log('4. İkinci bekleme başlıyor...');
    const sonuc2 = await bekle(2000);
    console.log('5.', sonuc2);
    
    // Paralel işlemler
    console.log('6. Paralel işlemler başlıyor...');
    const [paralel1, paralel2, paralel3] = await Promise.all([
        bekle(1500),
        bekle(1000),
        bekle(2000)
    ]);
    
    console.log('7. Paralel sonuçlar:', paralel1, paralel2, paralel3);
    
    // API çağrısı örneği
    try {
        console.log('8. API çağrısı yapılıyor...');
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const veri = await response.json();
        console.log('9. API verisi:', veri.title);
    } catch (hata) {
        console.error('API hatası:', hata);
    }
    
    console.log('10. Tüm işlemler tamamlandı!');
}

// Fonksiyonu çağır
asenkronOrnekleri();


