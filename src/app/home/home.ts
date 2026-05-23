import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Button } from '../button/button';
import { Card } from '../card/card';
import { Input } from '../input/input';
import { Switch } from '../switch/switch';
import { Radio, RadioGroup } from '../radio/radio';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, Card, Input, Switch, Radio, RadioGroup, ReactiveFormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly notificationsEnabled = signal(false);
  protected readonly plan = signal('starter');
  protected readonly loadingDemo = signal(false);

  protected readonly emailControl = new FormControl('', [
    Validators.required,
    Validators.email,
  ]);

  protected onSubmit(): void {
    if (this.emailControl.invalid) {
      this.emailControl.markAsTouched();
      return;
    }

    this.loadingDemo.set(true);
    setTimeout(() => this.loadingDemo.set(false), 2000);
  }
}
