// LocalStorage yardımcı fonksiyonları
const depo = {
    // Veri kaydet
    kaydet: function(anahtar, deger) {
        try {
            localStorage.setItem(anahtar, JSON.stringify(deger));
            console.log(`Veri kaydedildi: ${anahtar}`);
        } catch (hata) {
            console.error('Kaydetme hatası:', hata);
        }
    },
    
    // Veri oku
    oku: function(anahtar) {
        try {
            const veri = localStorage.getItem(anahtar);
            return veri ? JSON.parse(veri) : null;
        } catch (hata) {
            console.error('Okuma hatası:', hata);
            return null;
        }
    },
    
    // Veri sil
    sil: function(anahtar) {
        localStorage.removeItem(anahtar);
        console.log(`Veri silindi: ${anahtar}`);
    },
    
    // Tüm verileri temizle
    temizle: function() {
        localStorage.clear();
        console.log('Tüm veriler temizlendi');
    }
};

// Örnek kullanım
function localStorageOrnekleri() {
    // Kullanıcı bilgilerini kaydet
    const kullanici = {
        isim: 'Ahmet Yılmaz',
        yas: 25,
        sehir: 'İstanbul',
        hobiler: ['kitap okuma', 'yüzme', 'müzik']
    };
    
    depo.kaydet('kullanici', kullanici);
    
    // Ayarları kaydet
    const ayarlar = {
        tema: 'koyu',
        dil: 'tr',
        bildirimler: true
    };
    
    depo.kaydet('ayarlar', ayarlar);
    
    // Verileri oku ve göster
    const kayitliKullanici = depo.oku('kullanici');
    const kayitliAyarlar = depo.oku('ayarlar');
    
    console.log('Kayıtlı Kullanıcı:', kayitliKullanici);
    console.log('Kayıtlı Ayarlar:', kayitliAyarlar);
    
    // Sayfa yenilendiğinde veriler korunur
    console.log('Sayfa yenilendiğinde bu veriler korunacak!');
}

// Fonksiyonu çağır
localStorageOrnekleri();


