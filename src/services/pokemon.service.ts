import { getPokemonList } from "../api/pokeapi";
import type { Pokemon } from "../interfaces/pokemon.interface";
import axios from "axios";

export const getFullPokemons = async (): Promise<Pokemon[]> => {
  const list = await getPokemonList();

  const pokemonPromises = list.results.map(async (pokemon) => {
    const pokemonDataPromise = axios.get(pokemon.url);

    const pokemonData = await pokemonDataPromise;

    const speciesPromise = axios.get(
      `https://pokeapi.co/api/v2/pokemon-species/${pokemonData.data.id}`
    );

    const speciesData = await speciesPromise;

    const newPokemon: Pokemon = {
      id: pokemonData.data.id,
      name: pokemonData.data.name,
      image: pokemonData.data.sprites.front_default,
      description:
        speciesData.data.flavor_text_entries.find(
          (entry: any) => entry.language.name === "en"
        )?.flavor_text || "No description",
      discovered: false,
    };

    return newPokemon;
  });

  const pokemons = await Promise.all(pokemonPromises);

  return pokemons;
};