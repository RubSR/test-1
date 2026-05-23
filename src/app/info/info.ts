import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../card/card';

@Component({
  selector: 'app-info',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Card, RouterLink],
  templateUrl: './info.html',
  styleUrl: './info.scss',
})
export class Info {}
