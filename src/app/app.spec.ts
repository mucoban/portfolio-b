import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the current portfolio sections', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('Mücahit');
    expect(element.querySelector('#about')).toBeTruthy();
    expect(element.querySelector('#skills')).toBeTruthy();
    expect(element.querySelector('#work')).toBeNull();
    expect(element.querySelector('#contact')).toBeTruthy();
    expect(element.querySelector('.scroll-note')).toBeNull();
    expect(element.querySelector('.contact-content')).toBeNull();
    expect(element.querySelector('#contact .section-label')).toBeNull();
    expect(element.querySelector('.footer-mark')).toBeNull();
  });
});
