import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RadioGroup, Radio } from './radio';

@Component({
  imports: [RadioGroup, Radio],
  template: `
    <app-radio-group name="color" [(value)]="selected" [disabled]="groupDisabled()">
      <app-radio value="red">Rojo</app-radio>
      <app-radio value="green">Verde</app-radio>
      <app-radio value="blue" [disabled]="blueDisabled()">Azul</app-radio>
    </app-radio-group>
  `,
})
class TestHost {
  selected = signal('');
  groupDisabled = signal(false);
  blueDisabled = signal(false);
}

describe('RadioGroup / Radio', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  function getRadios(): HTMLInputElement[] {
    return fixture.debugElement
      .queryAll(By.css('input[type="radio"]'))
      .map((el) => el.nativeElement as HTMLInputElement);
  }

  function getRadio(index: number): HTMLInputElement {
    return getRadios()[index];
  }

  it('renders all radio options', () => {
    const radios = getRadios();
    expect(radios.length).toBe(3);
  });

  it('sets the name on all radios', () => {
    for (const radio of getRadios()) {
      expect(radio.name).toBe('color');
    }
  });

  it('marks the selected radio as checked', () => {
    fixture.componentInstance.selected.set('red');
    fixture.detectChanges();

    expect(getRadio(0).checked).toBe(true);
    expect(getRadio(1).checked).toBe(false);
    expect(getRadio(2).checked).toBe(false);
  });

  it('updates selection when a radio is clicked', () => {
    getRadio(1).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selected()).toBe('green');
    expect(getRadio(0).checked).toBe(false);
    expect(getRadio(1).checked).toBe(true);
  });

  it('disables all radios when the group is disabled', () => {
    fixture.componentInstance.groupDisabled.set(true);
    fixture.detectChanges();

    for (const radio of getRadios()) {
      expect(radio.disabled).toBe(true);
    }
  });

  it('does not update selection when group is disabled', () => {
    fixture.componentInstance.groupDisabled.set(true);
    fixture.detectChanges();

    getRadio(1).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selected()).toBe('');
  });

  it('disables individual radio independently', () => {
    fixture.componentInstance.blueDisabled.set(true);
    fixture.detectChanges();

    expect(getRadio(0).disabled).toBe(false);
    expect(getRadio(1).disabled).toBe(false);
    expect(getRadio(2).disabled).toBe(true);
  });

  it('applies checked CSS class to selected radio', () => {
    fixture.componentInstance.selected.set('green');
    fixture.detectChanges();

    const hostElements = fixture.debugElement.queryAll(By.css('.app-radio'));
    expect(hostElements[0].classes['app-radio--checked']).toBeFalsy();
    expect(hostElements[1].classes['app-radio--checked']).toBe(true);
    expect(hostElements[2].classes['app-radio--checked']).toBeFalsy();
  });

  it('two-way binds value changes from parent', () => {
    fixture.componentInstance.selected.set('blue');
    fixture.detectChanges();

    expect(getRadio(2).checked).toBe(true);
  });
});
