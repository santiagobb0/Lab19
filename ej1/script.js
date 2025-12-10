//1
document.getElementById('buscar').addEventListener('click', () => {
  const id = document.getElementById('pokeId').value.trim();
  if (!id) return console.log('Ingresa un número de pokemon');
  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(res => {
      if (!res.ok) throw new Error('Pokémon no encontrado');
      return res.json();
    })
    .then(data => console.log(data.name))
    .catch(err => console.error(err));
});