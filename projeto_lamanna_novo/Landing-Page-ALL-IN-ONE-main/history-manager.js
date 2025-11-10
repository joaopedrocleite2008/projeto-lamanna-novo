// Sistema de histórico compartilhado
window.ImageHistory = {
    images: [],
    
    add: function(url, prompt) {
        const item = {
            url: url,
            prompt: prompt,
            timestamp: Date.now(),
            id: Math.random().toString(36).substr(2, 9)
        };
        
        this.images.push(item);
        
        // Salvar no localStorage
        try {
            localStorage.setItem('imageHistory', JSON.stringify(this.images));
            console.log('✅ SALVO:', item);
        } catch(e) {
            console.error('❌ ERRO AO SALVAR:', e);
        }
        
        // Notificar outras páginas
        window.dispatchEvent(new CustomEvent('historyUpdated', { detail: item }));
        
        return item;
    },
    
    load: function() {
        try {
            const saved = localStorage.getItem('imageHistory');
            if (saved) {
                this.images = JSON.parse(saved);
            }
        } catch(e) {
            console.error('Erro ao carregar histórico:', e);
            this.images = [];
        }
        return this.images;
    },
    
    clear: function() {
        this.images = [];
        localStorage.removeItem('imageHistory');
        window.dispatchEvent(new CustomEvent('historyCleared'));
    },
    
    getAll: function() {
        return this.images.slice().reverse(); // Mais recentes primeiro
    }
};

// Carregar histórico ao inicializar
window.ImageHistory.load();