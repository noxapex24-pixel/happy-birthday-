import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { animate, stagger } from 'motion';
import { Celebration } from '../services/celebration';
import { BirthdayCake } from './birthday-cake';
import { MiniTeddySvg } from './mini-teddy-svg';

@Component({
  selector: 'app-opening-hero',
  imports: [MatIconModule, BirthdayCake, MiniTeddySvg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="opening"
      class="relative overflow-hidden bg-gradient-to-b from-[#FCE7EF]/85 via-[#FFF9F6] to-[#FFF9F6] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <!-- Soft pastel ambient blurs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#FADAE6]/55 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-20 right-1/5 h-72 w-72 rounded-full bg-[#E9DDFC]/60 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#FDE9DF]/55 blur-3xl"
      ></div>

      <!-- Delicate SVG sparkles around hero -->
      <svg
        aria-hidden="true"
        class="animate-sparkle pointer-events-none absolute top-14 left-[10%] h-7 w-7 text-[#E06D94]/60"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>
      <svg
        aria-hidden="true"
        class="animate-sparkle pointer-events-none absolute top-28 right-[12%] h-6 w-6 text-[#A78BFA]/60"
        style="animation-delay: 0.9s"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>

      <div class="relative z-20 mx-auto max-w-6xl px-5 sm:px-8">
        <!-- Editorial Kicker -->
        <p class="mb-4 text-center text-xs font-semibold tracking-[0.2em] text-[#9E4767] uppercase">
          A Personal Birthday Keepsake · For My Favorite Older Sister
        </p>

        <!-- Animated Name Reveal Headline -->
        <h1
          #headlineContainer
          class="font-display mx-auto max-w-4xl text-center text-4xl font-semibold tracking-tight text-[#3A2230] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]"
          style="text-wrap: balance"
        >
          @for (word of headlineWords; track word.id) {
            <span
              class="hero-word inline-block px-1.5"
              [class.italic]="word.isName"
              [class.text-[#C83E6B]]="word.isName"
              [class.animate-shimmer-glow]="word.isName"
            >
              {{ word.text }}
            </span>
          }
        </h1>

        <p class="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed font-medium text-[#6E4E5E] sm:text-lg">
          Today is all about YOU, Api! You're the queen of the day!
        </p>

        <!-- Primary Action CTA -->
        <div class="mt-8 flex flex-col items-center justify-center gap-3">
          <button
            type="button"
            (click)="handleOpenSurprise()"
            class="group inline-flex min-h-[52px] cursor-pointer items-center gap-3 rounded-2xl bg-[#C83E6B] px-8 py-3.5 text-base font-semibold text-white shadow-[0_12px_28px_rgba(200,62,107,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A62B54] hover:shadow-[0_16px_34px_rgba(166,43,84,0.34)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E6B] whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[20px] !leading-none !w-5 !h-5 transition-transform duration-200 group-hover:rotate-12">
              card_giftcard
            </mat-icon>
            <span>OPEN YOUR SURPRISE 🎁</span>
          </button>

          @if (surpriseOpened()) {
            <p class="text-xs font-medium text-[#9E4767]">
              Confetti launched! Scroll through your birthday wonderland below.
            </p>
          }
        </div>

        <!-- Centerpiece Stage: Cake + Waving Plush Teddy + Cheering Mini Teddies -->
        <div
          class="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#ECC6D4]/70 bg-white/75 p-6 shadow-[0_18px_50px_rgba(180,100,130,0.09)] backdrop-blur-sm sm:p-10 lg:grid-cols-12"
        >
          <!-- Left: Plush Teddy Holding Gift -->
          <div class="flex flex-col items-center lg:col-span-4">
            <div
              class="animate-teddy-sway relative w-52 overflow-hidden rounded-3xl border border-[#F0D4DE] bg-[#FFF5EE] shadow-sm sm:w-60"
            >
              @if (!giftBearError()) {
                <img
                  src="/src/assets/images/teddy_waving_gift_1796228703597.jpg"
                  alt="Adorable waving teddy bear holding a peach birthday gift for Api"
                  referrerpolicy="no-referrer"
                  (error)="giftBearError.set(true)"
                  class="aspect-square w-full object-cover"
                />
              } @else {
                <div class="flex aspect-square items-center justify-center bg-[#FCE7EF] p-6">
                  <app-mini-teddy-svg pose="wave" [size]="140" [hasHat]="true" />
                </div>
              }
            </div>
            <div class="mt-3 rounded-2xl border border-[#EDD3DF] bg-[#FFFDFB] px-4 py-2 text-center shadow-xs">
              <p class="text-xs font-semibold text-[#3A2230]">"We brought a gift for the birthday queen! 🧸"</p>
            </div>
          </div>

          <!-- Center: Animated Birthday Cake with Glowing Candles -->
          <div class="flex flex-col items-center justify-center lg:col-span-4">
            <app-birthday-cake variant="hero" />
          </div>

          <!-- Right: Cheering Mini Teddy Crew -->
          <div class="flex flex-col items-center justify-center gap-4 lg:col-span-4">
            <div class="flex items-end justify-center gap-4">
              <app-mini-teddy-svg
                pose="cheer"
                furColor="#E7B98A"
                bowColor="#F472B6"
                [hasHat]="true"
                [size]="108"
                signText="Queen Api!"
                ariaLabel="Cheering teddy bear with Queen Api sign"
              />
              <app-mini-teddy-svg
                pose="dance"
                furColor="#D9A377"
                bowColor="#A78BFA"
                [hasHat]="true"
                [size]="108"
                signText="Yayyy! 🎀"
                ariaLabel="Dancing teddy bear celebrating Api"
              />
            </div>
            <p class="max-w-xs text-center text-sm leading-relaxed text-[#6E4E5E]">
              Every teddy bear in the house is cheering today—and yes, they have a very important question waiting below.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class OpeningHero {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly celebration = inject(Celebration);
  private readonly headlineContainer = viewChild<ElementRef<HTMLElement>>('headlineContainer');

  readonly surpriseOpened = this.celebration.surpriseOpened;
  readonly giftBearError = signal(false);

  readonly headlineWords = [
    { id: 1, text: 'HAPPY', isName: false },
    { id: 2, text: 'BIRTHDAY,', isName: false },
    { id: 3, text: 'API!', isName: true },
    { id: 4, text: '🎀', isName: false },
  ];

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const container = this.headlineContainer()?.nativeElement;
      if (!container) {
        return;
      }
      const words = container.querySelectorAll('.hero-word');
      if (words.length > 0) {
        animate(
          words,
          { opacity: [0, 1], y: [22, 0], scale: [0.92, 1] },
          { delay: stagger(0.11), duration: 0.65, ease: [0.16, 1, 0.3, 1] },
        );
      }
    });
  }

  handleOpenSurprise(): void {
    this.celebration.openSurprise();
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const target = document.getElementById('teddies');
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 360);
    }
  }
}
