import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Celebration } from '../services/celebration';

interface FloatingItem {
  id: number;
  left: string;
  delay: string;
  duration: string;
  scale: number;
  color: string;
  kind: 'balloon' | 'heart';
}

const AMBIENT_ITEMS: FloatingItem[] = [
  { id: 1, left: '6%', delay: '0s', duration: '12s', scale: 0.9, color: '#F9A8D4', kind: 'balloon' },
  { id: 2, left: '16%', delay: '3.5s', duration: '14s', scale: 0.72, color: '#F472B6', kind: 'heart' },
  { id: 3, left: '28%', delay: '6s', duration: '13s', scale: 0.8, color: '#DDD6FE', kind: 'balloon' },
  { id: 4, left: '74%', delay: '2s', duration: '13.5s', scale: 0.85, color: '#FDBA74', kind: 'balloon' },
  { id: 5, left: '86%', delay: '5s', duration: '11.5s', scale: 0.75, color: '#F9A8D4', kind: 'heart' },
  { id: 6, left: '93%', delay: '1.2s', duration: '15s', scale: 0.82, color: '#FBCFE8', kind: 'balloon' },
];

const SHOWER_ITEMS: FloatingItem[] = [
  { id: 101, left: '10%', delay: '0s', duration: '6.5s', scale: 1.0, color: '#F472B6', kind: 'balloon' },
  { id: 102, left: '24%', delay: '0.4s', duration: '7s', scale: 0.9, color: '#C83E6B', kind: 'heart' },
  { id: 103, left: '38%', delay: '0.2s', duration: '6.2s', scale: 1.05, color: '#C4B5FD', kind: 'balloon' },
  { id: 104, left: '52%', delay: '0.6s', duration: '7.4s', scale: 0.95, color: '#FDBA74', kind: 'balloon' },
  { id: 105, left: '66%', delay: '0.3s', duration: '6.8s', scale: 1.0, color: '#F9A8D4', kind: 'heart' },
  { id: 106, left: '80%', delay: '0.5s', duration: '6.4s', scale: 0.95, color: '#FBCFE8', kind: 'balloon' },
  { id: 107, left: '90%', delay: '0.1s', duration: '7.1s', scale: 0.9, color: '#F472B6', kind: 'balloon' },
];

@Component({
  selector: 'app-floating-decor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      @for (item of ambientItems; track item.id) {
        <div
          class="animate-rise-up absolute bottom-0 opacity-65"
          [style.left]="item.left"
          [style.animation-delay]="item.delay"
          [style.--rise-duration]="item.duration"
        >
          @if (item.kind === 'balloon') {
            <svg
              [style.transform]="'scale(' + item.scale + ')'"
              width="44"
              height="68"
              viewBox="0 0 44 68"
              fill="none"
            >
              <ellipse cx="22" cy="22" rx="18" ry="21" [attr.fill]="item.color" fill-opacity="0.78" />
              <ellipse cx="16" cy="14" rx="4.5" ry="7" fill="#FFFFFF" fill-opacity="0.45" />
              <path d="M20 43 L24 43 L22 47 Z" [attr.fill]="item.color" />
              <path
                d="M22 47 Q26 55 20 62 Q17 65 22 68"
                stroke="#C893A8"
                stroke-width="1.4"
                fill="none"
              />
            </svg>
          } @else {
            <svg
              [style.transform]="'scale(' + item.scale + ')'"
              width="30"
              height="28"
              viewBox="0 0 30 28"
              fill="none"
            >
              <path
                d="M15 26 C15 26 2 17.5 2 8.8 C2 4.5 5.4 1.5 9.3 1.5 C11.9 1.5 14 2.9 15 4.8 C16 2.9 18.1 1.5 20.7 1.5 C24.6 1.5 28 4.5 28 8.8 C28 17.5 15 26 15 26 Z"
                [attr.fill]="item.color"
                fill-opacity="0.72"
              />
            </svg>
          }
        </div>
      }

      @if (showExtraShower()) {
        @for (item of showerItems; track item.id + '-' + showerCount()) {
          <div
            class="animate-rise-up absolute bottom-0"
            [style.left]="item.left"
            [style.animation-delay]="item.delay"
            [style.--rise-duration]="item.duration"
          >
            @if (item.kind === 'balloon') {
              <svg
                [style.transform]="'scale(' + item.scale + ')'"
                width="48"
                height="74"
                viewBox="0 0 44 68"
                fill="none"
              >
                <ellipse cx="22" cy="22" rx="18" ry="21" [attr.fill]="item.color" fill-opacity="0.92" />
                <ellipse cx="16" cy="14" rx="4.5" ry="7" fill="#FFFFFF" fill-opacity="0.55" />
                <path d="M20 43 L24 43 L22 47 Z" [attr.fill]="item.color" />
                <path
                  d="M22 47 Q26 55 20 62 Q17 65 22 68"
                  stroke="#B87690"
                  stroke-width="1.5"
                  fill="none"
                />
              </svg>
            } @else {
              <svg
                [style.transform]="'scale(' + item.scale + ')'"
                width="34"
                height="32"
                viewBox="0 0 30 28"
                fill="none"
              >
                <path
                  d="M15 26 C15 26 2 17.5 2 8.8 C2 4.5 5.4 1.5 9.3 1.5 C11.9 1.5 14 2.9 15 4.8 C16 2.9 18.1 1.5 20.7 1.5 C24.6 1.5 28 4.5 28 8.8 C28 17.5 15 26 15 26 Z"
                  [attr.fill]="item.color"
                  fill-opacity="0.88"
                />
              </svg>
            }
          </div>
        }
      }
    </div>
  `,
})
export class FloatingDecor {
  private readonly celebration = inject(Celebration);
  readonly ambientItems = AMBIENT_ITEMS;
  readonly showerItems = SHOWER_ITEMS;
  readonly showerCount = this.celebration.balloonShowerCount;
  readonly showExtraShower = computed(() => this.showerCount() > 0);
}
