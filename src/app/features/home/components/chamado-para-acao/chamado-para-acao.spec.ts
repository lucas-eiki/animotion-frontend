import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChamadoParaAcao } from './chamado-para-acao';

describe('ChamadoParaAcao', () => {
  let component: ChamadoParaAcao;
  let fixture: ComponentFixture<ChamadoParaAcao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChamadoParaAcao],
    }).compileComponents();

    fixture = TestBed.createComponent(ChamadoParaAcao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
