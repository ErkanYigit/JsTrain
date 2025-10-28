// Hava durumu uygulaması
class HavaDurumu {
    constructor() {
        this.apiKey = 'demo'; // Gerçek uygulamada API key gerekir
        this.baseUrl = 'https://api.openweathermap.org/data/2.5/weather';
    }
    
    // Şehir adına göre hava durumu getir
    async havaDurumuGetir(sehir) {
        try {
            console.log(`${sehir} için hava durumu getiriliyor...`);
            
            // API çağrısı (demo için mock veri kullanıyoruz)
            const mockVeri = this.mockHavaDurumuVerisi(sehir);
            
            // Gerçek API çağrısı için (API key gerekir):
            // const url = `${this.baseUrl}?q=${sehir}&appid=${this.apiKey}&units=metric&lang=tr`;
            // const response = await fetch(url);
            // const veri = await response.json();
            
            this.havaDurumuGoster(mockVeri);
            
        } catch (hata) {
            console.error('Hava durumu alınamadı:', hata.message);
        }
    }
    
    // Mock veri oluştur (demo için)
    mockHavaDurumuVerisi(sehir) {
        const sicakliklar = [15, 20, 25, 30, 35];
        const durumlar = ['Açık', 'Bulutlu', 'Yağmurlu', 'Karlı', 'Sisli'];
        
        return {
            name: sehir,
            main: {
                temp: sicakliklar[Math.floor(Math.random() * sicakliklar.length)],
                humidity: Math.floor(Math.random() * 50) + 30
            },
            weather: [{
                description: durumlar[Math.floor(Math.random() * durumlar.length)]
            }],
            wind: {
                speed: Math.floor(Math.random() * 20) + 5
            }
        };
    }
    
    // Hava durumu bilgilerini göster
    havaDurumuGoster(veri) {
        console.log('\n🌤️  HAVA DURUMU RAPORU');
        console.log('========================');
        console.log(`📍 Şehir: ${veri.name}`);
        console.log(`🌡️  Sıcaklık: ${veri.main.temp}°C`);
        console.log(`☁️  Durum: ${veri.weather[0].description}`);
        console.log(`💧 Nem: %${veri.main.humidity}`);
        console.log(`💨 Rüzgar: ${veri.wind.speed} km/h`);
        
        // Sıcaklık değerlendirmesi
        if (veri.main.temp < 10) {
            console.log('❄️  Çok soğuk! Kalın giyinin.');
        } else if (veri.main.temp < 20) {
            console.log('🧥 Serin, hafif giyinin.');
        } else if (veri.main.temp < 30) {
            console.log('👕 Güzel hava, rahat giyinin.');
        } else {
            console.log('🔥 Sıcak! İnce giyinin.');
        }
        
        console.log('========================\n');
    }
    
    // Birden fazla şehir için hava durumu
    async cokluHavaDurumu(sehirler) {
        console.log('Birden fazla şehir için hava durumu getiriliyor...\n');
        
        for (const sehir of sehirler) {
            await this.havaDurumuGetir(sehir);
            // Şehirler arası kısa bekleme
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }
}

// Uygulamayı başlat
const havaDurumuApp = new HavaDurumu();

// Örnek kullanım
havaDurumuApp.havaDurumuGetir('İstanbul');
havaDurumuApp.havaDurumuGetir('Ankara');

// Birden fazla şehir
havaDurumuApp.cokluHavaDurumu(['İzmir', 'Bursa', 'Antalya']);


