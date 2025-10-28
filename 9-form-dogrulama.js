// Form doğrulama sınıfı
class FormDogrulayici {
    
    // E-posta doğrulama
    static emailDogrula(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Telefon doğrulama (Türkiye)
    static telefonDogrula(telefon) {
        // Türkiye telefon formatları: 05XX XXX XX XX veya +90 5XX XXX XX XX
        const telefonRegex = /^(\+90|0)?[5][0-9]{9}$/;
        return telefonRegex.test(telefon.replace(/\s/g, ''));
    }
    
    // Şifre doğrulama
    static sifreDogrula(sifre) {
        const hatalar = [];
        
        if (sifre.length < 8) {
            hatalar.push('Şifre en az 8 karakter olmalı');
        }
        
        if (!/[A-Z]/.test(sifre)) {
            hatalar.push('En az bir büyük harf içermeli');
        }
        
        if (!/[a-z]/.test(sifre)) {
            hatalar.push('En az bir küçük harf içermeli');
        }
        
        if (!/[0-9]/.test(sifre)) {
            hatalar.push('En az bir rakam içermeli');
        }
        
        if (!/[!@#$%^&*]/.test(sifre)) {
            hatalar.push('En az bir özel karakter içermeli (!@#$%^&*)');
        }
        
        return {
            gecerli: hatalar.length === 0,
            hatalar: hatalar
        };
    }
    
    // TC Kimlik No doğrulama
    static tcKimlikDogrula(tc) {
        if (!/^[0-9]{11}$/.test(tc)) {
            return false;
        }
        
        const rakamlar = tc.split('').map(Number);
        
        // İlk rakam 0 olamaz
        if (rakamlar[0] === 0) {
            return false;
        }
        
        // TC algoritması
        const tekToplam = rakamlar[0] + rakamlar[2] + rakamlar[4] + rakamlar[6] + rakamlar[8];
        const ciftToplam = rakamlar[1] + rakamlar[3] + rakamlar[5] + rakamlar[7];
        
        const onuncuRakam = (tekToplam * 7 - ciftToplam) % 10;
        const onbirinciRakam = (tekToplam + ciftToplam + rakamlar[9]) % 10;
        
        return rakamlar[9] === onuncuRakam && rakamlar[10] === onbirinciRakam;
    }
    
    // Kullanıcı bilgilerini doğrula
    static kullaniciBilgileriniDogrula(bilgiler) {
        const sonuclar = {
            gecerli: true,
            hatalar: {}
        };
        
        // İsim kontrolü
        if (!bilgiler.isim || bilgiler.isim.trim().length < 2) {
            sonuclar.gecerli = false;
            sonuclar.hatalar.isim = 'İsim en az 2 karakter olmalı';
        }
        
        // E-posta kontrolü
        if (!bilgiler.email || !this.emailDogrula(bilgiler.email)) {
            sonuclar.gecerli = false;
            sonuclar.hatalar.email = 'Geçerli bir e-posta adresi girin';
        }
        
        // Telefon kontrolü
        if (bilgiler.telefon && !this.telefonDogrula(bilgiler.telefon)) {
            sonuclar.gecerli = false;
            sonuclar.hatalar.telefon = 'Geçerli bir telefon numarası girin (05XX XXX XX XX)';
        }
        
        // Şifre kontrolü
        if (bilgiler.sifre) {
            const sifreSonuc = this.sifreDogrula(bilgiler.sifre);
            if (!sifreSonuc.gecerli) {
                sonuclar.gecerli = false;
                sonuclar.hatalar.sifre = sifreSonuc.hatalar;
            }
        }
        
        // TC Kimlik kontrolü
        if (bilgiler.tcKimlik && !this.tcKimlikDogrula(bilgiler.tcKimlik)) {
            sonuclar.gecerli = false;
            sonuclar.hatalar.tcKimlik = 'Geçerli bir TC Kimlik No girin';
        }
        
        return sonuclar;
    }
}

// Test verileri
const testKullanici = {
    isim: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    telefon: '0555 123 45 67',
    sifre: 'Güvenli123!',
    tcKimlik: '12345678901'
};

const testKullaniciHatali = {
    isim: 'A',
    email: 'gecersiz-email',
    telefon: '123',
    sifre: '123',
    tcKimlik: '123'
};

// Doğrulama testleri
console.log('=== FORM DOĞRULAMA TESTLERİ ===\n');

console.log('1. E-posta Doğrulama:');
console.log('Geçerli:', FormDogrulayici.emailDogrula('test@example.com'));
console.log('Geçersiz:', FormDogrulayici.emailDogrula('gecersiz-email'));

console.log('\n2. Telefon Doğrulama:');
console.log('Geçerli:', FormDogrulayici.telefonDogrula('0555 123 45 67'));
console.log('Geçersiz:', FormDogrulayici.telefonDogrula('123'));

console.log('\n3. Şifre Doğrulama:');
const sifreSonuc = FormDogrulayici.sifreDogrula('Güvenli123!');
console.log('Şifre geçerli:', sifreSonuc.gecerli);
if (!sifreSonuc.gecerli) {
    console.log('Hatalar:', sifreSonuc.hatalar);
}

console.log('\n4. TC Kimlik Doğrulama:');
console.log('Geçerli:', FormDogrulayici.tcKimlikDogrula('12345678901'));
console.log('Geçersiz:', FormDogrulayici.tcKimlikDogrula('123'));

console.log('\n5. Kullanıcı Bilgileri Doğrulama:');
const dogrulamaSonuc = FormDogrulayici.kullaniciBilgileriniDogrula(testKullanici);
console.log('Geçerli:', dogrulamaSonuc.gecerli);
if (!dogrulamaSonuc.gecerli) {
    console.log('Hatalar:', dogrulamaSonuc.hatalar);
}

console.log('\n6. Hatalı Kullanıcı Bilgileri:');
const hataliSonuc = FormDogrulayici.kullaniciBilgileriniDogrula(testKullaniciHatali);
console.log('Geçerli:', hataliSonuc.gecerli);
console.log('Hatalar:', hataliSonuc.hatalar);


