import { Component, input, signal } from '@angular/core';
import { TitleCasePipe, Location } from '@angular/common';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, filter } from 'rxjs';
import { PokemonList } from '../pokemon-list';

@Component({
  selector: 'app-pokemon-data',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './pokemon-data.html',
  styleUrl: './pokemon-data.css',
})

export class PokemonData {
  id = input<number>(); //Usamos input en vez de @Input para que sea una signal
  isShiny= signal(false);

  constructor(
    private pokemonService: PokemonList, //Instancia del servicio
    private location: Location,
  ) {}

  pokemon = toSignal(
    toObservable(this.id).pipe(
      //en pokedex no hacia falta filtrar porque se le daba un valor a signal desde el principio
      filter((id): id is number => id !== undefined), 
      switchMap(id => this.pokemonService.getPokemon(id))
    ),
    { initialValue: null }
  );

  //Si es shiny ya no lo es y si no lo era ahora lo es
  shinyChange() {
    this.isShiny.update(value => !value);
  }

  //Para sumar el total de estadisticas
  get baseTotal(): number {
    //reduce es para sumar los valores del array, acc es la suma hasta el momento, s cada valor indivisual, luego esta la suma y por ultimo el 0 que es el valor inicial. 
    // Si lo anterior devuelve null retorna 0
    return this.pokemon()?.stats?.reduce((acc: number, s: any) => acc + s.base_stat, 0) ?? 0;
  }

  //Para volver a la anterior pagina
  goBack() {
    this.location.back();
  }
}
