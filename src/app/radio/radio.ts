import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, InjectionToken, input, model } from '@angular/core';

export const RADIO_GROUP = new InjectionToken<RadioGroup>('RADIO_GROUP');

@Component({
  selector: 'app-radio-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: RADIO_GROUP, useExisting: RadioGroup }],
  host: {
    'role': 'radiogroup',
    'class': 'app-radio-group',
  },
  template: `<ng-content />`,
  styles: `
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    :host-context(.app-radio-group--horizontal) {
      flex-direction: row;
      flex-wrap: wrap;
    }
  `,
})
export class RadioGroup {
  readonly value = model<string>('');
  readonly name = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'app-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'app-radio',
    '[class.app-radio--checked]': 'isSelected()',
    '[class.app-radio--disabled]': 'isDisabled()',
  },
  template: `
    <label class="radio__label">
      <input
        type="radio"
        class="radio__input"
        [name]="groupName()"
        [value]="value()"
        [checked]="isSelected()"
        [disabled]="isDisabled()"
        (change)="onSelect()"
      />
      <span class="radio__control" aria-hidden="true">
        <span class="radio__fill"></span>
      </span>
      <span class="radio__text"><ng-content /></span>
    </label>
  `,
  styles: `
    :host {
      display: block;
    }

    .radio__label {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      font-size: 0.9375rem;
      gap: 0.625rem;
      line-height: 1.4;
      user-select: none;
    }

    .radio--disabled .radio__label {
      cursor: not-allowed;
    }

    .radio__input {
      height: 0;
      opacity: 0;
      position: absolute;
      width: 0;
    }

    .radio__control {
      align-items: center;
      border: 2px solid #94a3b8;
      border-radius: 50%;
      display: flex;
      flex-shrink: 0;
      height: 1.25rem;
      justify-content: center;
      transition: border-color 160ms ease;
      width: 1.25rem;
    }

    .radio--checked .radio__control {
      border-color: #1d4ed8;
    }

    .radio--disabled .radio__control {
      border-color: #cbd5e1;
    }

    .radio--checked.radio--disabled .radio__control {
      border-color: #94a3b8;
    }

    .radio__fill {
      background: #1d4ed8;
      border-radius: 50%;
      height: 0.625rem;
      transform: scale(0);
      transition: transform 160ms ease;
      width: 0.625rem;
    }

    .radio--checked .radio__fill {
      transform: scale(1);
    }

    .radio--checked.radio--disabled .radio__fill {
      background: #94a3b8;
    }

    .radio__input:focus-visible + .radio__control {
      outline: 3px solid #93c5fd;
      outline-offset: 2px;
    }

    .radio__label:hover .radio__control {
      border-color: #64748b;
    }

    .radio--checked .radio__label:hover .radio__control {
      border-color: #1e40af;
    }
  `,
})
export class Radio {
  private group = inject(RADIO_GROUP);

  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly isSelected = computed(() => this.group.value() === this.value());
  protected readonly isDisabled = computed(() => this.group.disabled() || this.disabled());
  protected readonly groupName = computed(() => this.group.name());

  protected onSelect(): void {
    if (!this.isDisabled()) {
      this.group.value.set(this.value());
    }
  }
}
