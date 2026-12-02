import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Celebration } from '../services/celebration';

@Component({
  selector: 'app-birthday-cake',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center">
      <div
        class="relative select-none transition-transform duration-300"
        [class.w-64]="variant() === 'hero'"
        [class.sm:w-72]="variant() === 'hero'"
        [class.w-56]="variant() === 'finale'"
        [class.sm:w-64]="variant() === 'finale'"
      >
        <!-- Warm ambient glow behind candles -->
        @if (litCount() > 0) {
          <div
            aria-hidden="true"
            class="animate-glow-soft pointer-events-none absolute -top-4 left-1/2 h-28 w-44 -translate-x-1/2 rounded-full bg-amber-200/45 blur-2xl"
          ></div>
        }

        <svg
          viewBox="0 0 300 280"
          class="h-auto w-full drop-shadow-[0_14px_28px_rgba(190,90,125,0.16)]"
          role="img"
          aria-label="Animated birthday cake with glowing candles for Api"
        >
          <!-- Cake Stand -->
          <ellipse cx="150" cy="252" rx="92" ry="12" fill="#F3DCE5" stroke="#E2B8C9" stroke-width="2" />
          <path d="M132 234 L168 234 L176 250 L124 250 Z" fill="#EAD0DC" />
          <ellipse cx="150" cy="232" rx="116" ry="16" fill="#FFFDFB" stroke="#E5C0CF" stroke-width="2" />

          <!-- Bottom Tier (Baby Pink) -->
          <path
            d="M54 162 L246 162 L246 226 C246 234 203 242 150 242 C97 242 54 234 54 226 Z"
            fill="#FADAE6"
            stroke="#EAAEC4"
            stroke-width="1.5"
          />
          <!-- Bottom Tier Whipped Frosting Drip -->
          <path
            d="M54 162 C54 176 74 178 82 167 C90 179 110 179 118 167 C126 180 144 180 150 167 C156 180 174 180 182 167 C190 179 210 179 218 167 C226 178 246 176 246 162 C246 154 203 148 150 148 C97 148 54 154 54 162 Z"
            fill="#FFF7F4"
          />
          <!-- Bottom Tier Pearls -->
          @for (px of bottomPearls; track px) {
            <circle [attr.cx]="px" cy="231" r="4.5" fill="#FFF8F5" stroke="#ECC4D4" stroke-width="1" />
          }

          <!-- Satin Ribbon & Bow on Bottom Tier -->
          <path
            d="M54 204 Q150 218 246 204 L246 214 Q150 228 54 214 Z"
            fill="#E06D94"
            fill-opacity="0.88"
          />
          <g transform="translate(150, 210)">
            <path d="M-4 0 C-22 -14 -32 -4 -26 8 C-20 14 -6 6 -4 0 Z" fill="#C83E6B" />
            <path d="M4 0 C22 -14 32 -4 26 8 C20 14 6 6 4 0 Z" fill="#C83E6B" />
            <path d="M-3 4 L-16 24 L-7 24 L0 7 Z" fill="#D94B7A" />
            <path d="M3 4 L16 24 L7 24 L0 7 Z" fill="#D94B7A" />
            <circle cx="0" cy="1" r="5.5" fill="#F472B6" stroke="#A62B54" stroke-width="1" />
          </g>

          <!-- Top Tier (Soft Cream & Lavender Trim) -->
          <path
            d="M84 102 L216 102 L216 154 C216 161 186 167 150 167 C114 167 84 161 84 154 Z"
            fill="#FFF5EE"
            stroke="#EAD1DC"
            stroke-width="1.5"
          />
          <ellipse cx="150" cy="102" rx="66" ry="12" fill="#FCE7EF" stroke="#EAB8CA" stroke-width="1.5" />

          <!-- Top Frosting Swags -->
          <path
            d="M84 102 C84 114 100 116 108 106 C116 117 132 117 140 106 C148 117 152 117 160 106 C168 117 184 117 192 106 C200 116 216 114 216 102"
            fill="none"
            stroke="#F4A8C3"
            stroke-width="4"
            stroke-linecap="round"
          />

          <!-- Pastel Peach Macarons -->
          <g transform="translate(96, 94)">
            <ellipse cx="0" cy="0" rx="10" ry="5" fill="#FDBA74" />
            <rect x="-10" y="0" width="20" height="3" rx="1.5" fill="#FFF7F4" />
            <ellipse cx="0" cy="4" rx="10" ry="4.5" fill="#FB923C" fill-opacity="0.75" />
          </g>
          <g transform="translate(204, 94)">
            <ellipse cx="0" cy="0" rx="10" ry="5" fill="#DDD6FE" />
            <rect x="-10" y="0" width="20" height="3" rx="1.5" fill="#FFF7F4" />
            <ellipse cx="0" cy="4" rx="10" ry="4.5" fill="#C4B5FD" />
          </g>

          <!-- Cute Mini Sugar Hearts -->
          <circle cx="118" cy="134" r="3" fill="#F472B6" />
          <circle cx="150" cy="138" r="3.5" fill="#C4B5FD" />
          <circle cx="182" cy="134" r="3" fill="#FDBA74" />

          <!-- 5 Interactive Glowing Candles -->
          @for (candle of candles; track candle.id; let i = $index) {
            <g
              class="cursor-pointer"
              (click)="toggleCandle(i)"
              [attr.transform]="'translate(' + candle.x + ', ' + candle.y + ')'"
            >
              <!-- Candle Stick -->
              <rect
                x="-5"
                y="0"
                width="10"
                height="34"
                rx="3.5"
                [attr.fill]="candle.body"
                stroke="#FFFFFF"
                stroke-width="1"
              />
              <!-- Diagonal Candy Stripe -->
              <path d="M-4 10 L4 5 M-4 20 L4 15 M-4 30 L4 25" stroke="#FFFFFF" stroke-width="2" stroke-opacity="0.65" />
              <!-- Wick -->
              <line x1="0" y1="0" x2="0" y2="-6" stroke="#5A3E4B" stroke-width="1.6" stroke-linecap="round" />

              <!-- Glowing Flickering Flame -->
              @if (candleStates()[i]) {
                <g class="animate-flame">
                  <ellipse cx="0" cy="-14" rx="9" ry="13" fill="#FDE68A" fill-opacity="0.45" />
                  <path
                    d="M0 -24 C5 -16 6 -10 0 -6 C-6 -10 -5 -16 0 -24 Z"
                    fill="#F59E0B"
                  />
                  <path
                    d="M0 -20 C3 -15 3 -10 0 -7 C-3 -10 -3 -15 0 -20 Z"
                    fill="#FEF08A"
                  />
                </g>
              } @else {
                <!-- Tiny wish sparkle when blown out -->
                <circle cx="0" cy="-12" r="2.2" fill="#D8B4FE" fill-opacity="0.7" />
              }
            </g>
          }
        </svg>
      </div>

      <button
        type="button"
        (click)="toggleAllCandles()"
        class="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#E5B8C9] bg-white/85 px-4 py-2 text-xs font-semibold text-[#6E4E5E] shadow-sm transition-all duration-200 hover:border-[#C83E6B]/40 hover:bg-[#FCE7EF] hover:text-[#3A2230] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B] whitespace-nowrap shrink-0"
      >
        <mat-icon class="!text-[16px] !leading-none !w-4 !h-4 text-[#C83E6B]">
          {{ litCount() > 0 ? 'air' : 'local_fire_department' }}
        </mat-icon>
        <span>
          {{ litCount() > 0 ? 'Blow Out Candles & Make a Wish' : 'Relight Birthday Candles' }}
        </span>
      </button>
      @if (litCount() === 0) {
        <p class="mt-2 text-xs font-medium text-[#C83E6B]">
          Make a big birthday wish, Api! ✨
        </p>
      }
    </div>
  `,
})
export class BirthdayCake {
  private readonly celebration = inject(Celebration);
  readonly variant = input<'hero' | 'finale'>('hero');

  readonly candleStates = signal<boolean[]>([true, true, true, true, true]);
  readonly litCount = computed(() => this.candleStates().filter(Boolean).length);

  readonly bottomPearls = [66, 84, 102, 120, 138, 162, 180, 198, 216, 234];

  readonly candles = [
    { id: 0, x: 106, y: 66, body: '#F9A8D4' },
    { id: 1, x: 128, y: 62, body: '#DDD6FE' },
    { id: 2, x: 150, y: 60, body: '#FDBA74' },
    { id: 3, x: 172, y: 62, body: '#FBCFE8' },
    { id: 4, x: 194, y: 66, body: '#F9A8D4' },
  ];

  toggleCandle(index: number): void {
    this.candleStates.update((prev) => prev.map((v, idx) => (idx === index ? !v : v)));
    if (this.litCount() === 0) {
      this.celebration.triggerConfetti('big', 0.5, 0.45);
      this.celebration.playChime('boop');
    }
  }

  toggleAllCandles(): void {
    if (this.litCount() > 0) {
      this.candleStates.set([false, false, false, false, false]);
      this.celebration.triggerConfetti('big', 0.5, 0.42);
      this.celebration.playChime('yes');
    } else {
      this.candleStates.set([true, true, true, true, true]);
      this.celebration.playChime('boop');
    }
  }
}
