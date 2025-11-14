// Este es un servicio que sirve para llamar a APIs, manejar datos y compartir logica entre componentes
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, of } from 'rxjs';
import { DisplayPokemon, PokemonDetail } from '../models/display-pokemon';

@Injectable({
  providedIn: 'root', // esto hace que este servicio sea global y no haya que registrarlo en providers de ningun modulo
})

export class PokemonList {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';
  readonly MAX_POKEMON = 1025; //numero maximo de pokemon existentes (actualmente)

  //Declara un servicio httpClient para hacer peticiones http
  constructor(private http: HttpClient) {}

  // Funcion que devuelve lista de pokemon que usara la pokedex
  getPokemonList(page: number = 1, limit: number = 30) {
    const offset = (page - 1) * limit; // indica cuantos pokemon se puede saltar

    // Si el offset supera el máximo permitido lo frenamos
    if (offset >= this.MAX_POKEMON) {
      return of([]);   // Devuelve observable con array vacio
    }

    // Calculamos cuántos realmente vamos a pedir
    const remaining = this.MAX_POKEMON - offset;
    //Si hay que pedir 30 y quedan 25, pedimos 25
    const finalLimit = Math.min(limit, remaining);

    return this.http.get<any>(`${this.apiUrl}?offset=${offset}&limit=${finalLimit}`).pipe(
      map((res: any): DisplayPokemon[] =>
        res.results.map((p: any, index: number) => {
          const id = index + 1 + offset;
          return {
            id,
            name: p.name,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          };
        })
      )
    );
  }

  // Funcion que devuelve los datos de un solo pokemon
  getPokemon(idOrName: number | string) {
    return this.http.get<any>(`${this.apiUrl}/${idOrName}`).pipe(
      map((res: any): PokemonDetail => ({
        id: res.id,
        name: res.name,
        sprite: res.sprites.front_default,
        shiny: res.sprites.front_shiny,
        types: res.types.map((t: any) => t.type.name),
        stats: res.stats,
        abilities: res.abilities.map((a: any) => ({
          name: a.ability.name,
          is_hidden: a.is_hidden
        }))
      }))
    );
  }

}
