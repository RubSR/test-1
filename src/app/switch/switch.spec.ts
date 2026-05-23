import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Switch } from './switch';

@Component({
  imports: [Switch],
  template: `
    <app-switch
      label="Notificaciones"
      description="Recibe avisos importantes"
      id="notifications"
      [(checked)]="enabled"
      [disabled]="disabled()"
    />
  `,
})
class TestHost {
  enabled = signal(false);
  disabled = signal(false);
}

describe('Switch', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it('renders the label and description', () => {
    const host = getHost().nativeElement as HTMLElement;

    expect(host.textContent).toContain('Notificaciones');
    expect(host.textContent).toContain('Recibe avisos importantes');
  });

  it('uses switch semantics and accessible description', () => {
    const input = getInput();

    expect(input.type).toBe('checkbox');
    expect(input.getAttribute('role')).toBe('switch');
    expect(input.id).toBe('notifications');
    expect(input.getAttribute('aria-describedby')).toBe('notifications-description');
  });

  it('updates checked value when clicked', () => {
    getInput().click();
    fixture.detectChanges();

    expect(fixture.componentInstance.enabled()).toBe(true);
    expect(getInput().checked).toBe(true);
  });

  it('reflects checked changes from the parent', () => {
    fixture.componentInstance.enabled.set(true);
    fixture.detectChanges();

    expect(getInput().checked).toBe(true);
    expect(getHost().classes['app-switch--checked']).toBe(true);
  });

  it('does not update while disabled', () => {
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    getInput().click();
    fixture.detectChanges();

    expect(fixture.componentInstance.enabled()).toBe(false);
    expect(getInput().disabled).toBe(true);
    expect(getHost().classes['app-switch--disabled']).toBe(true);
  });

  function getHost() {
    return fixture.debugElement.query(By.css('app-switch'));
  }

  function getInput(): HTMLInputElement {
    return fixture.debugElement.query(By.css('input[type="checkbox"]')).nativeElement as HTMLInputElement;
  }
});
