import { Component, signal } from '@angular/core';
// toSignal -> Convierte Observable en Signal
// toObservable -> Convierte Signal en Observable
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, combineLatest } from 'rxjs'; // Cancela peticiones anteriores y hace nueva peticion
import { Router, ActivatedRoute } from '@angular/router'
import { PokemonList } from '../pokemon-list';
import { DisplayPokemon } from '../../models/display-pokemon';
import { PokemonCard } from '../pokemon-card/pokemon-card';


@Component({
  selector: 'app-pokedex',
  standalone: true, // de esta forma no hace falta declarar el modulo
  imports: [PokemonCard],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css',
})

export class Pokedex {

  currentPage = signal(1); //Signal con valor inicial 1. Los signal permiten detectar cambios de forma eficiente
  pageSize = signal(30);

  // Instancia del servicio PokemonList que creé en pokemon-list.ts
  constructor(
    private pokemonService: PokemonList,
    private router: Router,
    private route: ActivatedRoute,
  ) {} // servicio que accede a la api

  // crea una señal que se va actualizando cada vez que cambia la pagina actual
  //Convierte la señal en un observable
  //cada vez que cambia currentPage cancela la peticion anterior, hace una nueva peticion y entrega el resultado
  pokedex = toSignal(
    combineLatest([
    toObservable(this.currentPage),
    toObservable(this.pageSize)
  ]).pipe(switchMap(([page, size]) => this.pokemonService.getPokemonList(page, size))), 
    { initialValue: [] as DisplayPokemon[] } //Mientras llega la respuesta la lista esta vacia
  );

  // para detectar cual es la ultima pagina
  get maxPage(): number {
    return Math.ceil(this.pokemonService.MAX_POKEMON / this.pageSize());
  }

  //funcion para ir a la pagina anterior
  prevPage() {
    const prev = this.currentPage() - 1; // coge el valor de signal y resta uno

    if (prev < 1) return;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: prev },
      queryParamsHandling: 'merge'
    });
  }

  //funcion para ir a la pagina siguiente
  nextPage() {
    const next = this.currentPage() + 1; // coge el valor de signal y le suma uno

    if (next > this.maxPage) return;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: next },
      queryParamsHandling: 'merge'
    });
  }

  //cuando seleccionas un pokemon te lleva a su ficha individual
  onPokemonSelected(id: number) {
    this.router.navigate(['/pokedex/pokemon', id]);
  }

  // Funcion que se activa cuando se carga la pagina
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      let page = Number(params['page'] ?? 1);

      if (page < 1) page = 1;
      if (page > this.maxPage) page = this.maxPage;

      this.currentPage.set(page);

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { page },
        queryParamsHandling: 'merge'
      });
    });
  }

  //Cuando se cambia el numero de pokemon visibles va a la pagina 1
  changePageSize(event: any) {
    const newSize = Number(event.target.value);
    this.pageSize.set(newSize);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: 1 },
      queryParamsHandling: 'merge'
    });
  }

  searchPokemon(value: string | any) {
    // Si pulsas enter en el buscador
    if (value instanceof Event) {
      value = (value.target as HTMLInputElement).value;
    }
    const id = Number(value);

    if (!isNaN(id)) { // Si es un numero valido entra en el int
      if (id > 0 && id <= this.pokemonService.MAX_POKEMON) {
        this.router.navigate(['/pokedex/pokemon', id]);
        return;
      }
      else {
        alert("Please introduce a valid number");
      }
    }
    
    //Es texto
    this.pokemonService.getPokemon(value).subscribe({ // subscribe se utiliza para recibir los datos de un observable
      next: (pokemon) => {
        this.router.navigate(['/pokedex/pokemon', pokemon.id]);
      },
      error: () => {
        alert("That Pokémon does not exist");
      }
    });
  }
}
