import { DOCUMENT } from '@angular/common';
import { effect, inject, provideAppInitializer } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  provideTranslateLoader,
  provideTranslateService,
  TranslateService,
} from '@ngx-translate/core';
import { of } from 'rxjs';
import { en } from './en';
import { tr } from './tr';

export const portfolioTranslationProviders = [
  ...provideTranslateService({
    lang: 'en',
    fallbackLang: 'en',
    langs: ['en', 'tr'],
    loader: provideTranslateLoader(() => ({
      getTranslation: (language: string) => of(language === 'tr' ? tr : en),
    })),
  }),
  provideAppInitializer(() => {
    const translate = inject(TranslateService);
    const document = inject(DOCUMENT);
    const title = inject(Title);
    const meta = inject(Meta);

    effect(() => {
      const language = translate.currentLang();
      if (language === 'en' || language === 'tr') {
        const { ui } = language === 'tr' ? tr : en;
        document.documentElement.lang = language;
        title.setTitle(ui.title);
        meta.updateTag({ name: 'description', content: ui.meta });
      }
    });
  }),
];
