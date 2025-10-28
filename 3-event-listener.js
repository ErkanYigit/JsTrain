// Sayfa yüklendiğinde çalışacak
document.addEventListener('DOMContentLoaded', function() {
    // Buton oluştur
    const buton = document.createElement('button');
    buton.textContent = 'Bana Tıkla!';
    buton.style.padding = '10px 20px';
    buton.style.fontSize = '16px';
    buton.style.cursor = 'pointer';
    
    // Sayacı başlat
    let tiklanmaSayisi = 0;
    
    // Tıklama olayını dinle
    buton.addEventListener('click', function() {
        tiklanmaSayisi++;
        console.log(`Buton ${tiklanmaSayisi} kez tıklandı!`);
        
        // Butonun rengini değiştir
        if (tiklanmaSayisi % 2 === 0) {
            buton.style.backgroundColor = '#4CAF50';
            buton.style.color = 'white';
        } else {
            buton.style.backgroundColor = '#f44336';
            buton.style.color = 'white';
        }
        
        // Buton metnini güncelle
        buton.textContent = `Tıklama: ${tiklanmaSayisi}`;
    });
    
    // Mouse üzerine gelme olayı
    buton.addEventListener('mouseenter', function() {
        buton.style.transform = 'scale(1.1)';
        buton.style.transition = 'transform 0.2s';
    });
    
    // Mouse ayrılma olayı
    buton.addEventListener('mouseleave', function() {
        buton.style.transform = 'scale(1)';
    });
    
    // Body'ye ekle
    document.body.appendChild(buton);
});


