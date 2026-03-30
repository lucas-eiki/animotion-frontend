import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Definicao } from './definicao';

describe('Definicao', () => {
  let component: Definicao;
  let fixture: ComponentFixture<Definicao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Definicao],
    }).compileComponents();

    fixture = TestBed.createComponent(Definicao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
