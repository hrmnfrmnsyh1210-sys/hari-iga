import { useState } from 'react';
import { ASSETS, SEVEN_WISHES } from '../data/content';
import { playSoftChime } from '../utils/chime';
import { SafeImage } from './SafeImage';

interface SevenWishesProps {
  soundEnabled: boolean;
}

export function SevenWishes({ soundEnabled }: SevenWishesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SEVEN_WISHES[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    if (soundEnabled) playSoftChime(idx);
  };

  return (
    <section
      id="doa"
      className="relative border-t border-[#F4F0FA]/10 bg-[#0F0B1A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-[#E5C27B]">
            Tujuh Bintang · Satu Doa Besar
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-[#FAF8FD] sm:text-5xl">
            Tujuh Harapan untuk <em className="italic text-[#D8C4FF]">Langkah Esok</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B9A8D3]">
            Terinspirasi dari angka yang begitu istimewa di dunia ungu, pilih setiap nomor di
            bawah untuk membuka rasi doa kecil khusus buat Ibu.
          </p>
        </div>

        {/* Interactive Chapter Index */}
        <div
          role="tablist"
          aria-label="Pilih doa nomor satu sampai tujuh"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#F4F0FA]/12 pb-6"
        >
          {SEVEN_WISHES.map((wish, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={wish.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelect(idx)}
                className={`min-h-[42px] rounded-full px-4 py-2 font-mono text-xs tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#E5C27B] font-medium text-[#0F0B1A]'
                    : 'border border-[#F4F0FA]/15 bg-[#171226] text-[#C9BBE0] hover:border-[#E5C27B]/50 hover:text-[#FAF8FD]'
                }`}
              >
                {wish.index}. {wish.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Reading & Exhibition Stage */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#F4F0FA]/10 bg-[#171226] p-8 sm:p-12 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm tabular-nums text-[#E5C27B]">
                  Harapan {current.index} / 07
                </span>
                <svg
                  viewBox="0 0 200 100"
                  className="h-14 w-28 text-[#E5C27B]"
                  aria-hidden="true"
                >
                  {current.links.map(([a, b], i) => {
                    const p1 = current.constellation[a];
                    const p2 = current.constellation[b];
                    if (!p1 || !p2) return null;
                    return (
                      <line
                        key={i}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="currentColor"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                    );
                  })}
                  {current.constellation.map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r={pt.r}
                      fill={i % 2 === 0 ? '#E5C27B' : '#C9A8FF'}
                    />
                  ))}
                </svg>
              </div>

              <h3 className="mt-6 font-serif text-3xl font-medium text-[#FAF8FD] sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-2 font-serif text-lg italic text-[#D8C4FF]">{current.subtitle}</p>
              <p className="mt-6 max-w-prose text-base leading-[1.85] text-[#D7CBEB]">
                {current.body}
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#F4F0FA]/10 pt-6">
              <button
                type="button"
                onClick={() => handleSelect((activeIndex - 1 + SEVEN_WISHES.length) % SEVEN_WISHES.length)}
                className="min-h-[40px] px-2 text-sm text-[#B9A8D3] transition-colors hover:text-[#FAF8FD] whitespace-nowrap cursor-pointer"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => handleSelect((activeIndex + 1) % SEVEN_WISHES.length)}
                className="min-h-[40px] px-2 text-sm font-medium text-[#E5C27B] transition-colors hover:text-[#FAF8FD] whitespace-nowrap cursor-pointer"
              >
                Doa Berikutnya
              </button>
            </div>
          </div>

          <figure className="flex flex-col lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1A132C] lg:aspect-auto lg:flex-1">
              <SafeImage
                src={ASSETS.concertMagicDoor}
                alt="Gerbang lengkung bercahaya keemasan di atas air senja tenang menuju langit berbintang"
                className="h-full w-full object-cover"
                fallbackTitle="Pintu Keajaiban"
              />
            </div>
            <figcaption className="mt-3 font-serif text-xs italic text-[#B9A8D3]">
              Ilustrasi ambang senja — pintu menuju malam yang telah lama dinanti.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
