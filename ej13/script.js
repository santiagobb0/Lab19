document.getElementById("go").addEventListener("click", async () => {
      const q = document.getElementById("poke").value.trim().toLowerCase();
      const info = document.getElementById("info");

      if (!q) return alert("Ingresa un nombre o ID");

      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${q}`);
        if (!res.ok) throw new Error("No encontrado");

        const data = await res.json();

        const required = ["hp", "attack", "defense", "speed", "special-attack", "special-defense"];
        let rows = "";

        data.stats.forEach(stat => {
          if (required.includes(stat.stat.name)) {
            rows += `
              <tr>
                <td>${stat.stat.name}</td>
                <td>${stat.base_stat}</td>
              </tr>
            `;
          }
        });

        info.innerHTML = `
          <h3>${data.name} (ID ${data.id})</h3>
          <img src="${data.sprites.front_default}">
          <table border="1" cellpadding="6">
            <thead>
              <tr><th>Stat</th><th>Valor</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        `;
      } catch (error) {
        info.innerHTML = "<p>Pokémon no encontrado</p>";
      }
    });