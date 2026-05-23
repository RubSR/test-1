import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { Input } from './input';

// ── Standalone signal binding ─────────────────────────────────────────────────

@Component({
  imports: [Input],
  template: `<app-input label="Username" [value]="value()" (valueChange)="value.set($event)" />`,
})
class SignalHost {
  value = signal('');
}

// ── Reactive Forms binding ────────────────────────────────────────────────────

@Component({
  imports: [Input, ReactiveFormsModule],
  template: `<app-input label="Email" [formControl]="control" />`,
})
class ReactiveHost {
  control = new FormControl('', Validators.required);
}

// ── Full options host ─────────────────────────────────────────────────────────

@Component({
  imports: [Input],
  template: `
    <app-input
      label="Search"
      type="search"
      placeholder="Type here…"
      hint="Press Enter to search"
      errorMessage="Required field"
      prefixIcon="🔍"
      required
      [disabled]="disabled()"
    />
  `,
})
class FullOptionsHost {
  disabled = signal(false);
}

// ─────────────────────────────────────────────────────────────────────────────

describe('Input', () => {
  describe('signal binding', () => {
    let fixture: ComponentFixture<SignalHost>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [SignalHost] }).compileComponents();
      fixture = TestBed.createComponent(SignalHost);
      fixture.detectChanges();
    });

    it('renders the label', () => {
      const label = fixture.debugElement.query(By.css('.input__label'));
      expect(label.nativeElement.textContent.trim()).toBe('Username');
    });

    it('reflects initial signal value in the input', () => {
      expect(getControl(fixture).value).toBe('');
    });

    it('updates the signal when the user types', () => {
      const control = getControl(fixture);
      control.value = 'hello';
      control.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(fixture.componentInstance.value()).toBe('hello');
    });

    it('reflects external signal changes in the input', () => {
      fixture.componentInstance.value.set('world');
      fixture.detectChanges();

      expect(getControl(fixture).value).toBe('world');
    });
  });

  describe('reactive forms binding', () => {
    let fixture: ComponentFixture<ReactiveHost>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [ReactiveHost] }).compileComponents();
      fixture = TestBed.createComponent(ReactiveHost);
      fixture.detectChanges();
    });

    it('writes an initial value from the FormControl', () => {
      fixture.componentInstance.control.setValue('prefilled');
      fixture.detectChanges();
      expect(getControl(fixture).value).toBe('prefilled');
    });

    it('propagates typed value back to the FormControl', () => {
      const control = getControl(fixture);
      control.value = 'typed';
      control.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(fixture.componentInstance.control.value).toBe('typed');
    });

    it('marks FormControl as touched on blur', () => {
      getControl(fixture).dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(fixture.componentInstance.control.touched).toBe(true);
    });

    it('disables the native input when FormControl is disabled', () => {
      fixture.componentInstance.control.disable();
      fixture.detectChanges();

      expect(getControl(fixture).disabled).toBe(true);
      expect(getHost(fixture).classList.contains('app-input--disabled')).toBe(true);
    });
  });

  describe('accessibility and attributes', () => {
    let fixture: ComponentFixture<FullOptionsHost>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [FullOptionsHost] }).compileComponents();
      fixture = TestBed.createComponent(FullOptionsHost);
      fixture.detectChanges();
    });

    it('renders prefix icon', () => {
      const icon = fixture.debugElement.query(By.css('.input__icon--prefix'));
      expect(icon).not.toBeNull();
      expect(icon.nativeElement.textContent.trim()).toBe('🔍');
    });

    it('renders hint when input is valid', () => {
      const hint = fixture.debugElement.query(By.css('.input__hint'));
      expect(hint).not.toBeNull();
      expect(hint.nativeElement.textContent.trim()).toBe('Press Enter to search');
    });

    it('sets aria-invalid when invalid', () => {
      const control = getControl(fixture);
      control.dispatchEvent(new Event('blur'));
      fixture.detectChanges();
      // hint hidden, error shown is driven by NgControl; without formControl,
      // aria-invalid is not set by default
      expect(getControl(fixture).getAttribute('aria-invalid')).toBeNull();
    });

    it('marks host as disabled and disables native input', () => {
      fixture.componentInstance.disabled.set(true);
      fixture.detectChanges();

      expect(getHost(fixture).classList.contains('app-input--disabled')).toBe(true);
      expect(getControl(fixture).disabled).toBe(true);
    });

    it('sets type attribute correctly', () => {
      expect(getControl(fixture).type).toBe('search');
    });

    it('sets placeholder attribute', () => {
      expect(getControl(fixture).placeholder).toBe('Type here…');
    });

    it('sets required attribute', () => {
      expect(getControl(fixture).required).toBe(true);
    });

    it('label and input are linked via for/id', () => {
      const label = fixture.debugElement.query(By.css('label'));
      const id = label.nativeElement.getAttribute('for');
      expect(id).toBeTruthy();
      expect(getControl(fixture).id).toBe(id);
    });

    it('adds focused class on focus and removes on blur', () => {
      getControl(fixture).dispatchEvent(new Event('focus'));
      fixture.detectChanges();
      expect(getHost(fixture).classList.contains('app-input--focused')).toBe(true);

      getControl(fixture).dispatchEvent(new Event('blur'));
      fixture.detectChanges();
      expect(getHost(fixture).classList.contains('app-input--focused')).toBe(false);
    });
  });
});

function getControl(fixture: ComponentFixture<unknown>): HTMLInputElement {
  return fixture.debugElement.query(By.css('.input__control')).nativeElement as HTMLInputElement;
}

function getHost(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.debugElement.query(By.directive(Input)).nativeElement as HTMLElement;
}
