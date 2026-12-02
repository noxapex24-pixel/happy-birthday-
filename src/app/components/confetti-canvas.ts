import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Celebration, ConfettiRequest } from '../services/celebration';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  alpha: number;
  shape: 'rect' | 'heart' | 'circle';
  gravity: number;
  drag: number;
}

const PALETTE = [
  '#F472B6',
  '#FBCFE8',
  '#C83E6B',
  '#DDD6FE',
  '#FDBA74',
  '#FDE68A',
  '#F9A8D4',
  '#FFFFFF',
];

@Component({
  selector: 'app-confetti-canvas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <canvas
      #confettiCanvas
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-50 h-full w-full"
    ></canvas>
  `,
})
export class ConfettiCanvas {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly celebration = inject(Celebration);
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('confettiCanvas');

  private particles: Particle[] = [];
  private animFrameId: number | null = null;
  private width = 0;
  private height = 0;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      this.setupCanvas();
      this.celebration.confetti$
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((req) => this.spawnBurst(req));
    });

    this.destroyRef.onDestroy(() => {
      if (this.animFrameId !== null && isPlatformBrowser(this.platformId)) {
        cancelAnimationFrame(this.animFrameId);
      }
    });
  }

  private setupCanvas(): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas) {
      return;
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      canvas.width = Math.floor(this.width * dpr);
      canvas.height = Math.floor(this.height * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    this.destroyRef.onDestroy(() => window.removeEventListener('resize', resize));
  }

  private spawnBurst(req: ConfettiRequest): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const count = req.intensity === 'mega' ? 140 : req.intensity === 'big' ? 75 : 30;
    const origins =
      req.intensity === 'mega'
        ? [
            { x: this.width * 0.2, y: this.height * 0.55 },
            { x: this.width * 0.5, y: this.height * 0.42 },
            { x: this.width * 0.8, y: this.height * 0.55 },
          ]
        : [
            {
              x: (req.originX ?? 0.5) * this.width,
              y: (req.originY ?? 0.5) * this.height,
            },
          ];

    const perOrigin = Math.ceil(count / origins.length);
    const shapes: ('rect' | 'heart' | 'circle')[] = ['rect', 'heart', 'circle', 'rect'];

    for (const origin of origins) {
      for (let i = 0; i < perOrigin; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
        const speed = 4 + Math.random() * (req.intensity === 'mega' ? 12 : 8.5);
        this.particles.push({
          x: origin.x + (Math.random() - 0.5) * 30,
          y: origin.y + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          size: 6 + Math.random() * 7,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.22,
          alpha: 1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          gravity: 0.22 + Math.random() * 0.08,
          drag: 0.985,
        });
      }
    }

    if (this.animFrameId === null) {
      this.loop();
    }
  }

  private loop(): void {
    const canvas = this.canvasRef()?.nativeElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) {
      this.animFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;

      if (p.y > this.height * 0.85) {
        p.alpha -= 0.025;
      }

      if (p.alpha <= 0 || p.y > this.height + 40) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const s = p.size * 0.45;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.8);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.7, -s * 1.3, 0, -s * 0.4);
        ctx.bezierCurveTo(s * 0.7, -s * 1.3, s * 1.4, -s * 0.2, 0, s * 0.8);
        ctx.fill();
      }
      ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animFrameId = requestAnimationFrame(() => this.loop());
    } else {
      ctx.clearRect(0, 0, this.width, this.height);
      this.animFrameId = null;
    }
  }
}
