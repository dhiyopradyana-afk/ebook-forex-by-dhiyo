import React, { useMemo, useRef, useState } from 'react';
import { Search, ShieldAlert, Target, TrendingDown, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import {
  ENTRY_PATTERNS_GALLERY,
  EntryPatternItem,
  PatternCategory,
} from '../data/entryPatternsGallery';
import { AnimatedCandlestickChart } from './AnimatedCandlestickChart';

const CATEGORIES: ('Semua' | PatternCategory)[] = [
  'Semua',
  'Candlestick Trigger',
  'Breakout & Retest',
  'Pola Chart',
  'Smart Money & Likuiditas',
];

const MiniAnimatedCandlePreview: React.FC<{ item: EntryPatternItem }> = ({ item }) => {
  const candles = item.dataset.candles.slice(0, 10);
  let min = Infinity;
  let max = -Infinity;
  for (const c of candles) {
    if (c.low < min) min = c.low;
    if (c.high > max) max = c.high;
  }
  const span = Math.max(1, max - min);
  const yOf = (p: number) => 12 + (1 - (p - min) / span) * 68;

  return (
    <div className="rounded-lg bg-[#0A1729] border border-slate-800/90 px-2.5 py-2 overflow-hidden">
      <svg viewBox="0 0 220 92" className="w-full h-24 block" role="img" aria-label={`Pratinjau ${item.name}`}>
        {/* Subtle horizontal midline */}
        <line x1="6" y1="46" x2="214" y2="46" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
        {candles.map((c, idx) => {
          const slot = 204 / candles.length;
          const x = 8 + idx * slot + slot / 2;
          const isBull = c.close >= c.open;
          const color = isBull ? '#10B981' : '#EF4444';
          const yH = yOf(c.high);
          const yL = yOf(c.low);
          const yO = yOf(c.open);
          const yC = yOf(c.close);
          const isTrigger = c.highlight === 'trigger';

          const isLast = idx === candles.length - 1;

          return (
            <g key={c.id} className={isLast ? 'animate-candle-live' : undefined}>
              {isTrigger && (
                <rect
                  x={x - 7}
                  y={Math.max(4, yH - 3)}
                  width="14"
                  height={Math.min(84, yL - yH + 6)}
                  rx="2.5"
                  fill="rgba(229, 184, 75, 0.16)"
                />
              )}
              <line x1={x} y1={yH} x2={x} y2={yL} stroke={color} strokeWidth="1.5" />
              <rect
                x={x - Math.min(6, slot * 0.34)}
                y={Math.min(yO, yC)}
                width={Math.min(12, slot * 0.68)}
                height={Math.max(2, Math.abs(yC - yO))}
                rx="1"
                fill={color}
                stroke={isTrigger ? '#E5B84B' : 'none'}
                strokeWidth={isTrigger ? 0.9 : 0}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const PatternGallery: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | PatternCategory>('Semua');
  const [selectedBias, setSelectedBias] = useState<'Semua' | 'Bullish' | 'Bearish'>('Semua');
  const [selectedId, setSelectedId] = useState<string>(ENTRY_PATTERNS_GALLERY[0].id);

  const stageRef = useRef<HTMLDivElement | null>(null);

  const filteredPatterns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENTRY_PATTERNS_GALLERY.filter((p) => {
      if (selectedCategory !== 'Semua' && p.category !== selectedCategory) return false;
      if (selectedBias !== 'Semua' && p.bias !== selectedBias) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.winContext.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, selectedBias]);

  const activePattern = useMemo(() => {
    return (
      ENTRY_PATTERNS_GALLERY.find((p) => p.id === selectedId) ??
      filteredPatterns[0] ??
      ENTRY_PATTERNS_GALLERY[0]
    );
  }, [selectedId, filteredPatterns]);

  const handleSelectPattern = (id: string) => {
    setSelectedId(id);
    if (stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">
          GALERI POLA ENTRY · {ENTRY_PATTERNS_GALLERY.length} POLA TERKURASI
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-balance">
          Galeri Pola Entry Price Action &amp; Smart Money
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Kumpulan lengkap pola entry trading modern — mulai dari Candlestick Trigger klasik, Breakout &amp; Retest,
          Pola Chart, hingga konsep Likuiditas &amp; Order Block. Pilih kartu pola di bawah untuk memutar animasi
          candle per candle beserta aturan Entry, Stop Loss, dan Take Profit.
        </p>
      </header>

      {/* Interactive Selected Pattern Detail Stage */}
      <section
        ref={stageRef}
        aria-label="Detail visual pola terpilih"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5 shadow-sm"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{activePattern.category}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1 font-bold ${
                  activePattern.bias === 'Bullish'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {activePattern.bias === 'Bullish' ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {activePattern.bias}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono-num">
                <Clock className="w-3.5 h-3.5" />
                {activePattern.timeframe}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1" data-testid="gallery-active-title">
              {activePattern.name}
            </h2>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Konteks Ideal: <strong className="text-slate-800 dark:text-slate-200">{activePattern.winContext}</strong>
          </div>
        </div>

        <AnimatedCandlestickChart dataset={activePattern.dataset} height={360} autoPlay />

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activePattern.summary}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Aturan Entry</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{activePattern.entryRule}</p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>Lokasi Stop Loss</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{activePattern.slRule}</p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <Target className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Target Take Profit</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{activePattern.tpRule}</p>
          </div>

          <div className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 p-3.5 space-y-1">
            <div className="font-bold text-amber-900 dark:text-amber-200 text-xs sm:text-sm">Kapan Dihindari</div>
            <p className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed">{activePattern.avoidWhen}</p>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pola entry (mis. Pin Bar, Order Block, FVG, Fakey)..."
              aria-label="Cari pola entry"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B2B]"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(['Semua', 'Bullish', 'Bearish'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setSelectedBias(b)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedBias === b
                    ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'Semua'
                  ? ENTRY_PATTERNS_GALLERY.length
                  : ENTRY_PATTERNS_GALLERY.filter((p) => p.category === cat).length;
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
          <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
            Menampilkan {filteredPatterns.length} pola
          </span>
        </div>

        {/* Pattern Cards Grid */}
        {filteredPatterns.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Tidak ada pola yang cocok dengan pencarian Anda. Coba reset filter atau kata kunci lain.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPatterns.map((item) => {
              const isSelected = item.id === activePattern.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPattern(item.id)}
                  data-testid={`gallery-card-${item.id}`}
                  className={`text-left rounded-xl border p-3.5 transition-all flex flex-col gap-3 cursor-pointer ${
                    isSelected
                      ? 'border-[#C89B2B] ring-2 ring-[#C89B2B]/30 bg-white dark:bg-slate-900 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  <MiniAnimatedCandlePreview item={item} />
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">{item.category}</span>
                      <span
                        className={`font-bold shrink-0 ${
                          item.bias === 'Bullish'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {item.bias === 'Bullish' ? '▲ Bullish' : '▼ Bearish'}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{item.name}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                    <span>TF: {item.timeframe}</span>
                    <span className="font-semibold text-[#9A7214] dark:text-[#E5B84B]">
                      {isSelected ? 'Sedang Ditampilkan' : 'Putar Animasi →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
