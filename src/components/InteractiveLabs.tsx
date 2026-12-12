import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Clock,
  Calculator,
  Search,
} from 'lucide-react';
import {
  analyzeCandle,
  calculateBreakevenWinRate,
  calculateExpectancyR,
  calculatePositionSize,
  calculateXauusdProfit,
  evaluateSetupPillars,
  interpolateCandleTick,
  OHLC,
} from '../utils/tradingMath';
import { PATTERN_PRESETS } from '../data/chartDatasets';
import { ERROR_QUIZ_ITEMS, GLOSSARY_ITEMS, TRADING_SESSIONS } from '../data/ebookContent';
import { AnimatedCandlestickChart } from './AnimatedCandlestickChart';

// ============================================================================
// BAB 1: XAUUSD Pip/Lot Simulator & WIB Session Timeline
// ============================================================================
export const SessionAndPipSimulator: React.FC = () => {
  const [entryPrice, setEntryPrice] = useState(2401.3);
  const [exitPrice, setExitPrice] = useState(2407.6);
  const [lot, setLot] = useState(0.05);
  const [selectedHour, setSelectedHour] = useState(20);

  const profit = useMemo(
    () => calculateXauusdProfit(entryPrice, exitPrice, lot, 'buy'),
    [entryPrice, exitPrice, lot]
  );

  const activeSessions = useMemo(() => {
    const h = selectedHour < 6 ? selectedHour + 24 : selectedHour;
    return TRADING_SESSIONS.filter((s) => h >= s.startHour && h < s.endHour);
  }, [selectedHour]);

  return (
    <div className="space-y-6 my-6">
      {/* Kalkulator Lot & Pergerakan Harga */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Simulasi Kontrak XAUUSD (1 Lot = 100 Ons)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ubah harga masuk, harga keluar, atau ukuran lot untuk melihat dampak langsung ke USD.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEntryPrice(2401.3);
              setExitPrice(2407.6);
              setLot(0.05);
            }}
            className="text-xs font-medium text-[#9A7214] dark:text-[#E5B84B] hover:underline cursor-pointer"
          >
            Muat Contoh Bab 1.1
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label htmlFor="sim-entry" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Harga Beli (USD)
            </label>
            <input
              id="sim-entry"
              type="number"
              step="0.1"
              value={entryPrice}
              onChange={(e) => setEntryPrice(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label htmlFor="sim-exit" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Harga Jual (USD)
            </label>
            <input
              id="sim-exit"
              type="number"
              step="0.1"
              value={exitPrice}
              onChange={(e) => setExitPrice(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Ukuran Lot</span>
            <div className="grid grid-cols-4 gap-1.5">
              {[0.01, 0.05, 0.1, 1.0].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLot(l)}
                  className={`py-2 rounded-lg text-xs font-mono-num font-semibold border transition-colors cursor-pointer ${
                    lot === l
                      ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0E223D] dark:border-[#C89B2B]'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  {l.toFixed(2)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 p-4 border border-slate-200/80 dark:border-slate-700/60">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Selisih Pergerakan</div>
            <div className="text-lg font-bold font-mono-num text-slate-900 dark:text-white">
              {profit.priceMoveUsd >= 0 ? '+' : ''}
              {profit.priceMoveUsd.toFixed(2)} dolar
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Eksposur Emas</div>
            <div className="text-lg font-bold font-mono-num text-slate-900 dark:text-white">
              {profit.ounces} ons
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Hasil Profit / Loss</div>
            <div
              className={`text-lg font-bold font-mono-num ${
                profit.pnlUsd >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {profit.pnlUsd >= 0 ? '+' : ''}USD {profit.pnlUsd.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Garis Waktu Sesi Perdagangan 24 Jam WIB */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0D1D33] text-slate-100 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#E5B84B]" />
            <h4 className="text-sm sm:text-base font-semibold text-white">
              Eksplorasi Volatilitas Sesi XAUUSD (WIB)
            </h4>
          </div>
          <span className="font-mono-num text-sm font-semibold text-[#E5B84B]">
            Pukul {String(selectedHour).padStart(2, '0')}:00 WIB
          </span>
        </div>

        <div className="mb-4">
          <label htmlFor="wib-hour-slider" className="sr-only">
            Pilih jam WIB
          </label>
          <input
            id="wib-hour-slider"
            type="range"
            min={0}
            max={23}
            value={selectedHour}
            onChange={(e) => setSelectedHour(parseInt(e.target.value, 10))}
            className="w-full accent-[#C89B2B] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono-num text-slate-400 mt-1">
            <span>00:00</span>
            <span>06:00 (Asia)</span>
            <span>14:00 (London)</span>
            <span>19:00 (Overlap)</span>
            <span>23:00</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TRADING_SESSIONS.map((s) => {
            const isActive = activeSessions.some((a) => a.id === s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedHour(s.startHour >= 24 ? s.startHour - 24 : s.startHour)}
                className={`text-left rounded-lg p-3.5 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#173154] border-[#C89B2B] shadow-sm'
                    : 'bg-[#0A1729]/70 border-slate-700/70 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-white">{s.name}</span>
                  <span className="text-[11px] font-mono-num text-[#E5B84B]">{s.hoursWib}</span>
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">{s.character}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BAB 2: Laboratorium Anatomi Candlestick Interaktif + Simulasi "Tunggu Close"
// ============================================================================
export const CandleAnatomyLab: React.FC = () => {
  const [ohlc, setOhlc] = useState<OHLC>({
    open: 2401.3,
    high: 2409.8,
    low: 2399.1,
    close: 2407.6,
  });

  // Live "Why wait for Close" animation
  const [isLiveSim, setIsLiveSim] = useState(false);
  const [simProgress, setSimProgress] = useState(1);

  useEffect(() => {
    if (!isLiveSim) return;
    let start: number | null = null;
    let raf = 0;
    const duration = 5200; // 5.2s full H1 candle formation

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const p = Math.min(1, elapsed / duration);
      setSimProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setIsLiveSim(false);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isLiveSim]);

  // Special "trap" candle for Bab 2.5 demo when live sim runs
  const simTargetCandle: OHLC = useMemo(
    () => ({
      open: ohlc.open,
      high: Math.max(ohlc.high, ohlc.open + 6),
      low: Math.min(ohlc.low, ohlc.open - 6),
      close: ohlc.close,
    }),
    [ohlc]
  );

  const displayedOhlc = useMemo(() => {
    if (!isLiveSim && simProgress >= 0.999) return ohlc;
    return interpolateCandleTick(simTargetCandle, simProgress);
  }, [isLiveSim, simProgress, ohlc, simTargetCandle]);

  const anatomy = useMemo(() => analyzeCandle(displayedOhlc), [displayedOhlc]);

  // SVG coordinates for large candle
  const minPrice = Math.min(displayedOhlc.low, ohlc.low) - 2;
  const maxPrice = Math.max(displayedOhlc.high, ohlc.high) + 2;
  const span = Math.max(4, maxPrice - minPrice);
  const svgH = 290;
  const padY = 24;
  const toY = (p: number) => padY + ((maxPrice - p) / span) * (svgH - padY * 2);

  const yHigh = toY(displayedOhlc.high);
  const yLow = toY(displayedOhlc.low);
  const yOpen = toY(displayedOhlc.open);
  const yClose = toY(displayedOhlc.close);
  const bodyTop = Math.min(yOpen, yClose);
  const bodyHeight = Math.max(3, Math.abs(yClose - yOpen));
  const candleColor = anatomy.isBullish ? '#10B981' : '#EF4444';

  const applyPreset = (preset: OHLC) => {
    setIsLiveSim(false);
    setSimProgress(1);
    setOhlc(preset);
  };

  const updateField = (field: keyof OHLC, val: number) => {
    setIsLiveSim(false);
    setSimProgress(1);
    setOhlc((prev) => {
      const next = { ...prev, [field]: val };
      next.high = Math.max(next.high, next.open, next.close);
      next.low = Math.min(next.low, next.open, next.close);
      return next;
    });
  };

  const simMinute = Math.round(simProgress * 60);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden my-6">
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">
            Laboratorium Anatomi Candlestick Interaktif (OHLC)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Geser harga Open, High, Low, Close atau jalankan simulasi pembentukan candle H1 secara live.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Contoh Bab 2.3', data: { open: 2401.3, high: 2409.8, low: 2399.1, close: 2407.6 } },
            { label: 'Marubozu', data: { open: 2399.5, high: 2411.2, low: 2399.3, close: 2411.0 } },
            { label: 'Hammer', data: { open: 2392.0, high: 2393.2, low: 2381.5, close: 2392.8 } },
            { label: 'Doji', data: { open: 2395.3, high: 2401.6, low: 2388.7, close: 2395.5 } },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p.data)}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Interactive SVG Candle */}
        <div className="lg:col-span-6 bg-[#0D1D33] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
            <span className="font-mono-num">
              {isLiveSim ? `Menit ke-${String(simMinute).padStart(2, '0')} / 60 (Berjalan)` : 'Candle Close Final (H1)'}
            </span>
            <span className={anatomy.isBullish ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
              {anatomy.isBullish ? 'BULLISH (Close ≥ Open)' : 'BEARISH (Close < Open)'}
            </span>
          </div>

          <svg viewBox="0 0 360 290" className="w-full max-w-[360px] mx-auto h-auto">
            {/* Guide horizontal lines */}
            {[
              { label: 'High', y: yHigh, val: displayedOhlc.high, xText: 235 },
              { label: 'Open', y: yOpen, val: displayedOhlc.open, xText: 15 },
              { label: 'Close', y: yClose, val: displayedOhlc.close, xText: 235 },
              { label: 'Low', y: yLow, val: displayedOhlc.low, xText: 15 },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1={item.xText === 15 ? 95 : 180}
                  y1={item.y}
                  x2={item.xText === 15 ? 180 : 230}
                  y2={item.y}
                  stroke="rgba(148,163,184,0.45)"
                  strokeDasharray="3 3"
                />
                <text
                  x={item.xText}
                  y={item.y + 4}
                  fill="#CBD5E1"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {item.label} {item.val.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Wick */}
            <line
              x1={180}
              y1={yHigh}
              x2={180}
              y2={yLow}
              stroke={candleColor}
              strokeWidth={4}
              strokeLinecap="round"
            />
            {/* Body */}
            <rect
              x={152}
              y={bodyTop}
              width={56}
              height={bodyHeight}
              rx={3}
              fill={candleColor}
            />
          </svg>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setSimProgress(0.02);
                setIsLiveSim(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C89B2B] text-[#0A1729] hover:bg-[#dfb03b] transition-colors cursor-pointer"
            >
              {isLiveSim ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isLiveSim ? 'Membentuk Candle...' : 'Simulasi Pembentukan Live'}</span>
            </button>
            <span className="text-[11px] text-slate-300">
              {isLiveSim ? 'Perhatikan bagaimana wick berubah sebelum close!' : 'Klik untuk melihat proses 60 menit'}
            </span>
          </div>
        </div>

        {/* Right Sliders & Live Anatomy Breakdown */}
        <div className="lg:col-span-6 p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {(
              [
                { key: 'open', label: 'Open', min: 2380, max: 2420 },
                { key: 'close', label: 'Close', min: 2380, max: 2420 },
                { key: 'high', label: 'High', min: 2385, max: 2425 },
                { key: 'low', label: 'Low', min: 2375, max: 2415 },
              ] as const
            ).map((ctrl) => (
              <div key={ctrl.key}>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor={`ohlc-${ctrl.key}`} className="font-medium text-slate-700 dark:text-slate-300">
                    {ctrl.label}
                  </label>
                  <span className="font-mono-num font-semibold text-slate-900 dark:text-white">
                    {ohlc[ctrl.key].toFixed(2)}
                  </span>
                </div>
                <input
                  id={`ohlc-${ctrl.key}`}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={0.1}
                  value={ohlc[ctrl.key]}
                  onChange={(e) => updateField(ctrl.key, parseFloat(e.target.value))}
                  className="w-full accent-[#0E223D] dark:accent-[#C89B2B] cursor-pointer"
                />
              </div>
            ))}
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Range Total</div>
              <div className="text-sm font-bold font-mono-num text-slate-900 dark:text-white">{anatomy.range.toFixed(2)}</div>
              <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">100%</div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Body</div>
              <div className="text-sm font-bold font-mono-num text-slate-900 dark:text-white">{anatomy.body.toFixed(2)}</div>
              <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">{Math.round(anatomy.bodyRatio * 100)}% dari range</div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Wick Atas</div>
              <div className="text-sm font-bold font-mono-num text-slate-900 dark:text-white">{anatomy.upperWick.toFixed(2)}</div>
              <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">{Math.round(anatomy.upperWickRatio * 100)}% dari range</div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Wick Bawah</div>
              <div className="text-sm font-bold font-mono-num text-slate-900 dark:text-white">{anatomy.lowerWick.toFixed(2)}</div>
              <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">{Math.round(anatomy.lowerWickRatio * 100)}% dari range</div>
            </div>
          </div>

          {/* Classification Diagnosis */}
          <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 p-3.5">
            <div className="text-xs font-semibold text-amber-900 dark:text-amber-300 mb-1">
              Klasifikasi: {anatomy.characterLabel}
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{anatomy.summary}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BAB 3: Interactive 10-Pattern Candlestick Stage
// ============================================================================
export const PatternInteractiveLab: React.FC = () => {
  const [filter, setFilter] = useState<'Semua' | '1 Candle' | '2 Candle' | '3 Candle'>('Semua');
  const [selectedId, setSelectedId] = useState<string>('hammer');
  const [stepIdx, setStepIdx] = useState<number>(0);

  const filteredPatterns = useMemo(
    () => (filter === 'Semua' ? PATTERN_PRESETS : PATTERN_PRESETS.filter((p) => p.category === filter)),
    [filter]
  );

  const activePattern = useMemo(
    () => PATTERN_PRESETS.find((p) => p.id === selectedId) ?? PATTERN_PRESETS[0],
    [selectedId]
  );

  // Compute buyer vs seller dominance up to stepIdx
  const buyerPressurePct = useMemo(() => {
    const slice = activePattern.candles.slice(0, stepIdx + 1);
    let bullScore = 0;
    let totalRange = 0;
    for (const c of slice) {
      const r = Math.max(0.5, c.high - c.low);
      totalRange += r;
      const closePos = (c.close - c.low) / r;
      bullScore += closePos * r;
    }
    return Math.round((bullScore / Math.max(1, totalRange)) * 100);
  }, [activePattern, stepIdx]);

  return (
    <div className="space-y-5 my-6">
      {/* Filter & Pattern Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['Semua', '1 Candle', '2 Candle', '3 Candle'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                const list = cat === 'Semua' ? PATTERN_PRESETS : PATTERN_PRESETS.filter((p) => p.category === cat);
                if (list.length > 0 && !list.some((p) => p.id === selectedId)) {
                  setSelectedId(list[0].id);
                }
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === cat
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Menampilkan {filteredPatterns.length} pola interaktif
        </span>
      </div>

      {/* Pattern Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {filteredPatterns.map((p) => {
          const active = p.id === activePattern.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`text-left rounded-lg px-3 py-2.5 border transition-all cursor-pointer ${
                active
                  ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0E223D] dark:border-[#C89B2B]'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
              }`}
            >
              <div className={`text-[11px] ${active ? 'text-[#E5B84B] dark:text-[#0E223D]/80' : 'text-slate-400'}`}>
                {p.category} · {p.bias}
              </div>
              <div className="text-xs font-semibold truncate mt-0.5">{p.name}</div>
            </button>
          );
        })}
      </div>

      {/* Animated Chart + Psychology Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7">
          <AnimatedCandlestickChart
            dataset={{
              id: `pattern-${activePattern.id}`,
              title: activePattern.name,
              subtitle: activePattern.tagline,
              timeframe: `${activePattern.category} · ${activePattern.bias}`,
              candles: activePattern.candles,
            }}
            height={300}
            compact
            autoPlay
            onCandleStepChange={setStepIdx}
          />
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{activePattern.category}</span>
              <span
                className={`font-semibold ${
                  activePattern.bias === 'Bullish'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : activePattern.bias === 'Bearish'
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                Bias: {activePattern.bias}
              </span>
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">{activePattern.name}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{activePattern.psychology}</p>

            {/* Buyer vs Seller Power Bar */}
            <div className="pt-2">
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-emerald-600 dark:text-emerald-400 font-mono-num">
                  Tekanan Pembeli {buyerPressurePct}%
                </span>
                <span className="text-rose-600 dark:text-rose-400 font-mono-num">
                  Penjual {100 - buyerPressurePct}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-rose-500/80 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300 ease-out"
                  style={{ width: `${buyerPressurePct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
            <div>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Konteks Bermakna: </span>
              <span className="text-slate-600 dark:text-slate-400">{activePattern.contextTip}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-2.5 border border-emerald-200/70 dark:border-emerald-800/50">
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">Trigger</div>
                <div className="font-mono-num font-semibold text-slate-900 dark:text-white mt-0.5">
                  {activePattern.triggerPrice}
                </div>
              </div>
              <div className="rounded-lg bg-rose-50 dark:bg-rose-950/30 p-2.5 border border-rose-200/70 dark:border-rose-800/50">
                <div className="text-[11px] text-rose-700 dark:text-rose-300 font-medium">Invalidasi</div>
                <div className="font-mono-num font-semibold text-slate-900 dark:text-white mt-0.5">
                  {activePattern.invalidationPrice}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BAB 8: 5-Pillar Setup Validity Evaluator
// ============================================================================
export const SetupValidatorLab: React.FC = () => {
  const [pillars, setPillars] = useState({
    contextAligned: true,
    keyLocation: true,
    triggerClosed: true,
    timingConfirmed: false,
    riskValid: true,
  });

  const result = useMemo(() => evaluateSetupPillars(pillars), [pillars]);

  const toggle = (key: keyof typeof pillars) => {
    setPillars((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items: { key: keyof typeof pillars; title: string; desc: string; required: boolean }[] = [
    { key: 'contextAligned', title: '1. Konteks / Bias Timeframe Besar', desc: 'Apakah H4/D1 mendukung arah entry (HH–HL untuk buy)?', required: true },
    { key: 'keyLocation', title: '2. Lokasi Level Signifikan', desc: 'Apakah harga berada di support, resistance, atau zona flip (bukan ruang kosong)?', required: true },
    { key: 'triggerClosed', title: '3. Trigger Sudah Close', desc: 'Apakah candle penolakan / breakout sudah resmi menutup?', required: true },
    { key: 'timingConfirmed', title: '4. Timing / Konfirmasi Harga', desc: 'Apakah harga sudah menembus high/low candle trigger?', required: false },
    { key: 'riskValid', title: '5. Risiko Logis & RR ≥ 1:2', desc: 'Apakah SL di titik invalidasi dan target memberi RR minimal 1:2?', required: true },
  ];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">
            Uji Validitas Setup (5 Pilar Gerbang Keputusan)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Centang kondisi setup Anda saat ini. Pilar 1, 2, 3, dan 5 adalah gerbang wajib.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setPillars({
                contextAligned: true,
                keyLocation: true,
                triggerClosed: true,
                timingConfirmed: true,
                riskValid: true,
              })
            }
            className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-pointer"
          >
            Simulasi Kasus 1 (Valid)
          </button>
          <button
            type="button"
            onClick={() =>
              setPillars({
                contextAligned: true,
                keyLocation: false,
                triggerClosed: false,
                timingConfirmed: true,
                riskValid: true,
              })
            }
            className="px-2.5 py-1 text-xs font-medium rounded-md bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 cursor-pointer"
          >
            Simulasi Kasus 4 (Fakeout)
          </button>
        </div>
      </div>

      <div className="space-y-2.5 mb-5">
        {items.map((item) => {
          const checked = pillars[item.key];
          return (
            <label
              key={item.key}
              className={`flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                checked
                  ? 'bg-slate-50 dark:bg-slate-800/80 border-slate-300 dark:border-slate-700'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(item.key)}
                className="mt-0.5 h-4 w-4 accent-[#0E223D] dark:accent-[#C89B2B] cursor-pointer"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.required ? 'Wajib' : 'Penentu Timing'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{item.desc}</p>
              </div>
            </label>
          );
        })}
      </div>

      <div
        className={`rounded-lg p-4 border flex items-start gap-3 ${
          result.verdict === 'INVALID'
            ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            : result.verdict === 'VALID_WAIT_TIMING'
              ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
              : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
        }`}
      >
        {result.verdict === 'INVALID' ? (
          <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
        ) : result.verdict === 'VALID_WAIT_TIMING' ? (
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
        ) : (
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
        )}
        <div>
          <div className="text-sm font-bold">{result.headline}</div>
          <p className="text-xs mt-1 leading-relaxed opacity-90">{result.explanation}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BAB 9: Risk-Reward Breakeven Chart & XAUUSD Position Sizing Calculator
// ============================================================================
export const RiskAndPositionCalculator: React.FC = () => {
  const [balanceUsd, setBalanceUsd] = useState(5000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [slDistanceUsd, setSlDistanceUsd] = useState(12.5);
  const [spreadUsd, setSpreadUsd] = useState(0.3);

  const sizing = useMemo(
    () => calculatePositionSize({ balanceUsd, riskPercent, slDistanceUsd, spreadUsd }),
    [balanceUsd, riskPercent, slDistanceUsd, spreadUsd]
  );

  const rrBenchmarks = [
    { label: '1 : 1', ratio: 1, color: 'bg-rose-500' },
    { label: '1 : 1.5', ratio: 1.5, color: 'bg-amber-500' },
    { label: '1 : 2', ratio: 2, color: 'bg-blue-600' },
    { label: '1 : 3', ratio: 3, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-6 my-6">
      {/* Gambar 9.1 Visual Win Rate Minimum Impas */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
          Win Rate Minimum Agar Impas: 1 ÷ (1 + RR)
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
          Gambar 9.1 — Semakin sehat rasio Risk-Reward, semakin kecil win rate yang dibutuhkan untuk tidak merugi (sebelum biaya spread/komisi).
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-end h-48 pt-4 pb-2 border-b border-slate-200 dark:border-slate-800">
          {rrBenchmarks.map((b) => {
            const wr = calculateBreakevenWinRate(b.ratio);
            return (
              <div key={b.label} className="flex flex-col items-center h-full justify-end">
                <span className="text-xs font-mono-num font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                  {wr.toFixed(1)}%
                </span>
                <div
                  style={{ height: `${Math.max(18, wr * 1.8)}%` }}
                  className={`w-14 sm:w-16 rounded-t-md transition-all duration-500 ${b.color}`}
                />
                <span className="text-xs font-mono-num text-slate-600 dark:text-slate-400 mt-2">{b.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kalkulator Position Sizing */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#C89B2B]" />
            <h4 className="text-base font-semibold text-slate-900 dark:text-white">
              Kalkulator Ukuran Posisi (Position Sizing) XAUUSD
            </h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Kasus 1 (SL 12.5)', sl: 12.5 },
              { label: 'Kasus 2 (SL 9.1)', sl: 9.1 },
              { label: 'Kasus 3 (SL 6.7)', sl: 6.7 },
              { label: 'Kasus 4 (SL 5.1)', sl: 5.1 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setBalanceUsd(5000);
                  setRiskPercent(1);
                  setSlDistanceUsd(p.sl);
                }}
                className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <div>
            <label htmlFor="ps-balance" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Modal Akun (USD)
            </label>
            <input
              id="ps-balance"
              type="number"
              min={100}
              step={100}
              value={balanceUsd}
              onChange={(e) => setBalanceUsd(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ps-risk" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Risiko per Trade (%)
            </label>
            <input
              id="ps-risk"
              type="number"
              min={0.1}
              max={10}
              step={0.1}
              value={riskPercent}
              onChange={(e) => setRiskPercent(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ps-sl" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Jarak SL (dolar)
            </label>
            <input
              id="ps-sl"
              type="number"
              min={0.5}
              step={0.1}
              value={slDistanceUsd}
              onChange={(e) => setSlDistanceUsd(parseFloat(e.target.value) || 0.5)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ps-spread" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Spread Broker (dolar)
            </label>
            <input
              id="ps-spread"
              type="number"
              min={0}
              step={0.05}
              value={spreadUsd}
              onChange={(e) => setSpreadUsd(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-mono-num text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-lg bg-[#0D1D33] text-white p-4">
          <div>
            <div className="text-[11px] text-slate-400">Lot Hitungan</div>
            <div className="text-lg font-bold font-mono-num" data-testid="ps-raw-lot">
              {sizing.rawLot.toFixed(4)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#E5B84B]">Lot Dibulatkan ke Bawah</div>
            <div className="text-lg font-bold font-mono-num text-[#E5B84B]" data-testid="ps-rounded-lot">
              {sizing.roundedLot.toFixed(2)} lot
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Risiko Aktual (1R)</div>
            <div className="text-lg font-bold font-mono-num text-emerald-400" data-testid="ps-actual-risk">
              USD {sizing.actualRiskUsd.toFixed(1)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Porsi Spread dari 1R</div>
            <div className="text-lg font-bold font-mono-num text-slate-200">
              {sizing.spreadSharePct.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BAB 10.5: Expectancy & R-Multiple Simulator
// ============================================================================
export const ExpectancySimulator: React.FC = () => {
  const [totalTrades, setTotalTrades] = useState(10);
  const [winRatePct, setWinRatePct] = useState(40);
  const [rrRatio, setRrRatio] = useState(2);

  const stats = useMemo(
    () => calculateExpectancyR({ totalTrades, winRatePct, rrRatio }),
    [totalTrades, winRatePct, rrRatio]
  );

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">
            Simulator Expectancy: Mengapa Win Rate 40% Tetap Bisa Profit
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bandingkan hasil 10–30 trade dengan RR 1:2 vs RR 1:1 sesuai contoh Bab 10.5.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setTotalTrades(10);
              setWinRatePct(40);
              setRrRatio(2);
            }}
            className="px-2.5 py-1 text-xs rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-pointer"
          >
            40% @ RR 1:2 (+2R)
          </button>
          <button
            type="button"
            onClick={() => {
              setTotalTrades(10);
              setWinRatePct(40);
              setRrRatio(1);
            }}
            className="px-2.5 py-1 text-xs rounded-md bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 cursor-pointer"
          >
            40% @ RR 1:1 (-2R)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="exp-trades" className="text-slate-600 dark:text-slate-300 font-medium">Jumlah Trade</label>
            <span className="font-mono-num font-bold text-slate-900 dark:text-white">{totalTrades}</span>
          </div>
          <input
            id="exp-trades"
            type="range"
            min={5}
            max={30}
            step={1}
            value={totalTrades}
            onChange={(e) => setTotalTrades(parseInt(e.target.value, 10))}
            className="w-full accent-[#0E223D] dark:accent-[#C89B2B] cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="exp-wr" className="text-slate-600 dark:text-slate-300 font-medium">Win Rate</label>
            <span className="font-mono-num font-bold text-slate-900 dark:text-white">{winRatePct}%</span>
          </div>
          <input
            id="exp-wr"
            type="range"
            min={10}
            max={80}
            step={5}
            value={winRatePct}
            onChange={(e) => setWinRatePct(parseInt(e.target.value, 10))}
            className="w-full accent-[#0E223D] dark:accent-[#C89B2B] cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="exp-rr" className="text-slate-600 dark:text-slate-300 font-medium">Risk-Reward (1 : RR)</label>
            <span className="font-mono-num font-bold text-slate-900 dark:text-white">1 : {rrRatio}</span>
          </div>
          <input
            id="exp-rr"
            type="range"
            min={0.5}
            max={3.5}
            step={0.5}
            value={rrRatio}
            onChange={(e) => setRrRatio(parseFloat(e.target.value))}
            className="w-full accent-[#0E223D] dark:accent-[#C89B2B] cursor-pointer"
          />
        </div>
      </div>

      {/* Animated Trade Blocks */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {Array.from({ length: stats.wins }).map((_, i) => (
          <div
            key={`w-${i}`}
            className="animate-block-pop px-2 py-1 rounded text-[11px] font-mono-num font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            +{rrRatio}R
          </div>
        ))}
        {Array.from({ length: stats.losses }).map((_, i) => (
          <div
            key={`l-${i}`}
            className="animate-block-pop px-2 py-1 rounded text-[11px] font-mono-num font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30"
          >
            -1R
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 p-4 border border-slate-200 dark:border-slate-700">
        <div className="text-xs text-slate-600 dark:text-slate-300 font-mono-num">
          {stats.wins} menang × {rrRatio}R − {stats.losses} kalah × 1R
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Expectancy / Trade</div>
            <div className="text-sm font-bold font-mono-num text-slate-900 dark:text-white">
              {stats.expectancyPerTradeR >= 0 ? '+' : ''}
              {stats.expectancyPerTradeR}R
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Hasil Bersih</div>
            <div
              className={`text-lg font-bold font-mono-num ${
                stats.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {stats.netR >= 0 ? '+' : ''}
              {stats.netR}R
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// BAB 11: Kuis Diagnostik Kesalahan Trader
// ============================================================================
export const ErrorDiagnosticQuiz: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 my-6 space-y-5">
      <div>
        <h4 className="text-base font-semibold text-slate-900 dark:text-white">
          Latihan Diagnosis: Temukan Kesalahan Trader
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Uji pemahaman Anda sebelum menerapkan di akun demo.
        </p>
      </div>

      {ERROR_QUIZ_ITEMS.map((q, idx) => {
        const chosenId = answers[q.id];
        const chosenOpt = q.options.find((o) => o.id === chosenId);

        return (
          <div key={q.id} className="pt-4 border-t border-slate-200 dark:border-slate-800 first:border-t-0 first:pt-0">
            <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B] mb-1">
              Skenario {idx + 1}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 mb-2 leading-relaxed">{q.scenario}</p>
            <div className="text-sm font-semibold text-slate-900 dark:text-white mb-3">{q.question}</div>

            <div className="space-y-2">
              {q.options.map((opt) => {
                const isSelected = chosenId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? opt.isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200 font-medium'
                          : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200 font-medium'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {chosenOpt && (
              <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg p-3">
                {chosenOpt.feedback}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// BAB 12: Checklist Pra-Entry & Jurnal Trading Interaktif (localStorage)
// ============================================================================
export interface JournalEntry {
  id: string;
  date: string;
  direction: 'BUY' | 'SELL';
  bias: string;
  trigger: string;
  entry: string;
  sl: string;
  tp: string;
  rr: string;
  resultR: number;
  note: string;
}

const DEFAULT_JOURNAL: JournalEntry[] = [
  {
    id: 'j1',
    date: 'Kasus 1 · London',
    direction: 'BUY',
    bias: 'HH–HL (Breakout 2400)',
    trigger: 'Pin bar bullish zona 2398–2402',
    entry: '2407.4',
    sl: '2394.9',
    tp: '2432.4',
    rr: '1 : 2.0',
    resultR: 2,
    note: 'Eksekusi disiplin sesuai 5 pilar.',
  },
  {
    id: 'j2',
    date: 'Kasus 2 · New York',
    direction: 'SELL',
    bias: 'LH–LL (Breakdown 2461.5)',
    trigger: 'Bearish engulfing zona 2460–2463.5',
    entry: '2454.9',
    sl: '2464.0',
    tp: '2436.7',
    rr: '1 : 2.0',
    resultR: 2,
    note: 'Retest dari bawah tertahan sempurna.',
  },
  {
    id: 'j3',
    date: 'Kasus 3 · Asia/London',
    direction: 'BUY',
    bias: 'Sideways 2410–2430',
    trigger: 'Bullish engulfing di support 2410',
    entry: '2415.7',
    sl: '2409.0',
    tp: '2429.1',
    rr: '1 : 2.0',
    resultR: 2,
    note: 'TP dipasang 0.9 sebelum resistance 2430.',
  },
];

const CHECKLIST_STORAGE_KEY = 'xauusd_ebook_checklist_v1';
const JOURNAL_STORAGE_KEY = 'xauusd_ebook_journal_v1';

const PRE_ENTRY_ITEMS = [
  'Bias timeframe besar sudah ditentukan (naik / turun / sideways).',
  'Level atau zona penting sudah ditandai dan harga berada di dekatnya.',
  'Ada pola/trigger yang sudah close, dan bukan di tengah ruang kosong.',
  'Entry, SL, TP, dan invalidasi sudah ditulis; RR ≥ 1:2.',
  'Lot dihitung dari risiko (≤ 1% modal) dan jarak SL.',
  'Kalender berita dicek; tidak ada rilis besar yang diabaikan.',
  'Kondisi mental stabil; bukan setelah rangkaian kalah untuk “balas dendam”.',
];

export const ChecklistAndJournalLab: React.FC = () => {
  const [checkedMap, setCheckedMap] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage failure
    }
    return PRE_ENTRY_ITEMS.map(() => false);
  });

  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(JOURNAL_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage failure
    }
    return DEFAULT_JOURNAL;
  });

  const [form, setForm] = useState({
    date: '',
    direction: 'BUY' as 'BUY' | 'SELL',
    bias: '',
    trigger: '',
    entry: '',
    sl: '',
    tp: '',
    rr: '1 : 2.0',
    resultR: '2',
    note: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore
    }
  }, [checkedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const checkedCount = checkedMap.filter(Boolean).length;
  const totalNetR = useMemo(() => entries.reduce((acc, e) => acc + e.resultR, 0), [entries]);
  const winCount = useMemo(() => entries.filter((e) => e.resultR > 0).length, [entries]);
  const winRate = entries.length > 0 ? Math.round((winCount / entries.length) * 100) : 0;

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date.trim() || !form.trigger.trim() || !form.entry.trim() || !form.sl.trim() || !form.tp.trim()) {
      setFormError('Lengkapi Tanggal/Sesi, Level & Trigger, Entry, SL, dan TP terlebih dahulu.');
      return;
    }
    setFormError('');
    const newItem: JournalEntry = {
      id: `j-${Date.now()}`,
      date: form.date.trim(),
      direction: form.direction,
      bias: form.bias.trim() || 'HH–HL',
      trigger: form.trigger.trim(),
      entry: form.entry.trim(),
      sl: form.sl.trim(),
      tp: form.tp.trim(),
      rr: form.rr.trim() || '1 : 2.0',
      resultR: parseFloat(form.resultR) || 0,
      note: form.note.trim() || '-',
    };
    setEntries((prev) => [newItem, ...prev]);
    setForm({
      date: '',
      direction: 'BUY',
      bias: '',
      trigger: '',
      entry: '',
      sl: '',
      tp: '',
      rr: '1 : 2.0',
      resultR: '2',
      note: '',
    });
  };

  return (
    <div className="space-y-6 my-6">
      {/* 12.1 Checklist Interaktif */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-white">
              12.1 Checklist Sebelum Entry (Tersimpan Otomatis)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Terpenuhi: <span className="font-mono-num font-bold">{checkedCount} / 7</span> syarat wajib.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckedMap(PRE_ENTRY_ITEMS.map(() => false))}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Checklist</span>
          </button>
        </div>

        <div className="space-y-2">
          {PRE_ENTRY_ITEMS.map((text, idx) => (
            <label
              key={text}
              className={`flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                checkedMap[idx]
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60'
                  : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
              }`}
            >
              <input
                type="checkbox"
                checked={!!checkedMap[idx]}
                onChange={() =>
                  setCheckedMap((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                }
                className="mt-0.5 h-4 w-4 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 dark:text-slate-200">
                <span className="font-mono-num text-xs text-slate-400 mr-2">{idx + 1}.</span>
                {text}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 12.2 Jurnal Trading Interaktif */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-white">
              12.2 Jurnal Trading XAUUSD Interaktif
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Catat hasil latihan demo Anda dalam satuan R. Data tersimpan otomatis di browser.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono-num bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700">
            <span>Total Trade: <strong>{entries.length}</strong></span>
            <span>Win Rate: <strong>{winRate}%</strong></span>
            <span className={totalNetR >= 0 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-rose-600 dark:text-rose-400 font-bold'}>
              Total: {totalNetR >= 0 ? '+' : ''}{totalNetR.toFixed(1)}R
            </span>
          </div>
        </div>

        {/* Add Trade Form */}
        <form onSubmit={handleAddEntry} className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-5 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70">
          <div>
            <label htmlFor="j-date" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Tanggal / Sesi *
            </label>
            <input
              id="j-date"
              type="text"
              placeholder="Contoh: 14 Des · London"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="j-dir" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Arah
            </label>
            <select
              id="j-dir"
              value={form.direction}
              onChange={(e) => setForm({ ...form, direction: e.target.value as 'BUY' | 'SELL' })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
            >
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </div>
          <div>
            <label htmlFor="j-bias" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Bias
            </label>
            <input
              id="j-bias"
              type="text"
              placeholder="H4 HH–HL"
              value={form.bias}
              onChange={(e) => setForm({ ...form, bias: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="j-trigger" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Level & Trigger *
            </label>
            <input
              id="j-trigger"
              type="text"
              placeholder="Pin bar di zona flip"
              value={form.trigger}
              onChange={(e) => setForm({ ...form, trigger: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="j-entry" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Entry *
            </label>
            <input
              id="j-entry"
              type="text"
              placeholder="2407.4"
              value={form.entry}
              onChange={(e) => setForm({ ...form, entry: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="j-sl" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              SL *
            </label>
            <input
              id="j-sl"
              type="text"
              placeholder="2394.9"
              value={form.sl}
              onChange={(e) => setForm({ ...form, sl: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="j-tp" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              TP *
            </label>
            <input
              id="j-tp"
              type="text"
              placeholder="2432.4"
              value={form.tp}
              onChange={(e) => setForm({ ...form, tp: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="j-res" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Hasil (R)
            </label>
            <input
              id="j-res"
              type="number"
              step="0.5"
              value={form.resultR}
              onChange={(e) => setForm({ ...form, resultR: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="j-note" className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Catatan Emosi & Evaluasi
            </label>
            <input
              id="j-note"
              type="text"
              placeholder="Tenang, menunggu candle trigger close."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold bg-[#0E223D] text-white hover:bg-[#17355d] dark:bg-[#C89B2B] dark:text-[#0E223D] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Catat Trade</span>
            </button>
          </div>

          {formError && (
            <div className="sm:col-span-4 text-xs text-rose-600 dark:text-rose-400">{formError}</div>
          )}
        </form>

        {/* Journal Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-medium">Tanggal / Sesi</th>
                <th className="py-2 pr-3 font-medium">Arah</th>
                <th className="py-2 pr-3 font-medium">Level & Trigger</th>
                <th className="py-2 pr-3 font-medium font-mono-num">Entry / SL / TP</th>
                <th className="py-2 pr-3 font-medium font-mono-num">Hasil (R)</th>
                <th className="py-2 pr-3 font-medium">Catatan</th>
                <th className="py-2 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((row) => (
                <tr key={row.id} className="border-b border-slate-100 dark:border-slate-800/70">
                  <td className="py-2.5 pr-3 text-slate-800 dark:text-slate-200 font-medium">{row.date}</td>
                  <td className="py-2.5 pr-3 font-mono-num font-semibold">
                    <span className={row.direction === 'BUY' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                      {row.direction}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{row.trigger}</td>
                  <td className="py-2.5 pr-3 font-mono-num text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {row.entry} / {row.sl} / {row.tp}
                  </td>
                  <td className="py-2.5 pr-3 font-mono-num font-bold">
                    <span className={row.resultR >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                      {row.resultR >= 0 ? '+' : ''}
                      {row.resultR}R
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-400">{row.note}</td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEntries((prev) => prev.filter((item) => item.id !== row.id))}
                      aria-label={`Hapus catatan ${row.date}`}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {entries.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-500 dark:text-slate-400">
                    Belum ada catatan jurnal. Tambahkan hasil trade demo Anda di atas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LAMPIRAN: Glosarium Interaktif dengan Pencarian
// ============================================================================
export const GlossaryExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');

  const categories = ['Semua', 'Struktur Pasar', 'Anatomi Candle', 'Setup & Level', 'Manajemen Risiko', 'Fundamental'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const catOk = category === 'Semua' || item.category === category;
      const textOk = !q || item.term.toLowerCase().includes(q) || item.meaning.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, category]);

  return (
    <div className="space-y-4 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari istilah (mis. BOS, Flip, Fakeout)..."
            aria-label="Cari istilah glosarium"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#0E223D] text-white dark:bg-[#C89B2B] dark:text-[#0E223D]'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((item) => (
          <div
            key={item.term}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-sm font-bold text-slate-900 dark:text-white">{item.term}</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">{item.category}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.meaning}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="md:col-span-2 text-center py-8 text-sm text-slate-500 dark:text-slate-400">
            Istilah "{query}" tidak ditemukan di glosarium.
          </div>
        )}
      </div>
    </div>
  );
};
