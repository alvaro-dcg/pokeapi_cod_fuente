import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'pokedex', //Cuando se va a localhost:4200/pokedex
        //load component carga el componente solo cuando se necesita (lazy loading)
        loadComponent: () => import('./pokemon/pokedex/pokedex').then((m) => m.Pokedex),
        title: 'Pokédex'
    },
    {
        path: 'pokedex/pokemon/:id', //Cuando vas a localhost:4200/25 lleva a la pagina de pikachu
        //El componente muestra los datos del pokemon
        loadComponent: () => import('./pokemon/pokemon-data/pokemon-data').then((m) => m.PokemonData),
        title: 'Pokémon Details'
    },
    {
        path: '', //Cuando vas a localhost:4200 redirige a /list?page=1 (la pagina 1 de la pokedex)
        pathMatch: 'full', //solo coincide si la url esta totalmente vacia
        redirectTo: '/pokedex?page=1',
    },
    {
        path: '**', //Redirige a /list?page=1 si escribes en la url una pagina que no exista
        redirectTo: '/pokedex?page=1',
    }
];
