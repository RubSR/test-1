import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { Info } from './info';

describe('Info', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Info],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Info);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
