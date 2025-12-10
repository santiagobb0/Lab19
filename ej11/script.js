document.getElementById("btnBuscar").addEventListener("click", async () => {
      const q = document.getElementById("pokeInput").value.trim().toLowerCase();
      const div = document.getElementById("resultado");

      if (!q) return alert("Ingresa un nombre o id");

      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${q}`);
        if (!res.ok) throw new Error("No encontrado");

        const data = await res.json();
        const tipos = data.types.map(t => t.type.name).join(", ");

        div.innerHTML = `
          <h3>${data.name} (${data.id})</h3>
          <img src="${data.sprites.front_default}">
          <p><strong>Tipos:</strong> ${tipos}</p>
        `;
      } catch (error) {
        div.innerHTML = "<p>Pokémon no encontrado</p>";
      }
    });