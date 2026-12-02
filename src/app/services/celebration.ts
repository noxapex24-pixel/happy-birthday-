import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subject } from 'rxjs';

export interface ConfettiRequest {
  intensity: 'gentle' | 'big' | 'mega';
  originX?: number;
  originY?: number;
}

@Injectable({
  providedIn: 'root',
})
export class Celebration {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly confettiSubject = new Subject<ConfettiRequest>();

  readonly confetti$ = this.confettiSubject.asObservable();
  readonly surpriseOpened = signal(false);
  readonly treatAccepted = signal(false);
  readonly balloonShowerCount = signal(0);

  triggerConfetti(
    intensity: 'gentle' | 'big' | 'mega' = 'big',
    originX?: number,
    originY?: number,
  ): void {
    this.confettiSubject.next({ intensity, originX, originY });
  }

  triggerBalloonShower(): void {
    this.balloonShowerCount.update((c) => c + 1);
  }

  openSurprise(): void {
    this.surpriseOpened.set(true);
    this.triggerConfetti('mega', 0.5, 0.45);
    this.triggerBalloonShower();
    this.playChime('open');
  }

  acceptTreat(): void {
    this.treatAccepted.set(true);
    this.triggerConfetti('mega', 0.5, 0.5);
    this.triggerBalloonShower();
    this.playChime('yes');
  }

  resetTreatChallenge(): void {
    this.treatAccepted.set(false);
  }

  playChime(kind: 'open' | 'yes' | 'boop'): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        return;
      }
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const notes =
        kind === 'yes'
          ? [523.25, 659.25, 783.99, 1046.5]
          : kind === 'open'
            ? [440, 554.37, 659.25, 880]
            : [587.33, 783.99];

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.38);
      });
    } catch {
      // Audio playback is optional and fails silently if blocked
    }
  }
}
