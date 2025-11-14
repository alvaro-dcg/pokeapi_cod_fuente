import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DisplayPokemon } from '../../models/display-pokemon';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})

export class PokemonCard {
  @Input() pokemon!: DisplayPokemon
  @Output() selectedPokemon = new EventEmitter<number>();

  selectPokemon(id: number) {
    this.selectedPokemon.emit(id);
  }
}
