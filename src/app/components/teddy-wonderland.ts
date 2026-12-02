import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { animate } from 'motion';
import { Celebration } from '../services/celebration';
import { MiniTeddySvg } from './mini-teddy-svg';

interface TeddyCardData {
  id: string;
  title: string;
  role: string;
  image: string;
  alt: string;
  quotes: string[];
  surfaceClass: string;
  animationClass: string;
}

@Component({
  selector: 'app-teddy-wonderland',
  imports: [MatIconModule, MiniTeddySvg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="teddies"
      class="relative bg-[#FFF9F6] py-16 sm:py-24"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <!-- Section Header -->
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-xs font-semibold tracking-[0.18em] text-[#9E4767] uppercase">
            Teddy Bear Wonderland
          </p>
          <h2
            class="font-display mt-3 text-3xl font-semibold tracking-tight text-[#3A2230] sm:text-5xl"
            style="text-wrap: balance"
          >
            The Birthday Teddy Brigade Has Arrived
          </h2>
          <p class="mt-4 text-base text-[#6E4E5E]">
            Tap any teddy bear card to make them jump and reveal a cheeky birthday message.
          </p>
        </div>

        <!-- Ribbon Banner Carried by Two Animated Bears -->
        <div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <app-mini-teddy-svg
            pose="cheer"
            furColor="#E8BA8F"
            bowColor="#F472B6"
            [hasHat]="true"
            [size]="86"
            ariaLabel="Left teddy bear holding birthday banner"
          />
          <div
            class="animate-float-slow relative rounded-2xl border border-[#EAB8CA] bg-gradient-to-r from-[#FCE7EF] via-[#FFFDFB] to-[#F1EAFC] px-8 py-4 text-center shadow-sm"
          >
            <p class="font-display text-xl font-semibold tracking-wide text-[#C83E6B] sm:text-2xl">
              HAPPY BIRTHDAY API! 🎀
            </p>
            <p class="mt-1 text-xs font-medium text-[#6E4E5E]">
              Official Banner Carried With Maximum Fluffy Enthusiasm
            </p>
          </div>
          <app-mini-teddy-svg
            pose="cheer"
            furColor="#DFAA7E"
            bowColor="#C4B5FD"
            [hasHat]="true"
            [size]="86"
            ariaLabel="Right teddy bear holding birthday banner"
          />
        </div>

        <!-- Three Plush Bear Showcase Cards -->
        <div class="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          @for (card of teddyCards; track card.id; let i = $index) {
            <button
              type="button"
              (click)="cheerCard($event, i)"
              [class]="
                'group relative flex cursor-pointer flex-col items-center rounded-3xl border border-[#ECC6D4]/80 p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B] ' +
                card.surfaceClass
              "
            >
              <!-- Speech Bubble -->
              <div
                class="relative mb-4 w-full rounded-2xl border border-[#E7C6D4] bg-white px-4 py-3 text-center shadow-xs"
              >
                <p class="text-sm font-semibold text-[#3A2230]">
                  "{{ activeQuote(i) }}"
                </p>
                <span
                  aria-hidden="true"
                  class="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r border-b border-[#E7C6D4] bg-white"
                ></span>
              </div>

              <!-- Plush Teddy Illustration -->
              <div
                [class]="
                  'relative w-full overflow-hidden rounded-2xl border border-white/80 bg-[#FFFDFB] ' +
                  card.animationClass
                "
              >
                @if (!imageErrors()[i]) {
                  <img
                    [src]="card.image"
                    [alt]="card.alt"
                    referrerpolicy="no-referrer"
                    (error)="markImageError(i)"
                    class="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                } @else {
                  <div class="flex aspect-[4/3] items-center justify-center bg-[#FCE7EF]">
                    <app-mini-teddy-svg pose="dance" [size]="120" [hasHat]="true" />
                  </div>
                }
              </div>

              <div class="mt-5 flex w-full items-center justify-between gap-3">
                <div>
                  <h3 class="font-display text-lg font-semibold text-[#3A2230]">
                    {{ card.title }}
                  </h3>
                  <p class="text-xs font-medium text-[#6E4E5E]">
                    {{ card.role }}
                  </p>
                </div>
                <span
                  class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#C83E6B] shadow-xs transition-transform duration-200 group-hover:scale-110"
                >
                  <mat-icon class="!text-[18px] !leading-none !w-[18px] !h-[18px]">favorite</mat-icon>
                </span>
              </div>
            </button>
          }
        </div>

        <!-- Secondary Row: Animated Mini Bears Holding Treat Signs -->
        <div
          class="mt-10 grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#E7D8F6] bg-[#F1EAFC]/55 p-6 sm:grid-cols-3 sm:p-8"
        >
          <div class="flex justify-center">
            <app-mini-teddy-svg
              pose="sign"
              furColor="#ECC39B"
              bowColor="#F472B6"
              signText="Where's our birthday treat? 🍰"
              [hasHat]="true"
              [size]="104"
            />
          </div>
          <div class="text-center">
            <p class="font-display text-xl font-semibold text-[#3A2230]">
              Tiny Teddies, Big Appetites
            </p>
            <p class="mt-2 text-sm leading-relaxed text-[#6E4E5E]">
              They practiced their happy dance all week, blew up every heart balloon, and now they are marching straight to the Treat Challenge below.
            </p>
          </div>
          <div class="flex justify-center">
            <app-mini-teddy-svg
              pose="dance"
              furColor="#DBA47A"
              bowColor="#FB923C"
              signText="Api, don't forget about us! 🧸"
              [hasHat]="true"
              [size]="104"
            />
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TeddyWonderland {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly celebration = inject(Celebration);

  readonly quoteIndices = signal<number[]>([0, 0, 0]);
  readonly imageErrors = signal<boolean[]>([false, false, false]);

  readonly teddyCards: TeddyCardData[] = [
    {
      id: 'balloon-duo',
      title: 'The Balloon Cheerleaders',
      role: 'Holding heart balloons & cheering',
      image: '/src/assets/images/teddy_balloon_party_1796228704234.jpg',
      alt: 'Two cheerful plush teddy bears in party hats holding pink and cream heart balloons',
      quotes: [
        'Happy Birthday, Api! 🧸',
        'We love you, Api!',
        'Queen of the day coming through! 👑',
      ],
      surfaceClass: 'bg-[#FCE7EF]/60',
      animationClass: 'animate-teddy-sway',
    },
    {
      id: 'dance-trio',
      title: 'The Party Jump Squad',
      role: 'Dancing & jumping with excitement',
      image: '/src/assets/images/teddy_celebration_dance_1796228705374.jpg',
      alt: 'Three fluffy teddy bears jumping and dancing mid-air surrounded by pastel ribbons',
      quotes: [
        "Where's our birthday treat?",
        'Dancing until cake o’clock! 🎂',
        'Happy Birthday, Api! 🧸',
      ],
      surfaceClass: 'bg-[#F1EAFC]/65',
      animationClass: 'animate-teddy-bounce',
    },
    {
      id: 'gift-bearer',
      title: 'Sir Caramel Gift-Bearer',
      role: 'Waving hello with your present',
      image: '/src/assets/images/teddy_waving_gift_1796228703597.jpg',
      alt: 'Fluffy caramel teddy bear with pink satin bow waving and holding a birthday gift',
      quotes: [
        "Api, don't forget about us!",
        'We love you, Api!',
        'Special delivery for the best sister! 🎁',
      ],
      surfaceClass: 'bg-[#FDE9DF]/65',
      animationClass: 'animate-float-slow',
    },
  ];

  activeQuote(cardIndex: number): string {
    const quotes = this.teddyCards[cardIndex].quotes;
    return quotes[this.quoteIndices()[cardIndex] % quotes.length];
  }

  markImageError(index: number): void {
    this.imageErrors.update((arr) => arr.map((v, i) => (i === index ? true : v)));
  }

  cheerCard(event: MouseEvent, index: number): void {
    this.quoteIndices.update((arr) => arr.map((v, i) => (i === index ? v + 1 : v)));
    this.celebration.playChime('boop');

    if (isPlatformBrowser(this.platformId)) {
      const target = event.currentTarget as HTMLElement | null;
      if (target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animate(target, { scale: [1, 0.97, 1.03, 1] }, { duration: 0.35, ease: 'easeOut' });
      }
      const rect = target?.getBoundingClientRect();
      if (rect) {
        const ox = (rect.left + rect.width / 2) / window.innerWidth;
        const oy = (rect.top + rect.height / 2) / window.innerHeight;
        this.celebration.triggerConfetti('gentle', ox, oy);
      } else {
        this.celebration.triggerConfetti('gentle');
      }
    }
  }
}
