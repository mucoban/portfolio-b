import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { Experiences } from './experiences/experiences';
import { Skills } from './skills/skills';

@Component({
  selector: 'app-root',
  imports: [Hero, Experiences, Skills],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly currentYear = new Date().getFullYear();
}
