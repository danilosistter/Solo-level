let xp = 0;
let habitantes = 0;
let inventario = JSON.parse(localStorage.getItem('inventario')) || [];
let timers = JSON.parse(localStorage.getItem('timers')) || [];

function salvar() {
  localStorage.setItem('xp', xp);
  localStorage.setItem('habitantes', habitantes);
  localStorage.setItem('inventario', JSON.stringify(inventario));
  localStorage.setItem('timers', JSON.stringify(timers));
}

function carregar() {
  xp = parseInt(localStorage.getItem('xp')) || 0;
  habitantes = parseInt(localStorage.getItem('habitantes')) || 0;
  document.getElementById('xp').innerText = xp;
  document.getElementById('habitantes').innerText = habitantes;
  renderInventario();
}

function gerarMissao() {
  const missoes = [
    {nome: 'Missão Comum', xp: 5, premio: 'Lanche'},
    {nome: 'Missão Rara', xp: 15, premio: 'Bebida'},
    {nome: 'Missão Épica', xp: 30, premio: '1h de Jogo'},
    {nome: 'Missão Lendária', xp: 50, premio: '2h de Jogo'},
  ];
  const m = missoes[Math.floor(Math.random() * missoes.length)];
  xp += m.xp;
  inventario.push({item: m.premio, ativo: false, tempo: m.premio.includes('h') ? parseInt(m.premio) : 0});
  salvar();
  carregar();
}

function renderInventario() {
  const inv = document.getElementById('inventario');
  inv.innerHTML = '';
  inventario.forEach((it, idx) => {
    let div = document.createElement('div');
    div.innerHTML = `${it.item} ${it.ativo ? '(Ativo)' : ''} 
      <button onclick="ativarItem(${idx})">Ativar</button>`;
    inv.appendChild(div);
  });
}

function ativarItem(i) {
  let it = inventario[i];
  if (it.tempo && !it.ativo) {
    it.ativo = true;
    const end = Date.now() + it.tempo * 60 * 60 * 1000;
    timers.push({item: it.item, fim: end});
    salvar();
  }
}

function baixarBackup() {
  const data = {
    xp, habitantes, inventario, timers
  };
  const blob = new Blob([JSON.stringify(data)], {type: 'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'backup.json';
  a.click();
}

function restaurarBackup(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    const data = JSON.parse(event.target.result);
    xp = data.xp;
    habitantes = data.habitantes;
    inventario = data.inventario;
    timers = data.timers;
    salvar();
    carregar();
  };
  reader.readAsText(file);
}

window.onload = carregar;
