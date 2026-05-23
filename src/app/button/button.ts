import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';
type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'app-button',
  },
  template: `
    <button
      [attr.type]="type()"
      [class]="buttonClasses()"
      [disabled]="isDisabled()"
      [attr.aria-busy]="loading()"
      (click)="handleClick($event)"
    >
      @if (loading()) {
        <span class="spinner" aria-hidden="true"></span>
      }
      <span>{{ label() }}</span>
    </button>
  `,
  styles: `
    :host {
      display: inline-block;
    }

    .button {
      align-items: center;
      border: 1px solid transparent;
      border-radius: 0.5rem;
      cursor: pointer;
      display: inline-flex;
      font: inherit;
      font-weight: 600;
      gap: 0.5rem;
      justify-content: center;
      line-height: 1.2;
      min-height: 2.5rem;
      min-width: 2.75rem;
      transition:
        background-color 160ms ease,
        border-color 160ms ease,
        color 160ms ease,
        box-shadow 160ms ease;
    }

    .button:focus-visible {
      outline: 3px solid #93c5fd;
      outline-offset: 2px;
    }

    .button:disabled {
      cursor: not-allowed;
      opacity: 0.62;
    }

    .button--primary {
      background: #1d4ed8;
      color: #ffffff;
    }

    .button--primary:not(:disabled):hover {
      background: #1e40af;
    }

    .button--secondary {
      background: #ffffff;
      border-color: #94a3b8;
      color: #0f172a;
    }

    .button--secondary:not(:disabled):hover {
      background: #f1f5f9;
    }

    .button--danger {
      background: #b91c1c;
      color: #ffffff;
    }

    .button--danger:not(:disabled):hover {
      background: #991b1b;
    }

    .button--small {
      font-size: 0.875rem;
      min-height: 2rem;
      padding: 0.375rem 0.75rem;
    }

    .button--medium {
      font-size: 1rem;
      padding: 0.625rem 1rem;
    }

    .button--large {
      font-size: 1.125rem;
      min-height: 3rem;
      padding: 0.75rem 1.25rem;
    }

    .spinner {
      animation: spin 800ms linear infinite;
      border: 2px solid currentColor;
      border-radius: 999px;
      border-right-color: transparent;
      height: 1em;
      width: 1em;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class Button {
  label = input.required<string>();
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('medium');
  type = input<ButtonType>('button');
  disabled = input(false, { transform: booleanAttribute });
  loading = input(false, { transform: booleanAttribute });

  buttonClick = output<MouseEvent>();

  protected readonly isDisabled = computed(() => this.disabled() || this.loading());
  protected readonly buttonClasses = computed(
    () => `button button--${this.variant()} button--${this.size()}`,
  );

  protected handleClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.buttonClick.emit(event);
  }
}
