import { getFullPokemons } from "./services/pokemon.service";
import type { Pokemon } from "./interfaces/pokemon.interface";

const app = document.querySelector<HTMLDivElement>("#app")!;

let pokemonState: Pokemon[] = [];

const renderPokemons = () => {
  app.innerHTML = "";

  pokemonState.forEach((pokemon) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${pokemon.name.toUpperCase()}</h3>
      <img src="${pokemon.image}" />
      <p class="description ${pokemon.discovered ? "" : "hidden"}">
        ${pokemon.description}
      </p>
      <button 
        class="${pokemon.discovered ? "discovered-btn" : "discover-btn"}"
        data-id="${pokemon.id}"
      >
        ${pokemon.discovered ? "Descubierto" : "Descubrir"}
      </button>
    `;

    const button = card.querySelector("button")!;

    button.addEventListener("click", () => {
      toggleDiscover(pokemon.id);
    });

    app.appendChild(card);
  });
};

const toggleDiscover = (id: number) => {
  pokemonState = pokemonState.map((pokemon) =>
    pokemon.id === id
      ? { ...pokemon, discovered: !pokemon.discovered }
      : pokemon
  );

  renderPokemons();
};

const loadPokemons = async () => {
  pokemonState = await getFullPokemons();
  renderPokemons();
};

loadPokemons();