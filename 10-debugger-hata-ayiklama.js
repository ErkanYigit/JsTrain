// Debugger ve hata ayıklama teknikleri
class HataAyiklayici {
    
    // Debugger kullanımı
    static debuggerOrnegi() {
        console.log('Debugger örneği başlıyor...');
        
        const sayilar = [1, 2, 3, 4, 5];
        let toplam = 0;
        
        // Bu satırda debugger çalışacak
        debugger; // Tarayıcıda burada durur
        
        for (let i = 0; i < sayilar.length; i++) {
            toplam += sayilar[i];
            console.log(`İterasyon ${i}: toplam = ${toplam}`);
        }
        
        console.log('Final toplam:', toplam);
    }
    
    // Console.log ile debug
    static consoleDebugOrnegi() {
        console.log('=== CONSOLE DEBUG ÖRNEKLERİ ===');
        
        const kullanici = {
            isim: 'Ahmet',
            yas: 25,
            hobiler: ['kitap', 'müzik', 'spor']
        };
        
        // Farklı console metodları
        console.log('Normal log:', kullanici);
        console.info('Bilgi:', 'Bu bir bilgi mesajı');
        console.warn('Uyarı:', 'Bu bir uyarı mesajı');
        console.error('Hata:', 'Bu bir hata mesajı');
        
        // Tablo formatında göster
        console.table(kullanici);
        
        // Grup halinde göster
        console.group('Kullanıcı Detayları');
        console.log('İsim:', kullanici.isim);
        console.log('Yaş:', kullanici.yas);
        console.log('Hobiler:', kullanici.hobiler);
        console.groupEnd();
        
        // Zaman ölçümü
        console.time('Döngü Süresi');
        for (let i = 0; i < 1000000; i++) {
            // Boş döngü
        }
        console.timeEnd('Döngü Süresi');
    }
    
    // Assert ile doğrulama
    static assertOrnegi() {
        console.log('=== ASSERT ÖRNEKLERİ ===');
        
        function sayiTopla(a, b) {
            return a + b;
        }
        
        // Assert ile test et
        console.assert(sayiTopla(2, 3) === 5, 'Toplama işlemi hatalı');
        console.assert(sayiTopla(0, 0) === 0, 'Sıfır toplama hatalı');
        console.assert(sayiTopla(-1, 1) === 0, 'Negatif toplama hatalı');
        
        // Hatalı assert
        console.assert(sayiTopla(2, 3) === 6, 'Bu assert başarısız olacak');
    }
    
    // Stack trace ile hata takibi
    static stackTraceOrnegi() {
        console.log('=== STACK TRACE ÖRNEĞİ ===');
        
        function fonksiyonA() {
            console.log('Fonksiyon A çalışıyor');
            fonksiyonB();
        }
        
        function fonksiyonB() {
            console.log('Fonksiyon B çalışıyor');
            fonksiyonC();
        }
        
        function fonksiyonC() {
            console.log('Fonksiyon C çalışıyor');
            console.trace('Stack trace burada:');
        }
        
        fonksiyonA();
    }
    
    // Performans analizi
    static performansAnalizi() {
        console.log('=== PERFORMANS ANALİZİ ===');
        
        // Array işlemleri karşılaştırması
        const buyukArray = Array.from({length: 100000}, (_, i) => i);
        
        // For döngüsü
        console.time('For Döngüsü');
        let forToplam = 0;
        for (let i = 0; i < buyukArray.length; i++) {
            forToplam += buyukArray[i];
        }
        console.timeEnd('For Döngüsü');
        
        // ForEach
        console.time('ForEach');
        let forEachToplam = 0;
        buyukArray.forEach(sayi => {
            forEachToplam += sayi;
        });
        console.timeEnd('ForEach');
        
        // Reduce
        console.time('Reduce');
        const reduceToplam = buyukArray.reduce((toplam, sayi) => toplam + sayi, 0);
        console.timeEnd('Reduce');
        
        console.log('Sonuçlar eşit mi?', forToplam === forEachToplam && forEachToplam === reduceToplam);
    }
    
    // Memory leak tespiti
    static memoryLeakTespiti() {
        console.log('=== MEMORY LEAK TESPİTİ ===');
        
        // Bellek kullanımını göster
        if (performance.memory) {
            console.log('Kullanılan bellek:', Math.round(performance.memory.usedJSHeapSize / 1024 / 1024), 'MB');
            console.log('Toplam bellek:', Math.round(performance.memory.totalJSHeapSize / 1024 / 1024), 'MB');
            console.log('Limit:', Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024), 'MB');
        }
        
        // Büyük obje oluştur
        const buyukObje = {};
        for (let i = 0; i < 10000; i++) {
            buyukObje[`anahtar${i}`] = `deger${i}`.repeat(100);
        }
        
        console.log('Büyük obje oluşturuldu');
        
        if (performance.memory) {
            console.log('Yeni bellek kullanımı:', Math.round(performance.memory.usedJSHeapSize / 1024 / 1024), 'MB');
        }
    }
}

// Tüm debug örneklerini çalıştır
console.log('🔍 HATA AYIKLAMA ÖRNEKLERİ BAŞLIYOR...\n');

HataAyiklayici.consoleDebugOrnegi();
HataAyiklayici.assertOrnegi();
HataAyiklayici.stackTraceOrnegi();
HataAyiklayici.performansAnalizi();
HataAyiklayici.memoryLeakTespiti();

// Debugger örneği (tarayıcıda çalıştırın)
console.log('\n⚠️  Debugger örneği için tarayıcıda çalıştırın:');
console.log('HataAyiklayici.debuggerOrnegi();');


