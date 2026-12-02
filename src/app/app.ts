import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Celebration } from './services/celebration';
import { ConfettiCanvas } from './components/confetti-canvas';
import { FloatingDecor } from './components/floating-decor';
import { OpeningHero } from './components/opening-hero';
import { TeddyWonderland } from './components/teddy-wonderland';
import { TreatChallenge } from './components/treat-challenge';
import { BirthdayWishes } from './components/birthday-wishes';
import { FinalCelebration } from './components/final-celebration';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [
    MatIconModule,
    ConfettiCanvas,
    FloatingDecor,
    OpeningHero,
    TeddyWonderland,
    TreatChallenge,
    BirthdayWishes,
    FinalCelebration,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly celebration = inject(Celebration);

  launchConfetti(): void {
    this.celebration.triggerConfetti('mega', 0.5, 0.3);
    this.celebration.triggerBalloonShower();
    this.celebration.playChime('open');
  }
}
