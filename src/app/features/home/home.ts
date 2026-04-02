import { Component } from '@angular/core';
import { Hero } from './components/hero/hero';
import { Definicao } from './components/definicao/definicao';
import { Tipos } from './components/tipos/tipos';
import { Licoes } from './components/licoes/licoes';
import { ChamadoParaAcao } from './components/chamado-para-acao/chamado-para-acao';
import { Sobre } from './components/sobre/sobre';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    Definicao,
    Tipos,
    Licoes,
    ChamadoParaAcao,
    Sobre
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
