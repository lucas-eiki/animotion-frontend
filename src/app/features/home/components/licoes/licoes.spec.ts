import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Licoes } from './licoes';

describe('Licoes', () => {
  let component: Licoes;
  let fixture: ComponentFixture<Licoes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Licoes],
    }).compileComponents();

    fixture = TestBed.createComponent(Licoes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
