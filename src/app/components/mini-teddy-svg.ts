import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-mini-teddy-svg',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="inline-flex flex-col items-center select-none"
      [class.animate-teddy-dance]="pose() === 'dance'"
      [class.animate-teddy-bounce]="pose() === 'cheer'"
      [class.animate-teddy-sway]="pose() === 'sign' || pose() === 'wave'"
    >
      @if (signText()) {
        <div
          class="mb-1.5 rounded-xl border border-[#E7C6D4] bg-[#FFFDFB] px-3 py-1.5 text-center text-xs font-semibold text-[#3A2230] shadow-sm whitespace-nowrap"
        >
          {{ signText() }}
        </div>
      }
      <svg
        [attr.width]="size()"
        [attr.height]="size()"
        viewBox="0 0 120 124"
        fill="none"
        [attr.aria-label]="ariaLabel()"
        role="img"
      >
        <!-- Ears -->
        <circle cx="32" cy="30" r="15" [attr.fill]="furColor()" />
        <circle cx="32" cy="30" r="8.5" fill="#F9D5E2" />
        <circle cx="88" cy="30" r="15" [attr.fill]="furColor()" />
        <circle cx="88" cy="30" r="8.5" fill="#F9D5E2" />

        <!-- Party Hat (optional) -->
        @if (hasHat()) {
          <path d="M48 22 L60 2 L72 22 Z" fill="#D8B4FE" stroke="#FFFFFF" stroke-width="1.5" />
          <circle cx="60" cy="3" r="3.5" fill="#F9A8D4" />
        }

        <!-- Body -->
        <ellipse cx="60" cy="84" rx="28" ry="27" [attr.fill]="furColor()" />
        <ellipse cx="60" cy="86" rx="17" ry="18" fill="#FFF2E8" />

        <!-- Left Arm -->
        @if (pose() === 'cheer' || pose() === 'dance') {
          <ellipse cx="28" cy="64" rx="10" ry="16" transform="rotate(-38 28 64)" [attr.fill]="furColor()" />
        } @else {
          <ellipse cx="29" cy="80" rx="10" ry="15" transform="rotate(22 29 80)" [attr.fill]="furColor()" />
        }

        <!-- Right Arm -->
        @if (pose() === 'cheer' || pose() === 'dance' || pose() === 'wave') {
          <ellipse cx="92" cy="62" rx="10" ry="16" transform="rotate(38 92 62)" [attr.fill]="furColor()" />
        } @else {
          <ellipse cx="91" cy="80" rx="10" ry="15" transform="rotate(-22 91 80)" [attr.fill]="furColor()" />
        }

        <!-- Feet -->
        <ellipse cx="42" cy="108" rx="12" ry="9" [attr.fill]="furColor()" />
        <ellipse cx="42" cy="108" rx="7" ry="5" fill="#F4DCE6" />
        <ellipse cx="78" cy="108" rx="12" ry="9" [attr.fill]="furColor()" />
        <ellipse cx="78" cy="108" rx="7" ry="5" fill="#F4DCE6" />

        <!-- Head -->
        <circle cx="60" cy="46" r="28" [attr.fill]="furColor()" />

        <!-- Cheeks -->
        <ellipse cx="40" cy="52" rx="5.5" ry="3.5" fill="#F9A8D4" fill-opacity="0.65" />
        <ellipse cx="80" cy="52" rx="5.5" ry="3.5" fill="#F9A8D4" fill-opacity="0.65" />

        <!-- Eyes -->
        @if (pose() === 'dance') {
          <path d="M45 43 Q49 38 53 43" stroke="#3A2230" stroke-width="2.4" stroke-linecap="round" fill="none" />
          <path d="M67 43 Q71 38 75 43" stroke="#3A2230" stroke-width="2.4" stroke-linecap="round" fill="none" />
        } @else {
          <circle cx="48" cy="43" r="3.4" fill="#3A2230" />
          <circle cx="49.2" cy="41.8" r="1.1" fill="#FFFFFF" />
          <circle cx="72" cy="43" r="3.4" fill="#3A2230" />
          <circle cx="73.2" cy="41.8" r="1.1" fill="#FFFFFF" />
        }

        <!-- Snout -->
        <ellipse cx="60" cy="53" rx="11" ry="8.5" fill="#FFF4EC" />
        <ellipse cx="60" cy="50" rx="4.2" ry="3" fill="#6D4438" />
        <path
          d="M55 56 Q60 61 65 56"
          stroke="#6D4438"
          stroke-width="2"
          stroke-linecap="round"
          fill="none"
        />

        <!-- Ribbon Bow -->
        <path d="M58 69 L49 64 L49 74 Z" [attr.fill]="bowColor()" />
        <path d="M62 69 L71 64 L71 74 Z" [attr.fill]="bowColor()" />
        <circle cx="60" cy="69" r="3" [attr.fill]="bowColor()" />
      </svg>
    </div>
  `,
})
export class MiniTeddySvg {
  readonly pose = input<'wave' | 'cheer' | 'dance' | 'sign'>('cheer');
  readonly furColor = input<string>('#E5B88E');
  readonly bowColor = input<string>('#F472B6');
  readonly signText = input<string>('');
  readonly hasHat = input<boolean>(false);
  readonly size = input<number>(108);
  readonly ariaLabel = input<string>('Cute animated teddy bear celebrating Api');
}
