const cardsDiv = document.getElementById('cards');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let todos = []; 
let pagina = 0;
async function cargar12(){
  const promesas = [];
  for (let id = 1; id <= 12; id++) {
    promesas.push(fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(r => r.json()));
  }
  todos = await Promise.all(promesas);
  render();
}

function render(){
  const inicio = pagina * 3;
  const visibles = todos.slice(inicio, inicio + 3);
  cardsDiv.innerHTML = visibles.map(p => `
    <div class="poke">
      <img src="${p.sprites.front_default}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>#${p.id}</p>
    </div>
  `).join('');
  prevBtn.disabled = (pagina === 0);
  nextBtn.disabled = (inicio + 3 >= todos.length);
}

prevBtn.addEventListener('click', () => {
  if (pagina > 0) { pagina--; render(); }
});
nextBtn.addEventListener('click', () => {
  if ((pagina + 1) * 3 < todos.length) { pagina++; render(); }
});

cargar12();