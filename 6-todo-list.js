// Todo List uygulaması
class TodoList {
    constructor() {
        this.todos = [];
        this.init();
    }
    
    init() {
        // LocalStorage'dan verileri yükle
        this.loadFromStorage();
        this.render();
    }
    
    // Yeni todo ekle
    ekle(metin) {
        const yeniTodo = {
            id: Date.now(), // Benzersiz ID
            metin: metin,
            tamamlandi: false,
            tarih: new Date().toLocaleString('tr-TR')
        };
        
        this.todos.push(yeniTodo);
        this.saveToStorage();
        this.render();
        console.log('Todo eklendi:', yeniTodo);
    }
    
    // Todo'yu sil
    sil(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveToStorage();
        this.render();
        console.log('Todo silindi:', id);
    }
    
    // Todo'yu tamamla/tamamlanmamış yap
    toggle(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.tamamlandi = !todo.tamamlandi;
            this.saveToStorage();
            this.render();
            console.log('Todo güncellendi:', todo);
        }
    }
    
    // LocalStorage'a kaydet
    saveToStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
    
    // LocalStorage'dan yükle
    loadFromStorage() {
        const kayitli = localStorage.getItem('todos');
        if (kayitli) {
            this.todos = JSON.parse(kayitli);
        }
    }
    
    // Listeyi ekrana yazdır
    render() {
        console.log('\n=== TODO LİSTESİ ===');
        if (this.todos.length === 0) {
            console.log('Henüz todo yok.');
        } else {
            this.todos.forEach(todo => {
                const durum = todo.tamamlandi ? '✅' : '⏳';
                console.log(`${durum} ${todo.metin} (${todo.tarih})`);
            });
        }
        console.log('===================\n');
    }
}

// Uygulamayı başlat
const todoApp = new TodoList();

// Örnek kullanım
todoApp.ekle('JavaScript öğren');
todoApp.ekle('Proje yap');
todoApp.ekle('Kitap oku');

// İlk todo'yu tamamla
const ilkTodo = todoApp.todos[0];
if (ilkTodo) {
    todoApp.toggle(ilkTodo.id);
}

// İkinci todo'yu sil
const ikinciTodo = todoApp.todos[1];
if (ikinciTodo) {
    todoApp.sil(ikinciTodo.id);
}


