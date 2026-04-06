import { Component } from '@angular/core';

@Component({
  selector: 'app-licoes',
  imports: [],
  templateUrl: './licoes.html',
  styleUrl: './licoes.css',
})
export class Licoes {

  citacoes = [
    {
      citacao: "Aprender uma lição sem dor não tem significado. Isso porque as pessoas não conseguem obter nada sem sacrificar alguma coisa. Mas, quando elas superam as dificulades e conseguem o que querem, as pessoas conquistam um coração forte que não perde para nada.",
      credito: "- Edward Elric, Fullmetal Alchemist Brotherhood",
      imagem: "/assets/images/edward-fmab.jpg",
      alt: "Edward Elric",
      invertido: false
    },
    {
      citacao: "O passado pode doer, mas do jeito que eu vejo, você pode fugir dele ou aprender com ele",
      credito: "- Rafiki, O Rei Leão",
      imagem: "/assets/images/rafiki.jpg",
      alt: "Rafiki",
      invertido: true
    },
    {
      citacao: "O ontem é história, o amanhã é um mistério, mas o hoje é uma dádiva. É por isso que se chama presente",
      credito: "- Oogway, Kung Fu Panda",
      imagem: "/assets/images/oogway.jpeg",
      alt: "Oogway",
      invertido: false
    },
    {
      citacao: "Ohana quer dizer família. Família quer dizer nunca mais abandonar ou esquecer",
      credito: "- Stitch, Stitch",
      imagem: "/assets/images/stitch.png",
      alt: "Stitch",
      invertido: true
    },
    {
      citacao: "O problema não é crescer, é esquercer",
      credito: "- Aviador, O Pequeno Príncipe",
      imagem: "/assets/images/aviador-pequeno-principe.png",
      alt: "Aviador do Pequeno Príncipe",
      invertido: false
    },
    {
      citacao: "Quando a vida decepciona, qual é a solução? Continue a nadar! [...] Para achar a solução!",
      credito: "- Dori, Procurando Nemo",
      imagem: "/assets/images/dori.png",
      alt: "Dori",
      invertido: true
    }
  ];



}
