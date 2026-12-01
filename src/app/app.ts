import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Hero } from './hero/hero';
import { Experiences } from './experiences/experiences';
import { Skills } from './skills/skills';
import { SiteHeader } from './site-header/site-header';

@Component({
  selector: 'app-root',
  imports: [TranslatePipe, SiteHeader, Hero, Experiences, Skills],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly currentYear = new Date().getFullYear();
}
