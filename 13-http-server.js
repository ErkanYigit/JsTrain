// Node.js: http.createServer ile basit HTTP sunucusu
// Amaç: 3000 portunda çalışan, basit path kontrolü ile yanıt veren bir sunucu kurmak.

const http = require('http'); // HTTP sunucusu için çekirdek modül

const PORT = 3000; // Dinlenecek port

// İstek geldiğinde çalışacak sunucu mantığı
const server = http.createServer((req, res) => {
    // Basit routing: URL yoluna göre farklı cevaplar
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Merhaba! Ana sayfadasınız.');
        return;
    }

    if (req.url === '/hakkinda' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ uygulama: 'Ornek HTTP Sunucu', surum: '1.0.0' }));
        return;
    }

    // Bulunamadı
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Sayfa bulunamadı');
});

// Sunucuyu belirtilen portta başlat
server.listen(PORT, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});


