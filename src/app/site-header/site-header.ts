import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  host: { style: 'display: block' },
})
export class SiteHeader {
  protected readonly translate = inject(TranslateService);

  protected setLanguage(event: Event): void {
    const { value } = event.target as HTMLSelectElement;
    if (value === 'en' || value === 'tr') {
      this.translate.use(value);
    }
  }
}
