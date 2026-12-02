import { Component, computed, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  host: { style: 'display: block' },
})
export class SiteHeader {
  private readonly translate = inject(TranslateService);
  protected readonly isTurkish = computed(() => this.translate.currentLang() === 'tr');

  protected toggleLanguage(): void {
    this.translate.use(this.isTurkish() ? 'en' : 'tr');
  }
}
