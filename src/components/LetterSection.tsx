import { MailOpen } from 'lucide-react';
import { ASSETS, LETTER_PARAGRAPHS } from '../data/content';
import { playArpeggioChord } from '../utils/chime';
import { SafeImage } from './SafeImage';

interface LetterSectionProps {
  isOpen: boolean;
  onOpen: () => void;
  soundEnabled: boolean;
}

export function LetterSection({ isOpen, onOpen, soundEnabled }: LetterSectionProps) {
  const handleReveal = () => {
    onOpen();
    if (soundEnabled) playArpeggioChord();
  };

  return (
    <section
      id="surat"
      className="relative border-t border-[#F4F0FA]/10 bg-[#0F0B1A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Still-Life Companion */}
          <figure className="flex flex-col lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl bg-[#1A132C] aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[460px]">
              <SafeImage
                src={ASSETS.letterLavenderBloom}
                alt="Amplop kertas katun berwarna mutiara bersegel lilin ungu dengan setangkai bunga lavender"
                className="h-full w-full object-cover"
                fallbackTitle="Surat untuk Ibu"
              />
            </div>
            <figcaption className="mt-3 font-serif text-xs italic text-[#B9A8D3]">
              Arsip 22 Desember 2026 — Amplop segel ungu dan lavender kering.
            </figcaption>
          </figure>

          {/* Archival Pearl Paper Letter Sheet */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            {!isOpen ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center rounded-2xl border border-[#F4F0FA]/15 bg-[#171226] p-8 sm:p-14">
                <p className="font-mono text-xs tracking-widest text-[#E5C27B]">
                  Surat Tertutup · 22 Desember 2026
                </p>
                <h2 className="mt-4 font-serif text-4xl font-medium text-[#FAF8FD] sm:text-5xl">
                  Sebuah surat kecil menunggu dibuka oleh Ibu
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C9BBE0]">
                  Tidak ada nama pengirim di bawahnya—hanya rasa hormat, terima kasih atas setiap
                  ilmu dan kesabaran Ibu, serta doa hangat untuk konser impian esok hari.
                </p>
                <button
                  type="button"
                  onClick={handleReveal}
                  className="mt-9 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#9D72FF] px-7 py-3 text-sm font-medium text-[#0F0B1A] transition-colors hover:bg-[#B390FF] whitespace-nowrap cursor-pointer"
                >
                  <MailOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Segel Surat</span>
                </button>
              </div>
            ) : (
              <article className="paper-grain rounded-2xl p-8 text-[#1D162E] shadow-2xl shadow-black/40 sm:p-14">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1D162E]/12 pb-5 text-xs text-[#5A4E73]">
                  <span className="font-mono tracking-wider">22 Desember 2026 · Hari Ibu</span>
                  <span className="font-serif text-sm italic">Edisi Kertas Mutiara</span>
                </div>

                <div className="mt-8">
                  <p className="font-serif text-2xl italic text-[#4E3296]">
                    Untuk Ibu Kartika Handayani, M.Kom yang kami hormati,
                  </p>

                  <div className="mt-7 max-w-[66ch] space-y-5 text-[15.5px] leading-[1.85] text-[#281F3D]">
                    {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                      <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Editorial Hairline Pull Quote */}
                  <blockquote className="my-10 border-y border-[#5B3AA6]/25 py-7">
                    <p className="font-serif text-2xl italic leading-snug text-[#39226E] sm:text-3xl">
                      &ldquo;Jika ilmu adalah cahaya yang menuntun langkah, maka kesabaran seorang
                      pendidik adalah kehangatan yang membuatnya selalu diingat.&rdquo;
                    </p>
                  </blockquote>

                  <div className="mt-8 flex flex-col gap-1 border-t border-[#1D162E]/12 pt-6">
                    <p className="text-sm text-[#5A4E73]">
                      Selamat Hari Ibu, dan selamat menikmati konser paling indah besok.
                    </p>
                    <p className="mt-2 font-serif text-2xl italic font-medium text-[#39226E]">
                      Dengan seluruh hormat &amp; terima kasih atas setiap ilmu — Borahae.
                    </p>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
