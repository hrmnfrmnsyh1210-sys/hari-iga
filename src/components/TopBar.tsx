import { Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function TopBar({ soundEnabled, onToggleSound }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F4F0FA]/10 bg-[#0F0B1A]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#beranda"
          className="font-serif text-xl font-medium tracking-wide text-[#F4F0FA] whitespace-nowrap shrink-0"
        >
          Untuk Ibu Kartika
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm text-[#B9A8D3] md:flex"
        >
          <a
            href="#surat"
            className="transition-colors hover:text-[#FAF8FD] whitespace-nowrap shrink-0"
          >
            Surat
          </a>
          <a
            href="#tiket"
            className="transition-colors hover:text-[#FAF8FD] whitespace-nowrap shrink-0"
          >
            Tiket Besok
          </a>
          <a
            href="#doa"
            className="transition-colors hover:text-[#FAF8FD] whitespace-nowrap shrink-0"
          >
            Tujuh Doa
          </a>
          <a
            href="#langit"
            className="transition-colors hover:text-[#FAF8FD] whitespace-nowrap shrink-0"
          >
            Langit Ungu
          </a>
        </nav>

        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E5C27B]/40 bg-[#1A132C] px-4 py-2 text-xs font-medium text-[#F4F0FA] transition-colors hover:border-[#E5C27B] hover:bg-[#241A3B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#E5C27B]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#B9A8D3]" aria-hidden="true" />
          )}
          <span>{soundEnabled ? 'Suara Aktif' : 'Nyalakan Nada'}</span>
        </button>
      </div>
    </header>
  );
}
