// Interfaz para la lista de pokemon
export interface DisplayPokemon {
    id: number;
    name: string;
    sprite: string;
}

// Interfaz para los datos individuales de los pokemon
export interface PokemonDetail {
  id: number;
  name: string;
  sprite: string;
  shiny: string;
  types: string[];
  stats: any[];
  abilities: { name: string; is_hidden: boolean }[];
}