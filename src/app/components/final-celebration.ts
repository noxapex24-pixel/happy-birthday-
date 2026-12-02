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
import { Celebration } from '../services/celebration';
import { BirthdayCake } from './birthday-cake';
import { MiniTeddySvg } from './mini-teddy-svg';

@Component({
  selector: 'app-final-celebration',
  imports: [MatIconModule, BirthdayCake, MiniTeddySvg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      #finaleSection
      id="finale"
      class="relative overflow-hidden bg-gradient-to-b from-[#FFF9F6] via-[#FCE7EF]/85 to-[#F1EAFC]/90 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <!-- Ambient glowing orbs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-12 left-1/4 h-72 w-72 rounded-full bg-[#F9A8D4]/30 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute right-1/4 bottom-12 h-72 w-72 rounded-full bg-[#DDD6FE]/45 blur-3xl"
      ></div>

      <div class="relative z-20 mx-auto max-w-6xl px-5 sm:px-8">
        <!-- Grand Finale Stage -->
        <div
          class="rounded-3xl border border-[#E8C2D2] bg-white/80 p-6 text-center shadow-[0_24px_64px_rgba(190,95,130,0.14)] backdrop-blur-sm sm:p-12"
        >
          <!-- Dancing Bears + Cake Ensemble -->
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <!-- Left Dancing Bears Card -->
            <div class="flex flex-col items-center gap-4 lg:col-span-4">
              <div
                class="animate-teddy-dance w-full max-w-xs overflow-hidden rounded-3xl border border-[#ECC6D4] bg-[#FFF5EE] shadow-sm"
              >
                @if (!danceImgError()) {
                  <img
                    src="/src/assets/images/teddy_celebration_dance_1796228705374.jpg"
                    alt="Three joyful teddy bears jumping and dancing for Api's birthday finale"
                    referrerpolicy="no-referrer"
                    (error)="danceImgError.set(true)"
                    class="aspect-[4/3] w-full object-cover"
                  />
                } @else {
                  <div class="flex aspect-[4/3] items-center justify-center bg-[#FCE7EF]">
                    <app-mini-teddy-svg pose="dance" [size]="130" [hasHat]="true" />
                  </div>
                }
              </div>
              <div class="flex items-center justify-center gap-3">
                <app-mini-teddy-svg pose="dance" furColor="#E8BA8F" bowColor="#F472B6" [hasHat]="true" [size]="86" />
                <app-mini-teddy-svg pose="cheer" furColor="#DBA47A" bowColor="#A78BFA" [hasHat]="true" [size]="86" />
              </div>
            </div>

            <!-- Center Birthday Cake -->
            <div class="flex flex-col items-center justify-center lg:col-span-4">
              <app-birthday-cake variant="finale" />
            </div>

            <!-- Right Balloon Party Bears -->
            <div class="flex flex-col items-center gap-4 lg:col-span-4">
              <div
                class="animate-teddy-sway w-full max-w-xs overflow-hidden rounded-3xl border border-[#ECC6D4] bg-[#FFF5EE] shadow-sm"
              >
                @if (!balloonImgError()) {
                  <img
                    src="/src/assets/images/teddy_balloon_party_1796228704234.jpg"
                    alt="Two teddy bears with pastel party hats holding heart balloons"
                    referrerpolicy="no-referrer"
                    (error)="balloonImgError.set(true)"
                    class="aspect-[4/3] w-full object-cover"
                  />
                } @else {
                  <div class="flex aspect-[4/3] items-center justify-center bg-[#F1EAFC]">
                    <app-mini-teddy-svg pose="cheer" [size]="130" [hasHat]="true" />
                  </div>
                }
              </div>
              <div class="flex items-center justify-center gap-3">
                <app-mini-teddy-svg pose="cheer" furColor="#ECC39B" bowColor="#FB923C" [hasHat]="true" [size]="86" />
                <app-mini-teddy-svg pose="dance" furColor="#E5B88E" bowColor="#F472B6" [hasHat]="true" [size]="86" />
              </div>
            </div>
          </div>

          <!-- Glowing Finale Typography -->
          <div class="mx-auto mt-10 max-w-3xl">
            <h2
              class="font-display animate-shimmer-glow text-4xl font-semibold tracking-tight text-[#C83E6B] sm:text-6xl"
              style="text-wrap: balance"
            >
              HAPPY BIRTHDAY, API! 💗
            </h2>

            <p class="mt-5 text-lg font-medium text-[#3A2230] sm:text-2xl">
              Lots of love from your annoying but favorite younger sibling! 😂
            </p>

            <div class="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#E7C6D4] bg-[#FCE7EF]/60 px-6 py-4">
              <p class="font-display text-base font-semibold tracking-wide text-[#9E4767] sm:text-lg">
                AND DON'T FORGET... THE TEDDY BEARS ARE STILL WAITING FOR THEIR TREAT! 🧸
              </p>
            </div>

            <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                (click)="celebrateFinale()"
                class="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-2xl bg-[#C83E6B] px-7 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(200,62,107,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A62B54] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E6B] whitespace-nowrap shrink-0"
              >
                <mat-icon class="!text-[20px] !leading-none !w-5 !h-5">auto_awesome</mat-icon>
                <span>Celebrate Again! 🎉</span>
              </button>

              <a
                href="#opening"
                class="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[#DFC0CC] bg-white px-6 py-3 text-sm font-semibold text-[#6E4E5E] transition-colors duration-200 hover:bg-[#FCE7EF]/60 hover:text-[#3A2230] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E4E5E] whitespace-nowrap shrink-0"
              >
                <mat-icon class="!text-[18px] !leading-none !w-[18px] !h-[18px]">arrow_upward</mat-icon>
                <span>Back to Top</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FinalCelebration {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly celebration = inject(Celebration);
  private readonly finaleSection = viewChild<ElementRef<HTMLElement>>('finaleSection');

  readonly danceImgError = signal(false);
  readonly balloonImgError = signal(false);
  private autoTriggered = false;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      const el = this.finaleSection()?.nativeElement;
      if (!el || typeof IntersectionObserver === 'undefined') {
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !this.autoTriggered) {
              this.autoTriggered = true;
              this.celebration.triggerConfetti('big', 0.5, 0.45);
              observer.disconnect();
            }
          }
        },
        { threshold: 0.35 },
      );
      observer.observe(el);
    });
  }

  celebrateFinale(): void {
    this.celebration.triggerConfetti('mega', 0.5, 0.45);
    this.celebration.triggerBalloonShower();
    this.celebration.playChime('yes');
  }
}
