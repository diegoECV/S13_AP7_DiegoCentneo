import { Component } from '@angular/core';

@Component({
  selector: 'app-juegos',
  standalone: false,
  templateUrl: './juegos.component.html',
  styleUrl: './juegos.component.css'
})
export class JuegosComponent {
  juegos = [
    {
      nombre: 'Cyber Quest',
      genero: 'Aventura futurista',
      plataforma: 'PC'
    },
    {
      nombre: 'Racing Storm',
      genero: 'Carreras',
      plataforma: 'PlayStation'
    },
    {
      nombre: 'Pixel Legends',
      genero: 'RPG',
      plataforma: 'Nintendo Switch'
    }
  ];
}
