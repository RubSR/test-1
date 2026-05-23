import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  forwardRef,
  inject,
  Injector,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NgControl, NG_VALUE_ACCESSOR } from '@angular/forms';

type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';

let nextInputId = 0;

@Component({
  selector: 'app-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true,
    },
  ],
  host: {
    'class': 'app-input',
    '[class.app-input--disabled]': 'isDisabled()',
    '[class.app-input--invalid]': 'isInvalid()',
    '[class.app-input--focused]': 'focused()',
  },
  template: `
    <label class="input__label" [for]="controlId()">
      {{ label() }}
      @if (required()) {
        <span class="input__required" aria-hidden="true">*</span>
      }
    </label>

    <div class="input__wrapper">
      @if (prefixIcon()) {
        <span class="input__icon input__icon--prefix" aria-hidden="true">{{ prefixIcon() }}</span>
      }

      <input
        class="input__control"
        [id]="controlId()"
        [type]="type()"
        [placeholder]="placeholder()"
        [disabled]="isDisabled()"
        [required]="required()"
        [attr.aria-describedby]="ariaDescribedby()"
        [attr.aria-invalid]="isInvalid() || null"
        [attr.autocomplete]="autocomplete() || null"
        [value]="value()"
        (input)="onInput($event)"
        (blur)="onBlur()"
        (focus)="focused.set(true)"
      />

      @if (suffixIcon()) {
        <span class="input__icon input__icon--suffix" aria-hidden="true">{{ suffixIcon() }}</span>
      }
    </div>

    @if (hint() && !isInvalid()) {
      <span class="input__hint" [id]="hintId()">{{ hint() }}</span>
    }

    @if (isInvalid() && errorMessage()) {
      <span class="input__error" role="alert" [id]="errorId()">{{ errorMessage() }}</span>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.375rem;
    }

    .input__label {
      color: #0f172a;
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.4;
    }

    :host(.app-input--disabled) .input__label {
      color: #94a3b8;
    }

    .input__required {
      color: #dc2626;
      margin-left: 0.25rem;
    }

    .input__wrapper {
      align-items: center;
      display: flex;
      gap: 0.5rem;
      position: relative;
    }

    .input__control {
      appearance: none;
      background: #ffffff;
      border: 1.5px solid #cbd5e1;
      border-radius: 0.375rem;
      box-sizing: border-box;
      color: #0f172a;
      font-size: 0.9375rem;
      line-height: 1.4;
      outline: none;
      padding: 0.5rem 0.75rem;
      transition:
        border-color 160ms ease,
        box-shadow 160ms ease;
      width: 100%;
    }

    .input__control::placeholder {
      color: #94a3b8;
    }

    .input__control:focus {
      border-color: #1d4ed8;
      box-shadow: 0 0 0 3px rgb(29 78 216 / 15%);
    }

    :host(.app-input--invalid) .input__control {
      border-color: #dc2626;
    }

    :host(.app-input--invalid) .input__control:focus {
      box-shadow: 0 0 0 3px rgb(220 38 38 / 15%);
    }

    :host(.app-input--disabled) .input__control {
      background: #f1f5f9;
      color: #94a3b8;
      cursor: not-allowed;
    }

    .input__icon {
      color: #64748b;
      flex-shrink: 0;
      font-size: 1rem;
      line-height: 1;
    }

    .input__hint {
      color: #475569;
      font-size: 0.8125rem;
      line-height: 1.4;
    }

    .input__error {
      color: #dc2626;
      font-size: 0.8125rem;
      font-weight: 500;
      line-height: 1.4;
    }
  `,
})
export class Input implements ControlValueAccessor {
  private readonly inputId = `app-input-${nextInputId++}`;
  private readonly injector = inject(Injector);

  readonly value = model('');
  readonly type = input<InputType>('text');
  readonly label = input.required<string>();
  readonly placeholder = input('');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly id = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly prefixIcon = input('');
  readonly suffixIcon = input('');
  readonly autocomplete = input('');

  protected readonly focused = signal(false);
  protected readonly cvaDirty = signal(false);

  protected readonly controlId = computed(() => this.id() ?? this.inputId);
  protected readonly hintId = computed(() => `${this.controlId()}-hint`);
  protected readonly errorId = computed(() => `${this.controlId()}-error`);

  protected readonly isDisabled = computed(() => this.disabled() || this._cvaDisabled());
  protected readonly isInvalid = computed(() => {
    const ngControl = this._ngControl();
    if (ngControl) {
      return !!(ngControl.invalid && (ngControl.dirty || ngControl.touched));
    }
    return false;
  });

  protected readonly ariaDescribedby = computed(() => {
    const ids: string[] = [];
    if (this.hint() && !this.isInvalid()) ids.push(this.hintId());
    if (this.isInvalid() && this.errorMessage()) ids.push(this.errorId());
    return ids.length ? ids.join(' ') : null;
  });

  private readonly _cvaDisabled = signal(false);
  private readonly _ngControl = signal<NgControl | null>(null);
  private _onChange: (value: string) => void = () => {};
  private _onTouched: () => void = () => {};

  constructor() {
    effect(() => {
      try {
        const ngControl = this.injector.get(NgControl, null);
        if (ngControl) {
          ngControl.valueAccessor = this;
          this._ngControl.set(ngControl);
        }
      } catch {
        // no NgControl in scope
      }
    });

    effect(() => {
      this._onChange(this.value());
    });
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this._onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this._onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._cvaDisabled.set(isDisabled);
  }

  protected onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value.set(input.value);
  }

  protected onBlur(): void {
    this.focused.set(false);
    this._onTouched();
  }
}
