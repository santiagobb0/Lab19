document.getElementById('buscar').addEventListener('click', async () => {
      const q = document.getElementById('pokeInput').value.trim().toLowerCase();
      const result = document.getElementById('result');

      if (!q) return alert("Escribe un nombre o ID");

      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${q}`);
        if (!res.ok) throw new Error("No encontrado");

        const data = await res.json();

        let lista = "";
        data.stats.forEach(s => {
          lista += `<li>${s.stat.name}: <strong>${s.base_stat}</strong></li>`;
        });

        result.innerHTML = `
          <h3>${data.name} (ID: ${data.id})</h3>
          <img src="${data.sprites.front_default}">
          <ul>${lista}</ul>
        `;
      } catch (err) {
        result.innerHTML = "<p>Error: Pokémon no encontrado</p>";
      }
    });