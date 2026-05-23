import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <app-button
      label="Guardar"
      variant="secondary"
      size="small"
      [disabled]="disabled()"
      [loading]="loading()"
      (buttonClick)="clicks = clicks + 1"
    />
  `,
})
class TestHost {
  disabled = signal(false);
  loading = signal(false);
  clicks = 0;
}

describe('Button', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it('renders the configured label, variant, and size', () => {
    const button = getButton();

    expect(button.textContent?.trim()).toBe('Guardar');
    expect(button.classList.contains('button--secondary')).toBe(true);
    expect(button.classList.contains('button--small')).toBe(true);
    expect(button.type).toBe('button');
  });

  it('emits buttonClick when enabled', () => {
    getButton().click();

    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('does not emit while disabled', () => {
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    getButton().click();

    expect(fixture.componentInstance.clicks).toBe(0);
  });

  it('marks the button busy and disabled while loading', () => {
    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();

    const button = getButton();

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
  });

  function getButton(): HTMLButtonElement {
    return fixture.debugElement.query(By.css('button')).nativeElement as HTMLButtonElement;
  }
});
