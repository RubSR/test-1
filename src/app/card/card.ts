import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type CardVariant = 'default' | 'outlined' | 'muted';
type CardPadding = 'none' | 'small' | 'medium' | 'large';

@Component({
  selector: 'app-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'app-card',
    '[class.app-card--elevated]': 'elevated()',
  },
  template: `
    <article [class]="cardClasses()">
      <header class="card__header">
        <ng-content select="[card-header]" />
      </header>
      <div class="card__body">
        <ng-content />
      </div>
      <footer class="card__footer">
        <ng-content select="[card-footer]" />
      </footer>
    </article>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }

    .card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 0.5rem;
      color: #0f172a;
      display: grid;
      min-width: 0;
      overflow: hidden;
      transition:
        border-color 160ms ease,
        box-shadow 160ms ease;
    }

    :host(.app-card--elevated) .card {
      box-shadow: 0 10px 24px rgb(15 23 42 / 10%);
    }

    .card--outlined {
      background: transparent;
      border-color: #94a3b8;
    }

    .card--muted {
      background: #f8fafc;
    }

    .card--padding-none {
      gap: 0;
    }

    .card--padding-small {
      gap: 0.75rem;
      padding: 0.75rem;
    }

    .card--padding-medium {
      gap: 1rem;
      padding: 1rem;
    }

    .card--padding-large {
      gap: 1.25rem;
      padding: 1.25rem;
    }

    .card__header,
    .card__body,
    .card__footer {
      min-width: 0;
    }

    .card__header:empty,
    .card__footer:empty {
      display: none;
    }

    .card__body {
      display: grid;
      gap: 0.75rem;
    }
  `,
})
export class Card {
  readonly variant = input<CardVariant>('default');
  readonly padding = input<CardPadding>('medium');
  readonly elevated = input(false, { transform: booleanAttribute });

  protected readonly cardClasses = computed(
    () => `card card--${this.variant()} card--padding-${this.padding()}`,
  );
}
