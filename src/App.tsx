import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Moon,
  Sun,
  X,
  Check,
} from 'lucide-react';
import { CHAPTERS } from './data/ebookContent';
import { ChapterReader } from './components/ChapterReader';

const PROGRESS_STORAGE_KEY = 'xauusd_ebook_completed_v1';
const THEME_STORAGE_KEY = 'xauusd_ebook_theme_v1';

const ACTIVE_CHAPTER_STORAGE_KEY = 'xauusd_ebook_active_chapter_v1';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('chapter');
      if (q && CHAPTERS.some((c) => c.id === q)) return q;
      if (params.get('autostart') === '1') return 'bab-1';
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && CHAPTERS.some((c) => c.id === hashId)) return hashId;
      try {
        const saved = localStorage.getItem(ACTIVE_CHAPTER_STORAGE_KEY);
        if (saved && CHAPTERS.some((c) => c.id === saved)) return saved;
      } catch {
        // ignore
      }
    }
    return 'cover';
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && CHAPTERS.some((c) => c.id === hashId)) {
        setActiveChapterId(hashId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const currentIndex = useMemo(
    () => Math.max(0, CHAPTERS.findIndex((c) => c.id === activeChapterId)),
    [activeChapterId]
  );

  const activeChapter = CHAPTERS[currentIndex] ?? CHAPTERS[0];
  const prevChapter = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;

  const progressRatio = (currentIndex + 1) / CHAPTERS.length;

  const navigateTo = (id: string) => {
    // Mark current chapter as read when moving forward
    setCompletedIds((prev) => (prev.includes(activeChapterId) ? prev : [...prev, activeChapterId]));
    setActiveChapterId(id);
    try {
      localStorage.setItem(ACTIVE_CHAPTER_STORAGE_KEY, id);
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      // ignore
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#08101E] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Reading Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-slate-200/70 dark:bg-slate-800">
        <div
          className="h-full bg-[#C89B2B] origin-left transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${progressRatio})` }}
        />
      </div>

      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0B1526]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single Text Brand Title */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Tutup daftar isi' : 'Buka daftar isi'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <a
              href="#cover"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('cover');
              }}
              className="font-display text-lg font-bold tracking-tight text-[#0E223D] dark:text-white whitespace-nowrap shrink-0"
            >
              XAUUSD Price Action
            </a>
          </div>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav aria-label="Navigasi cepat bab" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {[
              { id: 'cover', label: 'Sampul' },
              { id: 'galeri-pola', label: 'Galeri Pola' },
              { id: 'bab-4', label: 'Struktur' },
              { id: 'bab-10', label: 'Studi Kasus' },
              { id: 'glosarium', label: 'Glosarium' },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(link.id);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0E223D] dark:hover:text-white hover:underline underline-offset-4 ${
                  activeChapterId === link.id ? 'text-[#0E223D] dark:text-[#E5B84B] font-semibold' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('bab-12')}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0E223D] text-white hover:bg-[#17355d] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:hover:bg-[#dfb03b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Jurnal Trade
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout: Desktop Sidebar TOC + Reader Workspace */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex relative">
        {/* Mobile TOC Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-30 lg:hidden flex">
            <div
              className="fixed inset-0 top-16 bg-slate-950/50"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative w-80 max-w-[85vw] bg-white dark:bg-[#0B1526] border-r border-slate-200 dark:border-slate-800 h-[calc(100vh-4rem)] overflow-y-auto p-4 z-10">
              <SidebarContent
                activeChapterId={activeChapterId}
                completedIds={completedIds}
                isDark={isDark}
                onToggleTheme={() => setIsDark((d) => !d)}
                onSelect={navigateTo}
              />
            </aside>
          </div>
        )}

        {/* Desktop Sidebar TOC */}
        <aside className="hidden lg:block w-72 xl:w-80 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1526] sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-5">
          <SidebarContent
            activeChapterId={activeChapterId}
            completedIds={completedIds}
            isDark={isDark}
            onToggleTheme={() => setIsDark((d) => !d)}
            onSelect={navigateTo}
          />
        </aside>

        {/* Main Reader Column */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
          <div className="max-w-4xl mx-auto">
            {/* Chapter Context Breadcrumb */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-700 dark:text-slate-200">{activeChapter.code}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.shortTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.readMinutes} menit baca</span>
              </div>
              <div className="font-mono-num">
                Bagian {currentIndex + 1} / {CHAPTERS.length}
              </div>
            </div>

            <div key={activeChapterId} className="animate-chapter-enter">
              <ChapterReader chapterId={activeChapterId} onNavigate={navigateTo} />
            </div>

            {/* Bottom Prev / Next Chapter Navigation */}
            <nav
              aria-label="Navigasi antar bab"
              className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => navigateTo(prevChapter.id)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600 text-left transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-slate-500 shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Sebelumnya · {prevChapter.code}</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{prevChapter.shortTitle}</div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextChapter && (
                <button
                  type="button"
                  onClick={() => navigateTo(nextChapter.id)}
                  className="flex items-center justify-between sm:justify-end gap-3 px-4 py-3 rounded-xl border border-[#0E223D] dark:border-[#C89B2B] bg-[#0E223D] dark:bg-[#C89B2B] text-white dark:text-[#0B192C] hover:opacity-95 text-right transition-opacity cursor-pointer"
                >
                  <div>
                    <div className="text-[11px] opacity-80">Selanjutnya · {nextChapter.code}</div>
                    <div className="text-sm font-semibold">{nextChapter.shortTitle}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </nav>

            <footer className="mt-10 pt-4 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>Membaca Candlestick &amp; Price Action pada XAUUSD · Edisi Edukasi</span>
              <span>Seluruh chart menggunakan data simulasi</span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

interface SidebarContentProps {
  activeChapterId: string;
  completedIds: string[];
  isDark: boolean;
  onToggleTheme: () => void;
  onSelect: (id: string) => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  activeChapterId,
  completedIds,
  isDark,
  onToggleTheme,
  onSelect,
}) => {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="text-xs font-bold tracking-wide text-[#9A7214] dark:text-[#E5B84B]">DAFTAR ISI</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {completedIds.length} / {CHAPTERS.length} bab selesai
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {isDark ? <Sun className="w-3.5 h-3.5 text-[#E5B84B]" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{isDark ? 'Terang' : 'Gelap'}</span>
        </button>
      </div>

      <nav aria-label="Daftar isi ebook" className="space-y-1">
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeChapterId;
          const isDone = completedIds.includes(ch.id) && !isActive;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelect(ch.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                isActive
                  ? 'bg-[#0E223D] text-white dark:bg-[#C89B2B] dark:text-[#0B192C]'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <div className="min-w-0">
                <div
                  className={`text-[11px] font-medium ${
                    isActive ? 'text-[#E5B84B] dark:text-[#0B192C]/80' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {ch.code} · {ch.readMinutes} mnt
                </div>
                <div className="text-xs sm:text-sm font-semibold truncate">{ch.shortTitle}</div>
              </div>
              {isDone && <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
