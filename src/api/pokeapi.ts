import axios from "axios";
import type { PokemonListResponse } from "../interfaces/interface";

const pokeApi = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

export const getPokemonList = async (): Promise<PokemonListResponse> => {
  const { data } = await pokeApi.get<PokemonListResponse>("/pokemon?limit=40");
  return data;
};