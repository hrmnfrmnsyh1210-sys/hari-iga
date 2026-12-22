import { useEffect, useRef, useState } from 'react';
import { playSoftChime } from '../utils/chime';

interface PurpleOceanCanvasProps {
  soundEnabled: boolean;
}

interface FloatingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  label?: string;
}

interface AmbientDot {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

const STAR_COLORS = ['#C4A7FF', '#9D72FF', '#E5C27B', '#F4F0FA', '#B894FF'];

export function PurpleOceanCanvas({ soundEnabled }: PurpleOceanCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<FloatingStar[]>([]);
  const ambientRef = useRef<AmbientDot[]>([]);
  const [litCount, setLitCount] = useState(7);

  const spawnBurst = (normX: number, normY: number, count: number, label?: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const originX = normX * width;
    const originY = normY * height;

    for (let i = 0; i < count; i += 1) {
      const spread = (i - (count - 1) / 2) * 16;
      starsRef.current.push({
        x: originX + (Math.random() - 0.5) * 44 + spread * 0.4,
        y: originY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.65 + Math.random() * 0.8),
        radius: 2.2 + Math.random() * 3.2,
        alpha: 0,
        life: 0,
        maxLife: 200 + Math.random() * 140,
        color: STAR_COLORS[(i + Math.floor(Math.random() * 3)) % STAR_COLORS.length],
        label: i === 0 ? label : undefined,
      });
    }

    setLitCount((prev) => prev + count);
    if (soundEnabled) playSoftChime(count);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rebuild gentle ambient purple ocean field
      const dots: AmbientDot[] = [];
      const total = Math.min(110, Math.floor(w / 8));
      for (let i = 0; i < total; i += 1) {
        dots.push({
          x: Math.random() * w,
          y: h * 0.58 + Math.random() * (h * 0.4),
          r: 1 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.025,
          color: STAR_COLORS[i % STAR_COLORS.length],
        });
      }
      // Faint high sky stars
      for (let i = 0; i < 42; i += 1) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * (h * 0.52),
          r: 0.6 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.015,
          color: i % 5 === 0 ? '#E5C27B' : '#EAE1FA',
        });
      }
      ambientRef.current = dots;
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#0C0816');
      bgGrad.addColorStop(0.55, '#191130');
      bgGrad.addColorStop(1, '#271747');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft horizon purple mist
      const glowGrad = ctx.createRadialGradient(w * 0.5, h * 0.85, 10, w * 0.5, h * 0.85, w * 0.55);
      glowGrad.addColorStop(0, 'rgba(157, 114, 255, 0.22)');
      glowGrad.addColorStop(0.5, 'rgba(107, 70, 193, 0.08)');
      glowGrad.addColorStop(1, 'rgba(15, 11, 26, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, w, h);

      // Ambient purple ocean dots
      for (const dot of ambientRef.current) {
        const pulse = prefersReduced
          ? 0.55
          : 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(dot.phase + tick * dot.speed));
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillStyle = dot.color;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating wish stars launched by user
      const nextStars: FloatingStar[] = [];
      for (const s of starsRef.current) {
        s.life += 1;
        if (!prefersReduced) {
          s.x += s.vx + Math.sin(s.life * 0.04) * 0.2;
          s.y += s.vy;
        }
        const progress = s.life / s.maxLife;
        s.alpha = progress < 0.12 ? progress / 0.12 : Math.max(0, 1 - (progress - 0.12) / 0.88);

        if (s.life < s.maxLife && s.y > -20) {
          ctx.save();
          ctx.globalAlpha = s.alpha * 0.35;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = '#FAF8FD';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 0.85, 0, Math.PI * 2);
          ctx.fill();

          if (s.label) {
            ctx.font = 'italic 15px "Cormorant Garamond", Georgia, serif';
            ctx.fillStyle = '#F4F0FA';
            ctx.textAlign = 'center';
            ctx.fillText(s.label, s.x, s.y - 16);
          }
          ctx.restore();
          nextStars.push(s);
        }
      }
      starsRef.current = nextStars;

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    spawnBurst(nx, ny, 3);
  };

  return (
    <section
      id="langit"
      className="relative border-t border-[#F4F0FA]/10 bg-[#120D20] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-[#E5C27B]">
              Interaktif · Sentuh Langit Malam
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-[#FAF8FD] sm:text-5xl">
              Nyalakan <em className="italic text-[#D8C4FF]">Lautan Ungu</em> untuk Ibu
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9A8D3]">
              Sentuh area langit di bawah atau pilih salah satu ucapan untuk menerbangkan cahaya
              ungu dan emas ke atas panggung esok.
            </p>
          </div>

          <p className="font-mono text-xs tabular-nums text-[#E5C27B] whitespace-nowrap">
            {litCount} cahaya menyala
          </p>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#F4F0FA]/15">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            role="img"
            aria-label="Kanvas interaktif langit malam lautan ungu tempat menyalakan bintang doa"
            className="block h-[360px] w-full cursor-pointer sm:h-[420px]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#0C0816]/85 via-[#0C0816]/20 to-transparent px-6 pb-8 pt-20 text-center">
            <p className="font-serif text-2xl italic text-[#FAF8FD] sm:text-3xl">
              &ldquo;Kamu bersinar lebih terang daripada seluruh cahaya bintang malam ini.&rdquo;
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => spawnBurst(0.28, 0.78, 5, 'Selamat di perjalanan')}
            className="min-h-[44px] rounded-full border border-[#F4F0FA]/20 bg-[#1B142E] px-5 py-2.5 text-sm text-[#F4F0FA] transition-colors hover:border-[#9D72FF] hover:bg-[#251C3E] whitespace-nowrap cursor-pointer"
          >
            Terbangkan Doa Selamat
          </button>
          <button
            type="button"
            onClick={() => spawnBurst(0.5, 0.8, 7, 'Borahae')}
            className="min-h-[44px] rounded-full bg-[#9D72FF] px-6 py-2.5 text-sm font-medium text-[#0F0B1A] transition-colors hover:bg-[#B390FF] whitespace-nowrap cursor-pointer"
          >
            Nyalakan Tujuh Bintang Borahae
          </button>
          <button
            type="button"
            onClick={() => spawnBurst(0.72, 0.78, 5, 'Semangat konser besok')}
            className="min-h-[44px] rounded-full border border-[#F4F0FA]/20 bg-[#1B142E] px-5 py-2.5 text-sm text-[#F4F0FA] transition-colors hover:border-[#E5C27B] hover:bg-[#251C3E] whitespace-nowrap cursor-pointer"
          >
            Kirim Semangat Besok
          </button>
        </div>
      </div>
    </section>
  );
}
