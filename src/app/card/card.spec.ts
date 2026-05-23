import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Card } from './card';

@Component({
  imports: [Card],
  template: `
    <app-card [variant]="variant()" [padding]="padding()" [elevated]="elevated()">
      <h2 card-header>Resumen</h2>
      <p>Contenido reutilizable</p>
      <button card-footer type="button">Abrir</button>
    </app-card>
  `,
})
class TestHost {
  variant = signal<'default' | 'outlined' | 'muted'>('default');
  padding = signal<'none' | 'small' | 'medium' | 'large'>('medium');
  elevated = signal(false);
}

describe('Card', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it('projects header, body, and footer content', () => {
    const header = fixture.debugElement.query(By.css('.card__header'));
    const body = fixture.debugElement.query(By.css('.card__body'));
    const footer = fixture.debugElement.query(By.css('.card__footer'));

    expect(header).not.toBeNull();
    expect(body).not.toBeNull();
    expect(footer).not.toBeNull();
    expect(header.nativeElement.textContent.trim()).toBe('Resumen');
    expect(body.nativeElement.textContent.trim()).toBe('Contenido reutilizable');
    expect(footer.nativeElement.textContent.trim()).toBe('Abrir');
  });

  it('applies the default variant and padding classes', () => {
    const card = getCard();

    expect(card.classList.contains('card--default')).toBe(true);
    expect(card.classList.contains('card--padding-medium')).toBe(true);
  });

  it.each([
    ['outlined', 'card--outlined'],
    ['muted', 'card--muted'],
  ] as const)('applies variant class for "%s"', (variant, expectedClass) => {
    fixture.componentInstance.variant.set(variant);
    fixture.detectChanges();

    expect(getCard().classList.contains(expectedClass)).toBe(true);
  });

  it.each([
    ['none', 'card--padding-none'],
    ['small', 'card--padding-small'],
    ['large', 'card--padding-large'],
  ] as const)('applies padding class for "%s"', (padding, expectedClass) => {
    fixture.componentInstance.padding.set(padding);
    fixture.detectChanges();

    expect(getCard().classList.contains(expectedClass)).toBe(true);
  });

  it('updates variant class reactively when signal changes', () => {
    fixture.componentInstance.variant.set('outlined');
    fixture.detectChanges();

    expect(getCard().classList.contains('card--outlined')).toBe(true);

    fixture.componentInstance.variant.set('muted');
    fixture.detectChanges();

    expect(getCard().classList.contains('card--muted')).toBe(true);
    expect(getCard().classList.contains('card--outlined')).toBe(false);
  });

  it('adds elevated host class when elevated is true', () => {
    fixture.componentInstance.elevated.set(true);
    fixture.detectChanges();

    const host = fixture.debugElement.query(By.directive(Card)).nativeElement as HTMLElement;
    expect(host.classList.contains('app-card--elevated')).toBe(true);
  });

  it('removes elevated host class when elevated is false', () => {
    fixture.componentInstance.elevated.set(true);
    fixture.detectChanges();

    fixture.componentInstance.elevated.set(false);
    fixture.detectChanges();

    const host = fixture.debugElement.query(By.directive(Card)).nativeElement as HTMLElement;
    expect(host.classList.contains('app-card--elevated')).toBe(false);
  });

  function getCard(): HTMLElement {
    return fixture.debugElement.query(By.css('.card')).nativeElement as HTMLElement;
  }
});
