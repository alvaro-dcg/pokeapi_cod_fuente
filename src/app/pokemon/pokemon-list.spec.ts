import { TestBed } from '@angular/core/testing';

import { PokemonList } from './pokemon-list';

describe('PokemonList', () => {
  let service: PokemonList;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokemonList);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
