import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Celebration } from '../services/celebration';
import { MiniTeddySvg } from './mini-teddy-svg';

const REFUSAL_MESSAGES: string[] = [
  'Are you seriously refusing us, Api? 🥺',
  'The teddy bears are getting sad!',
  'Even the birthday cake wants a treat!',
  'Api, please reconsider!',
  'The teddy bears are protesting now!',
  "There's no escaping the treat! 😂",
  'Look how huge the YES button is getting, Api! 😂',
  'The teddy council officially vetoes your NO! 🧸',
  'Okay seriously, just tap YES! 💗',
];

const SIGN_MESSAGES: string[] = [
  'Treat Please? 🧸',
  'Pretty Please? 🥺',
  'Sad Bear Mode',
  'Cake Agrees! 🎂',
  'Pls Reconsider!',
  'Bear Protest! 🪧',
  'No Escaping! 😂',
];

@Component({
  selector: 'app-treat-challenge',
  imports: [MatIconModule, MiniTeddySvg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="treat-challenge"
      class="relative overflow-hidden bg-gradient-to-b from-[#FCE7EF]/60 via-[#F1EAFC]/55 to-[#FFF9F6] py-16 sm:py-24"
    >
      <div class="mx-auto max-w-4xl px-5 sm:px-8">
        <div
          class="relative overflow-hidden rounded-3xl border border-[#E8C2D2] bg-white/90 p-6 shadow-[0_22px_60px_rgba(185,95,130,0.12)] backdrop-blur-sm sm:p-12"
        >
          @if (!treatAccepted()) {
            <!-- CHALLENGE QUESTION STATE -->
            <div class="flex flex-col items-center text-center">
              <p class="text-xs font-semibold tracking-[0.18em] text-[#C83E6B] uppercase">
                Urgent Birthday Council Inquiry
              </p>

              <h2
                class="font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#3A2230] sm:text-5xl"
                style="text-wrap: balance"
              >
                API, WE HAVE ONE IMPORTANT QUESTION...
              </h2>

              <p class="mt-4 max-w-xl text-lg font-medium text-[#6E4E5E] sm:text-xl">
                Your birthday is here, but where is OUR treat? 😂
              </p>

              <!-- Plush Teddy Holding Wooden Sign -->
              <div class="relative mt-8 w-64 sm:w-72">
                <div
                  class="overflow-hidden rounded-3xl border border-[#EDD0DC] bg-[#FFF5EE] shadow-sm"
                  [class.animate-teddy-sway]="noClicks() === 0"
                  [class.animate-teddy-bounce]="noClicks() > 0"
                >
                  @if (!pleaBearError()) {
                    <div class="relative">
                      <img
                        src="/src/assets/images/teddy_treat_plea_1796228704612.jpg"
                        alt="Sweet cream teddy bear holding a wooden sign asking Api for a birthday treat"
                        referrerpolicy="no-referrer"
                        (error)="pleaBearError.set(true)"
                        class="aspect-square w-full object-cover"
                      />
                      <!-- Dynamic text cleanly positioned on the blank wooden placard -->
                      <div
                        class="pointer-events-none absolute inset-x-[35%] top-[58%] bottom-[22%] flex items-center justify-center px-1 text-center"
                      >
                        <span class="font-display text-xs leading-tight font-bold text-[#5C3A28] sm:text-sm">
                          {{ currentSignText() }}
                        </span>
                      </div>
                    </div>
                  } @else {
                    <div class="flex aspect-square items-center justify-center bg-[#FCE7EF] p-6">
                      <app-mini-teddy-svg
                        pose="sign"
                        [signText]="currentSignText()"
                        [size]="150"
                      />
                    </div>
                  }
                </div>
              </div>

              <!-- Dynamic Funny Escalation Message -->
              <div
                aria-live="polite"
                class="mt-6 flex min-h-[56px] max-w-lg items-center justify-center rounded-2xl border border-[#F0D5E0] bg-[#FFF8F5] px-5 py-3"
              >
                @if (noClicks() === 0) {
                  <p class="text-sm font-medium text-[#6E4E5E]">
                    The teddy council is awaiting your official decision...
                  </p>
                } @else {
                  <p class="text-base font-semibold text-[#C83E6B] sm:text-lg">
                    {{ currentRefusalMessage() }}
                  </p>
                }
              </div>

              <!-- Interactive YES / NO Buttons (Bounded so they NEVER overlap or overflow screen) -->
              <div
                class="mt-8 flex w-full max-w-full flex-wrap items-center justify-center gap-4 sm:gap-6"
              >
                <button
                  type="button"
                  (click)="handleYesClick()"
                  [style.font-size]="yesFontSize()"
                  [style.padding]="yesPadding()"
                  class="inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#C83E6B] font-bold text-white shadow-[0_12px_30px_rgba(200,62,107,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A62B54] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E6B] whitespace-nowrap"
                >
                  <span>YES! TREAT PAKKI! 💗</span>
                </button>

                <button
                  type="button"
                  (click)="handleNoClick()"
                  [style.font-size]="noFontSize()"
                  [style.padding]="noPadding()"
                  [style.opacity]="noOpacity()"
                  class="inline-flex max-w-full cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[#DFC0CC] bg-[#FFF5EE] font-semibold text-[#6E4E5E] shadow-xs transition-all duration-200 hover:border-[#C83E6B]/40 hover:bg-[#FCE7EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E4E5E] whitespace-nowrap"
                >
                  <span>NO! NOT TODAY! 🙈</span>
                </button>
              </div>
            </div>
          } @else {
            <!-- YES CELEBRATION STATE -->
            <div class="flex flex-col items-center text-center">
              <div class="mb-4 flex items-center justify-center gap-3">
                <app-mini-teddy-svg pose="dance" furColor="#E8BA8F" bowColor="#F472B6" [hasHat]="true" [size]="84" />
                <app-mini-teddy-svg pose="dance" furColor="#D9A377" bowColor="#A78BFA" [hasHat]="true" [size]="84" />
              </div>

              <h2
                class="font-display animate-shimmer-glow max-w-2xl text-3xl font-semibold tracking-tight text-[#C83E6B] sm:text-5xl"
                style="text-wrap: balance"
              >
                YAYYYYY! WE KNEW YOU WERE THE BEST API! 🥳
              </h2>

              <p class="mt-4 max-w-xl text-lg font-semibold text-[#3A2230] sm:text-xl">
                Treat officially promised! The teddy bears will be waiting! 😂
              </p>

              <!-- Dancing Celebration Teddy Trio -->
              <div
                class="animate-teddy-dance mt-8 w-full max-w-md overflow-hidden rounded-3xl border border-[#ECC6D4] bg-[#FFF5EE] shadow-md"
              >
                @if (!danceBearError()) {
                  <img
                    src="/src/assets/images/teddy_celebration_dance_1796228705374.jpg"
                    alt="Three teddy bears dancing joyfully after Api promised the birthday treat"
                    referrerpolicy="no-referrer"
                    (error)="danceBearError.set(true)"
                    class="aspect-[4/3] w-full object-cover"
                  />
                } @else {
                  <div class="flex aspect-[4/3] items-center justify-center gap-4 bg-[#FCE7EF] p-6">
                    <app-mini-teddy-svg pose="dance" [size]="110" [hasHat]="true" />
                    <app-mini-teddy-svg pose="cheer" [size]="110" [hasHat]="true" />
                  </div>
                }
              </div>

              <!-- Keepsake Official Treat Promise Card -->
              <div
                class="mt-8 w-full max-w-md rounded-2xl border border-[#E5C1D0] bg-gradient-to-br from-[#FFF9F6] via-[#FCE7EF]/60 to-[#F1EAFC]/60 p-6 text-left shadow-xs"
              >
                <div class="flex items-center justify-between border-b border-[#E5C1D0]/70 pb-3">
                  <span class="font-display text-base font-semibold text-[#3A2230]">
                    Official Treat Certificate
                  </span>
                  <mat-icon class="!text-[20px] !leading-none !w-5 !h-5 text-[#C83E6B]">verified</mat-icon>
                </div>
                <dl class="mt-3 space-y-2 text-sm text-[#6E4E5E]">
                  <div class="flex justify-between gap-4">
                    <dt class="font-medium">Promised By:</dt>
                    <dd class="font-semibold text-[#3A2230]">Api (Best Older Sister)</dd>
                  </div>
                  <div class="flex justify-between gap-4">
                    <dt class="font-medium">Witnesses:</dt>
                    <dd class="font-semibold text-[#3A2230]">Teddy Council &amp; Sibling</dd>
                  </div>
                  <div class="flex justify-between gap-4">
                    <dt class="font-medium">NOs Attempted:</dt>
                    <dd class="font-semibold tabular-nums text-[#C83E6B]">{{ noClicks() }}</dd>
                  </div>
                </dl>
              </div>

              <div class="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  (click)="triggerMoreJoy()"
                  class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl bg-[#C83E6B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#A62B54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B] whitespace-nowrap shrink-0"
                >
                  <mat-icon class="!text-[18px] !leading-none !w-[18px] !h-[18px]">celebration</mat-icon>
                  <span>Shower More Confetti</span>
                </button>

                <button
                  type="button"
                  (click)="resetChallenge()"
                  class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border border-[#DFC0CC] bg-white px-5 py-2.5 text-sm font-medium text-[#6E4E5E] transition-colors duration-200 hover:bg-[#FCE7EF]/60 hover:text-[#3A2230] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E4E5E] whitespace-nowrap shrink-0"
                >
                  <mat-icon class="!text-[18px] !leading-none !w-[18px] !h-[18px]">replay</mat-icon>
                  <span>Replay Prank 😂</span>
                </button>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class TreatChallenge {
  private readonly celebration = inject(Celebration);

  readonly noClicks = signal(0);
  readonly treatAccepted = this.celebration.treatAccepted;
  readonly pleaBearError = signal(false);
  readonly danceBearError = signal(false);

  readonly currentRefusalMessage = computed(() => {
    const clicks = this.noClicks();
    if (clicks === 0) {
      return '';
    }
    const idx = Math.min(clicks - 1, REFUSAL_MESSAGES.length - 1);
    if (clicks > REFUSAL_MESSAGES.length) {
      const extraIdx = (clicks - 1) % REFUSAL_MESSAGES.length;
      return REFUSAL_MESSAGES[extraIdx];
    }
    return REFUSAL_MESSAGES[idx];
  });

  readonly currentSignText = computed(() => {
    const clicks = this.noClicks();
    return SIGN_MESSAGES[Math.min(clicks, SIGN_MESSAGES.length - 1)];
  });

  // Bounded responsive growth for YES button so it grows dramatically without ever breaking layout or overlapping NO
  readonly yesFontSize = computed(() => {
    const clicks = Math.min(this.noClicks(), 8);
    const rem = 1 + clicks * 0.16;
    return `clamp(1rem, ${rem.toFixed(2)}rem, 2.35rem)`;
  });

  readonly yesPadding = computed(() => {
    const clicks = Math.min(this.noClicks(), 8);
    const py = 0.85 + clicks * 0.16;
    const px = 1.75 + clicks * 0.34;
    return `${py.toFixed(2)}rem min(${px.toFixed(2)}rem, 8vw)`;
  });

  // Progressive shrink for NO button while staying neatly inside flex flow and never overlapping YES
  readonly noFontSize = computed(() => {
    const clicks = Math.min(this.noClicks(), 7);
    const rem = Math.max(0.68, 0.96 - clicks * 0.042);
    return `${rem.toFixed(3)}rem`;
  });

  readonly noPadding = computed(() => {
    const clicks = Math.min(this.noClicks(), 7);
    const py = Math.max(0.32, 0.8 - clicks * 0.07);
    const px = Math.max(0.65, 1.4 - clicks * 0.11);
    return `${py.toFixed(2)}rem ${px.toFixed(2)}rem`;
  });

  readonly noOpacity = computed(() => {
    const clicks = Math.min(this.noClicks(), 7);
    return Math.max(0.62, 1 - clicks * 0.055).toFixed(2);
  });

  handleNoClick(): void {
    this.noClicks.update((c) => c + 1);
    this.celebration.playChime('boop');
  }

  handleYesClick(): void {
    this.celebration.acceptTreat();
  }

  triggerMoreJoy(): void {
    this.celebration.triggerConfetti('mega', 0.5, 0.45);
    this.celebration.triggerBalloonShower();
    this.celebration.playChime('yes');
  }

  resetChallenge(): void {
    this.noClicks.set(0);
    this.celebration.resetTreatChallenge();
  }
}
