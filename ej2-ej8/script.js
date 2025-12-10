//2
fetch(`https://pokeapi.co/api/v2/pokemon/pikachu`)
  .then(res => {
    if (!res.ok) throw new Error('Error al obtener Pikachu');
    return res.json();
  })
  .then(data => {
    console.log('-----Pikachu-------');
    console.log('Altura:', data.height);
    console.log('Peso:', data.weight);
  })
  .catch(err => console.error(err));

//3
  async function pikachuStats() {
  try {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');
    if (!res.ok) throw new Error('Error al obtener Pikachu');
    const data = await res.json();
    console.log('-----Pikachu-------');
    console.log('Altura:', data.height);
    console.log('Peso:', data.weight);
  } catch (err) {
    console.error(err);
  }
}
pikachuStats();

//4
fetch('https://pokeapi.co/api/v2/pokemon/charizard')
  .then(res => res.json())
  .then(data => console.log(data.sprites.front_default))
  .catch(err => console.error(err));

//5
  fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
  .then(res => res.json())
  .then(data => {
    data.results.forEach((p, i) => console.log(i+1, p.name, p.url));
  })
  .catch(err => console.error(err));

  //6
  const id = Math.floor(Math.random() * 898) + 1;
fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
  .then(res => res.json())
  .then(data => console.log(id, data.name))
  .catch(err => console.error(err));