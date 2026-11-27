import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { Experiences } from './experiences/experiences';

@Component({
  selector: 'app-root',
  imports: [Hero, Experiences],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly currentYear = new Date().getFullYear();

  protected readonly skills = [
    { name: 'Angular', note: 'Bileşen tabanlı arayüzler', icon: 'A', tone: 'skill-red' },
    { name: 'TypeScript', note: 'Daha güvenli JavaScript', icon: 'TS', tone: 'skill-blue' },
    { name: 'HTML & CSS', note: 'Erişilebilir, esnek yapılar', icon: '<>', tone: 'skill-orange' },
    { name: 'Responsive UI', note: 'Her ekranda tutarlı deneyim', icon: '▣', tone: 'skill-green' },
  ];

}
