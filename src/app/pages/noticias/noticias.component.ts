import { Component } from '@angular/core';

@Component({
  selector: 'app-noticias',
  standalone: false,
  templateUrl: './noticias.component.html',
  styleUrl: './noticias.component.css'
})
export class NoticiasComponent {
  noticias = [
    'Nuevo torneo regional de eSports abre inscripciones esta semana.',
    'Estudio independiente presenta un RPG con estilo pixel art.',
    'Actualizacion gratuita agrega mapas y modos cooperativos.'
  ];
}
