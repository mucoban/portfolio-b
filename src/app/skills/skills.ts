import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SKILLS } from './skills.data';

@Component({
  imports: [TranslatePipe],
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  host: { style: 'display: block' },
})
export class Skills {
  protected readonly skills = SKILLS;
}
