import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

let nextSwitchId = 0;

@Component({
  selector: 'app-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'app-switch',
    '[class.app-switch--checked]': 'checked()',
    '[class.app-switch--disabled]': 'disabled()',
  },
  template: `
    <label class="switch__label" [for]="controlId()">
      <span class="switch__content">
        <span class="switch__text">{{ label() }}</span>
        @if (description()) {
          <span class="switch__description" [id]="descriptionId()">{{ description() }}</span>
        }
      </span>
      <span class="switch__control">
        <input
          type="checkbox"
          role="switch"
          class="switch__input"
          [id]="controlId()"
          [checked]="checked()"
          [disabled]="disabled()"
          [attr.aria-describedby]="description() ? descriptionId() : null"
          (change)="onChange($event)"
        />
        <span class="switch__track" aria-hidden="true">
          <span class="switch__thumb"></span>
        </span>
      </span>
    </label>
  `,
  styles: `
    :host {
      display: inline-block;
    }

    .switch__label {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      gap: 0.75rem;
      justify-content: space-between;
      line-height: 1.4;
      min-width: 0;
      user-select: none;
    }

    :host(.app-switch--disabled) .switch__label {
      cursor: not-allowed;
      opacity: 0.62;
    }

    .switch__content {
      display: grid;
      gap: 0.125rem;
      min-width: 0;
    }

    .switch__text {
      color: #0f172a;
      font-size: 0.9375rem;
      font-weight: 600;
    }

    .switch__description {
      color: #475569;
      font-size: 0.8125rem;
    }

    .switch__control {
      display: inline-grid;
      flex: 0 0 auto;
      place-items: center;
      position: relative;
    }

    .switch__input {
      height: 100%;
      margin: 0;
      opacity: 0;
      position: absolute;
      width: 100%;
      z-index: 1;
    }

    .switch__track {
      align-items: center;
      background: #64748b;
      border: 2px solid transparent;
      border-radius: 999px;
      box-sizing: border-box;
      display: flex;
      height: 1.5rem;
      padding: 0.125rem;
      transition:
        background-color 160ms ease,
        border-color 160ms ease,
        box-shadow 160ms ease;
      width: 2.75rem;
    }

    .switch__thumb {
      background: #ffffff;
      border-radius: 50%;
      box-shadow: 0 1px 2px rgb(15 23 42 / 22%);
      height: 1rem;
      transform: translateX(0);
      transition: transform 160ms ease;
      width: 1rem;
    }

    :host(.app-switch--checked) .switch__track {
      background: #1d4ed8;
    }

    :host(.app-switch--checked) .switch__thumb {
      transform: translateX(1.25rem);
    }

    .switch__input:focus-visible + .switch__track {
      outline: 3px solid #93c5fd;
      outline-offset: 2px;
    }

    :host(:not(.app-switch--disabled)) .switch__label:hover .switch__track {
      background: #475569;
    }

    :host(.app-switch--checked:not(.app-switch--disabled)) .switch__label:hover .switch__track {
      background: #1e40af;
    }
  `,
})
export class Switch {
  private readonly switchId = `app-switch-${nextSwitchId++}`;

  readonly checked = model(false);
  readonly label = input.required<string>();
  readonly description = input('');
  readonly id = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly controlId = computed(() => this.id() ?? this.switchId);
  protected readonly descriptionId = computed(() => `${this.controlId()}-description`);

  protected onChange(event: Event): void {
    const control = event.target as HTMLInputElement;

    if (this.disabled()) {
      control.checked = this.checked();
      return;
    }

    this.checked.set(control.checked);
  }
}
