import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonData } from './pokemon-data';

describe('PokemonData', () => {
  let component: PokemonData;
  let fixture: ComponentFixture<PokemonData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PokemonData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
