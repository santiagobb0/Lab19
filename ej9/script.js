document.getElementById('btn').addEventListener('click', buscar);
async function buscar() {
  const q = document.getElementById('inputId').value.trim().toLowerCase();
  if (!q) return alert('Escribe un nombre o ID');
  const card = document.getElementById('result');
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${q}`);
    if (!res.ok) throw new Error('No encontrado');
    const data = await res.json();
    const habilidades = data.abilities.map(a => a.ability.name).join(', ');
    card.innerHTML = `
      <img src="${data.sprites.front_default}" alt="${data.name}">
      <h2>${data.name} (ID: ${data.id})</h2>
      <p><strong>Peso:</strong> ${data.weight}</p>
      <p><strong>Altura:</strong> ${data.height}</p>
      <p><strong>Habilidades:</strong> ${habilidades}</p>
    `;
  } catch (err) {
    card.innerHTML = '<p>Error: Pokémon no encontrado</p>';
  }
}