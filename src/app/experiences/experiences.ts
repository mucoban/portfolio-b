import { Component, input } from '@angular/core';
import { WORK_EXPERIENCES } from './experiences.data';

export interface WorkExperience {
  id: string;
  company: string;
  location: string;
  title: string;
  period: string;
  description: string;
}

@Component({
  selector: 'app-experiences',
  templateUrl: './experiences.html',
  styleUrl: './experiences.scss',
  host: { style: 'display: block' },
})
export class Experiences {
  readonly experiences = input<readonly WorkExperience[]>(WORK_EXPERIENCES);
}
