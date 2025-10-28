// JSONPlaceholder API'sinden kullanıcı verilerini çekme
async function kullaniciVerileriniCek() {
    try {
        // API'ye istek gönder
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        
        // Yanıtın başarılı olup olmadığını kontrol et
        if (!response.ok) {
            throw new Error(`HTTP Hatası: ${response.status}`);
        }
        
        // JSON verisini JavaScript objesine çevir
        const kullanici = await response.json();
        
        // Konsola yazdır
        console.log('Kullanıcı Bilgileri:', kullanici);
        console.log('İsim:', kullanici.name);
        console.log('E-posta:', kullanici.email);
        
    } catch (hata) {
        console.error('Veri çekme hatası:', hata.message);
    }
}

// Fonksiyonu çağır
kullaniciVerileriniCek();


