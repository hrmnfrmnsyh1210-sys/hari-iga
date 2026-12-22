import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { ConcertPass } from './components/ConcertPass';
import { LetterSection } from './components/LetterSection';
import { PurpleOceanCanvas } from './components/PurpleOceanCanvas';
import { SafeImage } from './components/SafeImage';
import { SevenWishes } from './components/SevenWishes';
import { TopBar } from './components/TopBar';
import { ASSETS } from './data/content';
import { playArpeggioChord } from './utils/chime';

export default function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playArpeggioChord();
      return next;
    });
  };

  const handleOpenLetterFromHero = () => {
    setLetterOpen(true);
    if (soundEnabled) playArpeggioChord();
    const el = document.getElementById('surat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0B1A] text-[#F4F0FA]">
      <TopBar soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />

      <main id="beranda">
        {/* Hero — Full-bleed twilight Purple Ocean */}
        <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
          <SafeImage
            src={ASSETS.heroPurpleOcean}
            alt="Lautan cahaya ungu lembut memenuhi stadion di bawah langit senja bertabur bintang"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
            fallbackTitle="Mikrokosmos"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F0B1A] via-[#0F0B1A]/65 to-[#0F0B1A]/45"
          />

          <div className="relative mx-auto w-full max-w-6xl px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-widest text-[#E5C27B]">
                22 Desember 2026 · Selamat Hari Ibu · H-1 Konser
              </p>

              <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.06] tracking-tight text-[#FAF8FD] sm:text-6xl lg:text-7xl">
                Selamat Hari Ibu,{' '}
                <em className="italic text-[#DEC9FF]">Ibu Kartika Handayani, M.Kom</em>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#E4DAF4] sm:text-lg">
                Di antara ribuan logika, teori, dan ruang kuliah yang sibuk, Ibu selalu menjadi
                sosok pendidik yang hangat dan menginspirasi. Hari ini untuk rasa terima kasih
                kami—dan besok giliran lautan cahaya ungu yang merayakan kebahagiaan Ibu
                sepenuhnya.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={handleOpenLetterFromHero}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#9D72FF] px-7 py-3 text-sm font-medium text-[#0F0B1A] transition-colors hover:bg-[#B390FF] whitespace-nowrap cursor-pointer"
                >
                  <span>Buka Surat Hari Ibu</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#tiket"
                  className="border-b border-[#E5C27B]/60 pb-1 text-sm font-medium text-[#FAF8FD] transition-colors hover:border-[#E5C27B] hover:text-[#E5C27B] whitespace-nowrap"
                >
                  Lihat Tiket Konser Besok
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Wax-Sealed Mother's Day Letter */}
        <LetterSection
          isOpen={letterOpen}
          onOpen={() => setLetterOpen(true)}
          soundEnabled={soundEnabled}
        />

        {/* Countdown, 3D Flippable Boarding Pass & Concert Prep Checklist */}
        <ConcertPass soundEnabled={soundEnabled} />

        {/* Seven Member-Inspired Wishes & Constellation Stage */}
        <SevenWishes soundEnabled={soundEnabled} />

        {/* Interactive Purple Ocean Lightstick Wish Canvas */}
        <PurpleOceanCanvas soundEnabled={soundEnabled} />
      </main>

      <footer className="border-t border-[#F4F0FA]/10 bg-[#0F0B1A] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-8">
          <div className="text-xs text-[#B9A8D3]">
            <span>Edisi Spesial Hari Ibu · 22 Desember 2026</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Untuk Ibu Kartika Handayani, M.Kom</span>
          </div>
          <p className="font-serif text-lg italic text-[#E5C27B]">
            I Purple You — 보라해
          </p>
        </div>
      </footer>
    </div>
  );
}
