import { useEffect, useState } from 'react';
import { Check, RotateCw } from 'lucide-react';
import { ASSETS, CONCERT_PREP_ITEMS } from '../data/content';
import { playSoftChime } from '../utils/chime';
import { SafeImage } from './SafeImage';

interface ConcertPassProps {
  soundEnabled: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

const TARGET_CONCERT_MS = new Date('2026-12-23T19:00:00+07:00').getTime();
const STORAGE_KEY = 'kartika-concert-prep-v1';

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_CONCERT_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function ConcertPass({ soundEnabled }: ConcertPassProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Record<string, boolean>;
    } catch {
      // Ignore storage failures
    }
    return {};
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage failures
    }
  }, [checkedIds]);

  const completedCount = CONCERT_PREP_ITEMS.filter((item) => checkedIds[item.id]).length;

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    if (soundEnabled) playSoftChime(isFlipped ? 2 : 5);
  };

  const handleTogglePrep = (id: string, index: number) => {
    setCheckedIds((prev) => {
      const nextValue = !prev[id];
      if (nextValue && soundEnabled) playSoftChime(index);
      return { ...prev, [id]: nextValue };
    });
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 7, y: px * 9 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="tiket"
      className="relative border-t border-[#F4F0FA]/10 bg-[#120D20] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 border-b border-[#F4F0FA]/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-[#E5C27B]">
              Edisi H-1 · 23 Desember 2026
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#FAF8FD] sm:text-5xl">
              Tiket Menuju <em className="italic text-[#D8C4FF]">Lautan Ungu</em> Esok
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono tabular-nums">
            {timeLeft.arrived ? (
              <p className="text-sm text-[#E5C27B]">
                Hari yang dinanti telah tiba · Selamat menikmati konser
              </p>
            ) : (
              <div
                aria-label="Hitung mundur menuju konser besok"
                className="flex items-baseline gap-5 text-[#FAF8FD]"
              >
                <div className="text-center">
                  <span className="block text-2xl font-medium sm:text-3xl">
                    {pad2(timeLeft.days)}
                  </span>
                  <span className="text-[11px] tracking-widest text-[#B9A8D3]">hari</span>
                </div>
                <span className="text-[#E5C27B]/50" aria-hidden="true">
                  :
                </span>
                <div className="text-center">
                  <span className="block text-2xl font-medium sm:text-3xl">
                    {pad2(timeLeft.hours)}
                  </span>
                  <span className="text-[11px] tracking-widest text-[#B9A8D3]">jam</span>
                </div>
                <span className="text-[#E5C27B]/50" aria-hidden="true">
                  :
                </span>
                <div className="text-center">
                  <span className="block text-2xl font-medium sm:text-3xl">
                    {pad2(timeLeft.minutes)}
                  </span>
                  <span className="text-[11px] tracking-widest text-[#B9A8D3]">menit</span>
                </div>
                <span className="text-[#E5C27B]/50" aria-hidden="true">
                  :
                </span>
                <div className="text-center">
                  <span className="block text-2xl font-medium sm:text-3xl text-[#E5C27B]">
                    {pad2(timeLeft.seconds)}
                  </span>
                  <span className="text-[11px] tracking-widest text-[#B9A8D3]">detik</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Flippable Keepsake Boarding Pass */}
        <div className="mt-14">
          <div
            className="ticket-perspective mx-auto max-w-4xl"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition:
                  tilt.x === 0 && tilt.y === 0
                    ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'transform 0.08s linear',
              }}
            >
              <div className={`ticket-inner relative grid ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Front Face */}
                <div className="ticket-face col-start-1 row-start-1 overflow-hidden rounded-2xl border border-[#E5C27B]/35 bg-[#171226] shadow-2xl shadow-black/50">
                  <div className="relative grid grid-cols-1 md:grid-cols-[1fr_240px]">
                    <SafeImage
                      src={ASSETS.ticketBackdrop}
                      alt="Tekstur langit malam ungu dengan debu bintang emas"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
                      fallbackTitle="Tiket Kenangan"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120D20]/90 via-[#171226]/75 to-[#120D20]/90" />

                    {/* Ticket Left Body */}
                    <div className="relative flex flex-col justify-between p-7 sm:p-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E5C27B] font-mono">
                        <span>Kartu Kenangan · Edisi Spesial</span>
                        <span>No. 2212-2026</span>
                      </div>

                      <div className="mt-8">
                        <p className="text-xs tracking-widest text-[#B9A8D3]">
                          Nama Penumpang Kehormatan
                        </p>
                        <h3 className="mt-2 font-serif text-3xl font-medium text-[#FAF8FD] sm:text-4xl">
                          Ibu Kartika Handayani, M.Kom
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D7CBEB]">
                          Berlaku untuk satu malam penuh tawa, air mata haru, fanchant paling
                          kencang, dan kenangan hangat yang tidak pernah kedaluwarsa.
                        </p>
                      </div>

                      <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#F4F0FA]/15 pt-6 sm:grid-cols-3">
                        <div>
                          <dt className="text-[11px] text-[#B9A8D3]">Gerbang</dt>
                          <dd className="mt-1 font-mono text-base font-medium text-[#FAF8FD] tabular-nums">
                            07 · Magic Shop
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#B9A8D3]">Zona Cahaya</dt>
                          <dd className="mt-1 font-mono text-base font-medium text-[#D8C4FF]">
                            Purple Ocean
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#B9A8D3]">Jadwal</dt>
                          <dd className="mt-1 font-mono text-base font-medium text-[#E5C27B] tabular-nums">
                            23 Des · 2026
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Ticket Right Stub */}
                    <div className="relative flex flex-col justify-between border-t border-dashed border-[#E5C27B]/40 p-7 md:border-t-0 md:border-l">
                      {/* Decorative ticket notches */}
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#120D20] border border-[#E5C27B]/35"
                      />
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute -left-3 -bottom-3 h-6 w-6 rounded-full bg-[#120D20] border border-[#E5C27B]/35"
                      />

                      <div>
                        <p className="font-mono text-[11px] tracking-widest text-[#B9A8D3]">
                          Tujuan Akhir
                        </p>
                        <p className="mt-2 font-serif text-2xl italic text-[#FAF8FD]">
                          Panggung Impian
                        </p>
                        <p className="mt-4 font-mono text-xs leading-relaxed text-[#E5C27B]">
                          Baris paling bahagia · Jadwal kelas libur dulu
                        </p>
                      </div>

                      <div className="mt-8">
                        {/* Clean geometric barcode SVG */}
                        <svg
                          viewBox="0 0 180 42"
                          className="h-9 w-full text-[#F4F0FA]/80"
                          aria-hidden="true"
                        >
                          {[
                            0, 6, 9, 15, 22, 26, 30, 38, 43, 48, 56, 62, 66, 72, 79, 84, 92, 98,
                            104, 111, 117, 124, 129, 136, 142, 148, 156, 162, 169, 175,
                          ].map((x, idx) => (
                            <rect
                              key={x}
                              x={x}
                              y={0}
                              width={idx % 3 === 0 ? 3.5 : idx % 2 === 0 ? 2 : 1.5}
                              height={42}
                              fill="currentColor"
                            />
                          ))}
                        </svg>
                        <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-[#B9A8D3]">
                          BORAHAE · 2026
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Face — Secret Backstage Blessing */}
                <div className="ticket-face ticket-back col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5C27B]/45 bg-[#1B142E] p-8 sm:p-12 shadow-2xl shadow-black/50">
                  <div className="flex items-center justify-between text-xs font-mono text-[#E5C27B]">
                    <span>Pesan di Balik Tiket</span>
                    <span>Khusus Sebelum Berangkat</span>
                  </div>

                  <div className="my-8 max-w-2xl">
                    <h3 className="font-serif text-3xl italic font-medium text-[#FAF8FD] sm:text-4xl">
                      &ldquo;Jika hari ini Ibu merasa sedikit lelah, ingat besok ribuan lampu ungu
                      akan ikut menyala untuk memeluk Ibu.&rdquo;
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-[#D7CBEB]">
                      Selamat menikmati setiap detiknya. Jangan lupa makan sebelum masuk venue,
                      minum air yang cukup, foto senyum paling lebar setelah keluar gerbang, dan
                      pulang dengan hati yang penuh sekali.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F0FA]/15 pt-5 text-xs text-[#B9A8D3]">
                    <span>Catatan Kecil · Didedikasikan dengan penuh hormat</span>
                    <span className="font-serif text-base italic text-[#E5C27B]">
                      I Purple You — 보라해
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleFlip}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5C27B]/40 bg-transparent px-6 py-2.5 text-sm font-medium text-[#F4F0FA] transition-colors hover:border-[#E5C27B] hover:bg-[#1E1633] whitespace-nowrap cursor-pointer"
            >
              <RotateCw className="h-4 w-4 text-[#E5C27B]" aria-hidden="true" />
              <span>{isFlipped ? 'Lihat Sisi Depan Tiket' : 'Balik Tiket untuk Pesan Rahasia'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Concert Prep Checklist */}
        <div className="mx-auto mt-20 max-w-4xl border-t border-[#F4F0FA]/10 pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#FAF8FD] sm:text-3xl">
                Daftar Kecil Sebelum Berangkat Besok
              </h3>
              <p className="mt-1 text-sm text-[#B9A8D3]">
                Boleh dicentang langsung—tersimpan otomatis di peramban Ibu.
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-[#E5C27B]">
              {completedCount} / {CONCERT_PREP_ITEMS.length} siap
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2">
            {CONCERT_PREP_ITEMS.map((item, idx) => {
              const checked = Boolean(checkedIds[item.id]);
              return (
                <li key={item.id} className="border-b border-[#F4F0FA]/10">
                  <button
                    type="button"
                    onClick={() => handleTogglePrep(item.id, idx)}
                    aria-pressed={checked}
                    className="group flex min-h-[68px] w-full items-start gap-4 py-4 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        checked
                          ? 'border-[#9D72FF] bg-[#9D72FF] text-[#0F0B1A]'
                          : 'border-[#B9A8D3]/50 group-hover:border-[#E5C27B]'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-medium transition-colors ${
                          checked ? 'text-[#B9A8D3] line-through' : 'text-[#FAF8FD]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#9C8BB8]">
                        {item.note}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
