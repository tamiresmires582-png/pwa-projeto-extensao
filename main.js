const { createApp } = Vue;

createApp({
  data() {
    let salvos = [];
    try { salvos = JSON.parse(localStorage.getItem('inscritos')) || []; } catch (e) {}
    return {
      menu: false,
      nome: '',
      inscritos: salvos,
      eventos: [
        { nome: 'Feira de Ciências', data: '12/12/2026' },
        { nome: 'Oficina de Robótica', data: '15/12/2026' },
        { nome: 'Sarau Solidário', data: '18/12/2026' },
        { nome: 'Mutirão de Leitura', data: '20/12/2026' }
      ]
    };
  },
  methods: {
    inscrever() {
      if (!this.nome) return;
      this.inscritos.push(this.nome);
      this.nome = '';
      this.salvar();
    },
    remover(i) { this.inscritos.splice(i, 1); this.salvar(); },
    salvar() { try { localStorage.setItem('inscritos', JSON.stringify(this.inscritos)); } catch (e) {} }
  }
}).mount('#app');

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
