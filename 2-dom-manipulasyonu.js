// Sayfa yüklendiğinde çalışacak fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    // Yeni bir div elementi oluştur
    const yeniDiv = document.createElement('div');
    yeniDiv.id = 'ornek-div';
    yeniDiv.className = 'kutu';
    yeniDiv.textContent = 'Bu yeni bir element!';
    
    // Stil ekle
    yeniDiv.style.backgroundColor = '#f0f0f0';
    yeniDiv.style.padding = '20px';
    yeniDiv.style.margin = '10px';
    yeniDiv.style.border = '2px solid #333';
    
    // Body'ye ekle
    document.body.appendChild(yeniDiv);
    
    // 3 saniye sonra içeriği değiştir
    setTimeout(() => {
        yeniDiv.innerHTML = '<h3>İçerik değişti!</h3><p>Bu artık HTML içeriği.</p>';
    }, 3000);
    
    // 6 saniye sonra elementi sil
    setTimeout(() => {
        yeniDiv.remove();
        console.log('Element silindi!');
    }, 6000);
});


