// Hata yönetimi örnekleri
class HataYoneticisi {
    
    // Güvenli veri okuma
    static guvenliVeriOku(veri, yol) {
        try {
            // Nokta notasyonu ile iç içe objelere erişim
            const yollar = yol.split('.');
            let sonuc = veri;
            
            for (const adim of yollar) {
                if (sonuc === null || sonuc === undefined) {
                    throw new Error(`Veri bulunamadı: ${adim}`);
                }
                sonuc = sonuc[adim];
            }
            
            return sonuc;
        } catch (hata) {
            console.error('Veri okuma hatası:', hata.message);
            return null;
        }
    }
    
    // Güvenli JSON parse
    static guvenliJsonParse(jsonString) {
        try {
            return JSON.parse(jsonString);
        } catch (hata) {
            console.error('JSON parse hatası:', hata.message);
            return null;
        }
    }
    
    // Güvenli API çağrısı
    static async guvenliApiCagrisi(url) {
        try {
            console.log(`API çağrısı yapılıyor: ${url}`);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const veri = await response.json();
            console.log('API başarılı:', veri);
            return veri;
            
        } catch (hata) {
            if (hata.name === 'TypeError') {
                console.error('Ağ hatası: İnternet bağlantısı yok');
            } else if (hata.message.includes('404')) {
                console.error('Sayfa bulunamadı');
            } else if (hata.message.includes('500')) {
                console.error('Sunucu hatası');
            } else {
                console.error('Bilinmeyen hata:', hata.message);
            }
            return null;
        }
    }
    
    // Hata türlerini test et
    static hataTurleriniTestEt() {
        console.log('=== HATA TÜRLERİ TEST ===\n');
        
        // 1. Syntax Error
        try {
            eval('console.log("test"'); // Eksik parantez
        } catch (hata) {
            console.log('1. Syntax Error:', hata.message);
        }
        
        // 2. Reference Error
        try {
            console.log(tanimlanmamisDegisken);
        } catch (hata) {
            console.log('2. Reference Error:', hata.message);
        }
        
        // 3. Type Error
        try {
            const sayi = 42;
            sayi.push('test'); // Sayıya array metodu uygulama
        } catch (hata) {
            console.log('3. Type Error:', hata.message);
        }
        
        // 4. Custom Error
        try {
            throw new Error('Bu özel bir hata mesajıdır');
        } catch (hata) {
            console.log('4. Custom Error:', hata.message);
        }
        
        console.log('\n=== TEST TAMAMLANDI ===');
    }
}

// Örnek kullanım
const testVerisi = {
    kullanici: {
        profil: {
            isim: 'Ahmet',
            yas: 25
        }
    }
};

// Güvenli veri okuma
console.log('Güvenli okuma:', HataYoneticisi.guvenliVeriOku(testVerisi, 'kullanici.profil.isim'));
console.log('Hatalı yol:', HataYoneticisi.guvenliVeriOku(testVerisi, 'kullanici.profil.email'));

// Güvenli JSON parse
const gecerliJson = '{"isim": "Test"}';
const gecersizJson = '{"isim": "Test"'; // Eksik parantez

console.log('Geçerli JSON:', HataYoneticisi.guvenliJsonParse(gecerliJson));
console.log('Geçersiz JSON:', HataYoneticisi.guvenliJsonParse(gecersizJson));

// Hata türlerini test et
HataYoneticisi.hataTurleriniTestEt();

// Güvenli API çağrısı (demo)
HataYoneticisi.guvenliApiCagrisi('https://jsonplaceholder.typicode.com/posts/1');


