export interface PokemonListResponse {
  count: number;
  next: string;
  previous: string | null;
  results: PokemonBasic[];
}

export interface PokemonBasic {
  name: string;
  url: string;
}