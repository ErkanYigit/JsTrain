// Node.js: Küçük bir CLI Todo uygulaması (çekirdek modüllerle)
// Özellikler:
// - Dosyada kalıcı saklama (todos.json)
// - Komutlar: list | add "metin" | done <id> | remove <id>
// Kullanım örnekleri:
//   node 20-cli-todo.js list
//   node 20-cli-todo.js add "Alışveriş yap"
//   node 20-cli-todo.js done 1
//   node 20-cli-todo.js remove 2

const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const DB_PATH = path.join(__dirname, 'todos.json');

function ensureDb() {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, '[]', 'utf8');
    }
}

async function readTodos() {
    ensureDb();
    const raw = await fsp.readFile(DB_PATH, 'utf8');
    return JSON.parse(raw);
}

async function writeTodos(todos) {
    await fsp.writeFile(DB_PATH, JSON.stringify(todos, null, 2), 'utf8');
}

function printTodos(todos) {
    if (todos.length === 0) {
        console.log('Henüz todo yok.');
        return;
    }
    console.log('ID  Durum  Metin');
    console.log('--  -----  -----');
    todos.forEach(t => {
        const durum = t.done ? '✅' : '⏳';
        console.log(String(t.id).padEnd(3), durum.padEnd(6), t.text);
    });
}

async function main() {
    const [,, cmd, ...args] = process.argv;
    const todos = await readTodos();

    switch (cmd) {
        case 'list': {
            printTodos(todos);
            break;
        }
        case 'add': {
            const text = args.join(' ').trim().replace(/^"|"$/g, '');
            if (!text) {
                console.log('Kullanım: node 20-cli-todo.js add "metin"');
                break;
            }
            const nextId = (todos.at(-1)?.id || 0) + 1;
            const yeni = { id: nextId, text, done: false, createdAt: new Date().toISOString() };
            todos.push(yeni);
            await writeTodos(todos);
            console.log('Eklendi:', yeni);
            break;
        }
        case 'done': {
            const id = Number(args[0]);
            if (!id) {
                console.log('Kullanım: node 20-cli-todo.js done <id>');
                break;
            }
            const item = todos.find(t => t.id === id);
            if (!item) {
                console.log('Bulunamadı:', id);
                break;
            }
            item.done = true;
            item.doneAt = new Date().toISOString();
            await writeTodos(todos);
            console.log('Tamamlandı:', item);
            break;
        }
        case 'remove': {
            const id = Number(args[0]);
            if (!id) {
                console.log('Kullanım: node 20-cli-todo.js remove <id>');
                break;
            }
            const yeni = todos.filter(t => t.id !== id);
            if (yeni.length === todos.length) {
                console.log('Silinecek id bulunamadı:', id);
                break;
            }
            await writeTodos(yeni);
            console.log('Silindi:', id);
            break;
        }
        default: {
            console.log('Komutlar: list | add "metin" | done <id> | remove <id>');
        }
    }
}

main().catch(err => {
    console.error('Beklenmeyen hata:', err.message);
});


