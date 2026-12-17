import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('zeigt Kopfzeile und Fußzeile', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const seite = fixture.nativeElement as HTMLElement;
    expect(seite.querySelector('header')?.textContent).toContain('Klassenraum der Zukunft');
    expect(seite.querySelector('footer')?.textContent).toContain('Impressum');
  });
});
