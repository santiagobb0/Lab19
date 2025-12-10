const container = document.getElementById('container');

async function cargar1a10(){
  const lista = [];
  for (let id = 1; id <= 10; id++){
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();
    lista.push({id: data.id, name: data.name, img: data.sprites.front_default});
  }
  // mostrar
  container.innerHTML = lista.map(p => `
    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>#${p.id}</p>
    </div>
  `).join('');
}

cargar1a10();