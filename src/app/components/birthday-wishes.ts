import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Celebration } from '../services/celebration';

interface WishItem {
  id: number;
  number: string;
  message: string;
  note: string;
  spanClass: string;
  surfaceClass: string;
}

@Component({
  selector: 'app-birthday-wishes',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="wishes"
      class="relative bg-[#FFF9F6] py-16 sm:py-24"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-xs font-semibold tracking-[0.18em] text-[#9E4767] uppercase">
            Heartfelt Wishes
          </p>
          <h2
            class="font-display mt-3 text-3xl font-semibold tracking-tight text-[#3A2230] sm:text-5xl"
            style="text-wrap: balance"
          >
            A LITTLE LOVE FOR OUR API 💕
          </h2>
          <p class="mt-4 text-base text-[#6E4E5E]">
            Five little birthday wishes wrapped in ribbons. Tap any card to sprinkle extra hearts.
          </p>
        </div>

        <!-- Asymmetric Editorial Bento Grid -->
        <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
          @for (wish of wishes; track wish.id; let i = $index) {
            <button
              type="button"
              (click)="loveWish($event, i)"
              [class]="
                'group flex cursor-pointer flex-col justify-between rounded-3xl border border-[#ECC6D4]/80 p-7 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B] ' +
                wish.spanClass +
                ' ' +
                wish.surfaceClass
              "
            >
              <div>
                <div class="flex items-center justify-between gap-4">
                  <span class="font-display text-sm font-semibold tabular-nums text-[#9E4767]">
                    {{ wish.number }}
                  </span>
                  <span
                    class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-xs transition-transform duration-200 group-hover:scale-110"
                    [class.text-[#C83E6B]]="hearted()[i]"
                    [class.text-[#C893A8]]="!hearted()[i]"
                  >
                    <mat-icon class="!text-[18px] !leading-none !w-[18px] !h-[18px]">
                      {{ hearted()[i] ? 'favorite' : 'favorite_border' }}
                    </mat-icon>
                  </span>
                </div>

                <h3 class="font-display mt-5 text-2xl leading-snug font-semibold text-[#3A2230]">
                  "{{ wish.message }}"
                </h3>
              </div>

              <p class="mt-5 text-sm leading-relaxed text-[#6E4E5E]">
                {{ wish.note }}
              </p>
            </button>
          }
        </div>
      </div>
    </section>
  `,
})
export class BirthdayWishes {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly celebration = inject(Celebration);

  readonly hearted = signal<boolean[]>([false, false, false, false, false]);

  readonly wishes: WishItem[] = [
    {
      id: 1,
      number: '01.',
      message: 'May your smile always shine.',
      note: 'Because your laugh lights up the whole house—even on chaotic mornings.',
      spanClass: 'md:col-span-3',
      surfaceClass: 'bg-[#FCE7EF]/65',
    },
    {
      id: 2,
      number: '02.',
      message: 'May all your dreams come true.',
      note: 'Every goal, every adventure, and every quiet wish you keep in your heart.',
      spanClass: 'md:col-span-3',
      surfaceClass: 'bg-[#F1EAFC]/70',
    },
    {
      id: 3,
      number: '03.',
      message: 'May happiness follow you everywhere.',
      note: 'In big milestones and tiny Tuesday coffee moments alike.',
      spanClass: 'md:col-span-2',
      surfaceClass: 'bg-[#FDE9DF]/70',
    },
    {
      id: 4,
      number: '04.',
      message: 'Keep being the amazing person you are.',
      note: 'Kind, fiercely supportive, and somehow always right (mostly).',
      spanClass: 'md:col-span-2',
      surfaceClass: 'bg-white',
    },
    {
      id: 5,
      number: '05.',
      message: 'Wishing you endless love, laughter, and beautiful memories.',
      note: 'Here is to another year of unforgettable stories together.',
      spanClass: 'md:col-span-2',
      surfaceClass: 'bg-[#FCE7EF]/50',
    },
  ];

  loveWish(event: MouseEvent, index: number): void {
    this.hearted.update((arr) => arr.map((v, i) => (i === index ? true : v)));
    this.celebration.playChime('boop');

    if (isPlatformBrowser(this.platformId)) {
      const target = event.currentTarget as HTMLElement | null;
      const rect = target?.getBoundingClientRect();
      if (rect) {
        this.celebration.triggerConfetti(
          'gentle',
          (rect.left + rect.width / 2) / window.innerWidth,
          (rect.top + rect.height / 2) / window.innerHeight,
        );
      } else {
        this.celebration.triggerConfetti('gentle');
      }
    }
  }
}
