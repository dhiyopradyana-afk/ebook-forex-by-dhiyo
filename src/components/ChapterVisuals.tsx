import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scale,
  TrendingDown,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { ChartDataset } from '../data/chartDatasets';
import { AnimatedCandlestickChart } from './AnimatedCandlestickChart';

/* ============================================================================
 * 1. BAB 1.2 — VISUAL PENGARUH FUNDAMENTAL (TARIK-MENARIK BUYER vs SELLER)
 * ============================================================================ */

interface FundamentalScenario {
  id: string;
  label: string;
  driver: string;
  tiltDeg: number; // negative = bearish gold, positive = bullish gold
  buyerForce: number;
  sellerForce: number;
  reactionLabel: string;
  reactionType: 'bull' | 'bear';
  explanation: string;
}

const FUNDAMENTAL_SCENARIOS: FundamentalScenario[] = [
  {
    id: 'dxy-up',
    label: 'DXY Menguat Tajam',
    driver: 'Indeks Dolar AS naik menembus resistance',
    tiltDeg: -10,
    buyerForce: 28,
    sellerForce: 72,
    reactionLabel: 'XAUUSD Cenderung Tertekan Turun',
    reactionType: 'bear',
    explanation:
      'Karena emas dihargai dalam USD, dolar yang mahal membuat pemegang mata uang non-AS menahan pembelian dan memicu aksi jual jangka pendek.',
  },
  {
    id: 'yield-up',
    label: 'Yield Obligasi Naik',
    driver: 'Imbal hasil riil US Treasury 10-tahun menguat',
    tiltDeg: -8,
    buyerForce: 34,
    sellerForce: 66,
    reactionLabel: 'Biaya Peluang Emas Naik → Tekanan Jual',
    reactionType: 'bear',
    explanation:
      'Emas tidak membayar bunga. Ketika obligasi pemerintah AS menawarkan imbal hasil riil lebih tinggi, sebagian modal berpindah dari emas ke obligasi.',
  },
  {
    id: 'fed-dovish',
    label: 'The Fed Dovish',
    driver: 'Sinyal pemangkasan suku bunga dalam konferensi FOMC',
    tiltDeg: 11,
    buyerForce: 78,
    sellerForce: 22,
    reactionLabel: 'XAUUSD Impulsif Menguat (Reli Bullish)',
    reactionType: 'bull',
    explanation:
      'Ekspektasi penurunan suku bunga melemahkan daya tarik dolar dan imbal hasil obligasi, mendorong aliran modal masuk ke XAUUSD.',
  },
  {
    id: 'risk-off',
    label: 'Ketegangan Geopolitik',
    driver: 'Sentimen Risk-Off & pencarian aset aman (Safe Haven)',
    tiltDeg: 12,
    buyerForce: 82,
    sellerForce: 18,
    reactionLabel: 'Lonjakan Safe Haven Sangat Cepat',
    reactionType: 'bull',
    explanation:
      'Saat ketidakpastian global melonjak, institusi bergegas memarkir dana di emas. Namun lonjakan ini bisa berbalik cepat begitu ketegangan mereda.',
  },
  {
    id: 'cpi-cool',
    label: 'CPI Lebih Rendah',
    driver: 'Data inflasi AS di bawah ekspektasi konsensus',
    tiltDeg: 9,
    buyerForce: 71,
    sellerForce: 29,
    reactionLabel: 'Dolar Melemah → Dorongan Bullish Emas',
    reactionType: 'bull',
    explanation:
      'Inflasi yang melandai membuka ruang bagi The Fed untuk melonggarkan kebijakan moneter, memicu candle ekspansi bullish pada XAUUSD.',
  },
];

export const FundamentalBalanceVisual: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('fed-dovish');
  const scenario = FUNDAMENTAL_SCENARIOS.find((s) => s.id === selectedId) ?? FUNDAMENTAL_SCENARIOS[0];
  const isBull = scenario.reactionType === 'bull';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">VISUALISASI FUNDAMENTAL</div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Simulasi Tarik-Menarik Pembeli vs Penjual XAUUSD
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Scale className="w-4 h-4 text-[#C89B2B]" />
          Klik skenario di bawah untuk melihat reaksi pasar
        </span>
      </div>

      {/* Driver selector buttons */}
      <div className="flex flex-wrap gap-2">
        {FUNDAMENTAL_SCENARIOS.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                  : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Visual Balance Scale + Mini Candle Reaction */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8 rounded-xl bg-[#0D1D33] border border-slate-800 p-4 text-slate-100 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-400">{scenario.driver}</span>
            <span className={`font-semibold ${isBull ? 'text-emerald-400' : 'text-rose-400'}`}>
              {scenario.reactionLabel}
            </span>
          </div>

          <svg viewBox="0 0 520 155" className="w-full h-auto my-2" role="img" aria-label="Visual timbangan kekuatan pembeli dan penjual">
            {/* Fulcrum base */}
            <polygon points="246,138 274,138 260,104" fill="#334155" />
            <rect x="215" y="138" width="90" height="6" rx="3" fill="#475569" />

            {/* Tilting Beam */}
            <g
              style={{
                transform: `rotate(${scenario.tiltDeg}deg)`,
                transformOrigin: '260px 104px',
                transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <line x1="70" y1="104" x2="450" y2="104" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <circle cx="260" cy="104" r="6" fill="#E5B84B" />

              {/* Left Pan: Seller */}
              <line x1="90" y1="104" x2="90" y2="66" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
              <rect x="44" y="34" width="92" height="34" rx="6" fill="rgba(239, 68, 68, 0.18)" stroke="#EF4444" strokeWidth="1.5" />
              <text x="90" y="48" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">
                PENJUAL
              </text>
              <text x="90" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {scenario.sellerForce}%
              </text>

              {/* Right Pan: Buyer */}
              <line x1="430" y1="104" x2="430" y2="66" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
              <rect x="384" y="34" width="92" height="34" rx="6" fill="rgba(16, 185, 129, 0.18)" stroke="#10B981" strokeWidth="1.5" />
              <text x="430" y="48" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">
                PEMBELI
              </text>
              <text x="430" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {scenario.buyerForce}%
              </text>
            </g>
          </svg>

          {/* Horizontal Pressure Bar */}
          <div className="space-y-1">
            <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden flex">
              <div
                className="bg-rose-500 transition-all duration-500"
                style={{ width: `${scenario.sellerForce}%` }}
              />
              <div
                className="bg-emerald-500 transition-all duration-500"
                style={{ width: `${scenario.buyerForce}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono-num text-slate-400">
              <span>Tekanan Jual {scenario.sellerForce}%</span>
              <span>Tekanan Beli {scenario.buyerForce}%</span>
            </div>
          </div>
        </div>

        {/* Sample Reaction Candle + Note */}
        <div className="lg:col-span-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-16 h-24 rounded-lg bg-[#0D1D33] border border-slate-700 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 60 90" className="w-12 h-20">
                <line
                  x1="30"
                  y1="10"
                  x2="30"
                  y2="80"
                  stroke={isBull ? '#10B981' : '#EF4444'}
                  strokeWidth="2.2"
                />
                <rect
                  x="20"
                  y={isBull ? 18 : 22}
                  width="20"
                  height="48"
                  rx="2"
                  fill={isBull ? '#10B981' : '#EF4444'}
                  style={{ transition: 'all 350ms ease' }}
                />
              </svg>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Bentuk Reaksi Candle</div>
              <div className={`text-sm font-bold flex items-center gap-1 mt-0.5 ${isBull ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {isBull ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{isBull ? 'Bullish Impulsif' : 'Bearish Impulsif'}</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{scenario.explanation}</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. BAB 2.5 — VISUAL MULTI-TIMEFRAME: 4 CANDLE H1 = 1 CANDLE H4
 * ============================================================================ */

interface MtfScenario {
  id: 'marubozu' | 'wick-trap';
  title: string;
  subtitle: string;
  h1Candles: { label: string; open: number; high: number; low: number; close: number; note: string }[];
}

const MTF_SCENARIOS: MtfScenario[] = [
  {
    id: 'wick-trap',
    title: 'Jebakan Wick: Breakout Palsu Menjadi Pin Bar Bearish',
    subtitle: 'Lihat bagaimana 2 jam pertama terlihat bullish kuat, tetapi jam ke-3 dan ke-4 membalikkan seluruh harga sebelum H4 close!',
    h1Candles: [
      { label: 'H1 #1', open: 2410, high: 2417, low: 2409, close: 2416, note: 'Jam 1: Pembeli mendorong naik dari 2410 ke 2416.' },
      { label: 'H1 #2', open: 2416, high: 2423, low: 2415, close: 2422, note: 'Jam 2: Harga tampak menembus resistance — trader FOMO ikut Buy!' },
      { label: 'H1 #3', open: 2422, high: 2424, low: 2412, close: 2413, note: 'Jam 3: Penjual masuk deras di puncak 2424 dan menekan kembali.' },
      { label: 'H1 #4', open: 2413, high: 2414, low: 2405, close: 2407, note: 'Jam 4 (H4 Close): H4 berakhir sebagai Pin Bar Bearish ber-wick panjang!' },
    ],
  },
  {
    id: 'marubozu',
    title: 'Ekspansi Sehat: 4 Candle H1 Membentuk Marubozu H4',
    subtitle: 'Empat jam berturut-turut pembeli menjaga harga tetap tinggi hingga penutupan candle H4.',
    h1Candles: [
      { label: 'H1 #1', open: 2404, high: 2409, low: 2403, close: 2408, note: 'Jam 1: Dorongan awal memantul dari zona support 2403.' },
      { label: 'H1 #2', open: 2408, high: 2414, low: 2407, close: 2413, note: 'Jam 2: Kenaikan berlanjut konsisten tanpa perlawanan berarti.' },
      { label: 'H1 #3', open: 2413, high: 2419, low: 2412, close: 2418, note: 'Jam 3: Konsolidasi kecil lalu menembus level 2418.' },
      { label: 'H1 #4', open: 2418, high: 2424, low: 2417, close: 2423, note: 'Jam 4 (H4 Close): Terbentuk Marubozu Bullish H4 — konfirmasi valid!' },
    ],
  },
];

export const MultiTimeframeCandleVisual: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<'wick-trap' | 'marubozu'>('wick-trap');
  const [step, setStep] = useState<number>(4); // 1 to 4
  const [playing, setPlaying] = useState<boolean>(false);

  const scenario = MTF_SCENARIOS.find((s) => s.id === scenarioId) ?? MTF_SCENARIOS[0];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= 4) {
          setPlaying(false);
          return 4;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [playing]);

  const activeH1 = scenario.h1Candles.slice(0, step);
  const compositeH4 = useMemo(() => {
    const first = activeH1[0];
    const last = activeH1[activeH1.length - 1];
    const high = Math.max(...activeH1.map((c) => c.high));
    const low = Math.min(...activeH1.map((c) => c.low));
    return { open: first.open, high, low, close: last.close };
  }, [activeH1]);

  const yMin = 2400;
  const yMax = 2427;
  const priceToY = (p: number) => 20 + ((yMax - p) / (yMax - yMin)) * 170;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">VISUAL MULTI-TIMEFRAME</div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Bagaimana 4 Candle H1 Membentuk 1 Candle H4
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {MTF_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setScenarioId(sc.id);
                setPlaying(false);
                setStep(1);
                setTimeout(() => setPlaying(true), 60);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                scenarioId === sc.id
                  ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {sc.id === 'wick-trap' ? 'Jebakan Wick (Pin Bar)' : 'Ekspansi Marubozu'}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{scenario.subtitle}</p>

      <div className="rounded-xl bg-[#0D1D33] border border-slate-800 overflow-hidden text-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: 4 x H1 */}
          <div className="md:col-span-8 p-4 border-b md:border-b-0 md:border-r border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-semibold text-slate-200">Rincian 4 Candle Timeframe H1</span>
              <span className="font-mono-num">Progress: {step} / 4 Jam</span>
            </div>
            <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="4 candle H1">
              {[2405, 2410, 2415, 2420, 2425].map((lv) => {
                const y = priceToY(lv);
                return (
                  <g key={lv}>
                    <line x1="20" y1={y} x2="375" y2={y} stroke="rgba(148,163,184,0.14)" />
                    <text x="380" y={y + 3} fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                      {lv}
                    </text>
                  </g>
                );
              })}

              {scenario.h1Candles.map((c, idx) => {
                const visible = idx < step;
                const x = 75 + idx * 80;
                const isBull = c.close >= c.open;
                const color = isBull ? '#10B981' : '#EF4444';
                const yH = priceToY(c.high);
                const yL = priceToY(c.low);
                const yO = priceToY(c.open);
                const yC = priceToY(c.close);

                return (
                  <g key={c.label} style={{ opacity: visible ? 1 : 0.14, transition: 'opacity 300ms ease' }}>
                    <line x1={x} y1={yH} x2={x} y2={yL} stroke={color} strokeWidth="2.5" strokeLinecap="round" />
                    <rect
                      x={x - 14}
                      y={Math.min(yO, yC)}
                      width="28"
                      height={Math.max(3, Math.abs(yC - yO))}
                      rx="2"
                      fill={color}
                    />
                    <text x={x} y="203" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="DM Sans, sans-serif">
                      {c.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: 1 x Composite H4 */}
          <div className="md:col-span-4 p-4 bg-[#091627] flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#E5B84B]">Hasil Gabungan 1 Candle H4</span>
              <span className="font-mono-num text-slate-400">
                {step < 4 ? 'Belum Close' : 'Sudah Close'}
              </span>
            </div>

            <svg viewBox="0 0 200 210" className="w-full h-auto" role="img" aria-label="1 candle H4 hasil gabungan">
              {[2405, 2410, 2415, 2420, 2425].map((lv) => {
                const y = priceToY(lv);
                return <line key={lv} x1="20" y1={y} x2="180" y2={y} stroke="rgba(148,163,184,0.12)" />;
              })}
              {(() => {
                const isBull = compositeH4.close >= compositeH4.open;
                const color = isBull ? '#10B981' : '#EF4444';
                const yH = priceToY(compositeH4.high);
                const yL = priceToY(compositeH4.low);
                const yO = priceToY(compositeH4.open);
                const yC = priceToY(compositeH4.close);
                return (
                  <g>
                    <line
                      x1="100"
                      y1={yH}
                      x2="100"
                      y2={yL}
                      stroke={color}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      style={{ transition: 'all 350ms ease' }}
                    />
                    <rect
                      x="74"
                      y={Math.min(yO, yC)}
                      width="52"
                      height={Math.max(4, Math.abs(yC - yO))}
                      rx="3"
                      fill={color}
                      style={{ transition: 'all 350ms ease' }}
                    />
                    <text x="100" y="203" textAnchor="middle" fill="#E5B84B" fontSize="11" fontWeight="700">
                      H4 ({compositeH4.open} → {compositeH4.close})
                    </text>
                  </g>
                );
              })()}
            </svg>

            <div className="rounded-lg bg-[#122642] border border-slate-700/70 p-2.5 text-xs text-slate-200 leading-relaxed">
              {scenario.h1Candles[step - 1].note}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="px-4 py-2.5 bg-[#0A1729] border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (playing) {
                  setPlaying(false);
                } else {
                  if (step >= 4) setStep(1);
                  setPlaying(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C89B2B] text-[#0A1729] hover:bg-[#dfb03b] cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Jeda' : step >= 4 ? 'Putar Ulang H4' : 'Putar'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(1);
              }}
              className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 cursor-pointer"
              aria-label="Reset jam ke-1"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((jam) => (
              <button
                key={jam}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(jam);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-mono-num cursor-pointer transition-colors ${
                  step === jam ? 'bg-slate-200 text-[#0A1729] font-bold' : 'bg-[#132642] text-slate-300 hover:text-white'
                }`}
              >
                Jam {jam}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. BAB 4 — VISUAL STRUKTUR PASAR (FRAKTAL, BOS, CHOCH, CONFLUENCE)
 * ============================================================================ */

const BOS_STRUCTURE_DATASET: ChartDataset = {
  id: 'vis-bos-struct',
  title: 'Visual Break of Structure (BOS) Bullish',
  subtitle: 'Close candle di atas HH1 mengonfirmasi BOS — pembeli menerima harga lebih tinggi.',
  timeframe: 'H1 Simulasi',
  yDomain: [2388, 2436],
  levels: [
    { id: 'hh1-lvl', label: 'Level HH1 (Ditembus = BOS)', price: 2412.0, color: 'blue', dashed: true, startIndex: 2 },
    { id: 'hl1-lvl', label: 'HL1 (Batas Invalidasi)', price: 2401.0, color: 'crimson', dashed: true, startIndex: 4 },
  ],
  trendLines: [
    {
      id: 'bos-zigzag',
      color: 'emerald',
      points: [
        { index: 0, price: 2392 },
        { index: 2, price: 2412 },
        { index: 4, price: 2401 },
        { index: 7, price: 2425 },
        { index: 9, price: 2414 },
        { index: 11, price: 2433 },
      ],
    },
  ],
  callouts: [
    { candleIndex: 2, title: 'HH1', detail: 'Puncak swing pertama.', tone: 'blue', position: 'top' },
    { candleIndex: 4, title: 'HL1', detail: 'Lembah lebih tinggi.', tone: 'gold', position: 'bottom' },
    { candleIndex: 6, title: 'BOS!', detail: 'Close tegas menembus HH1.', tone: 'emerald', position: 'top' },
    { candleIndex: 9, title: 'HL2', detail: 'Retest area ex-HH1.', tone: 'gold', position: 'bottom' },
    { candleIndex: 11, title: 'HH2', detail: 'Puncak baru.', tone: 'emerald', position: 'top' },
  ],
  candles: [
    { id: 'bs1', open: 2392.0, high: 2399.5, low: 2391.2, close: 2398.8 },
    { id: 'bs2', open: 2398.8, high: 2407.0, low: 2398.2, close: 2406.4 },
    { id: 'bs3', open: 2406.4, high: 2412.0, low: 2405.8, close: 2410.5 },
    { id: 'bs4', open: 2410.5, high: 2411.0, low: 2404.0, close: 2405.0 },
    { id: 'bs5', open: 2405.0, high: 2405.6, low: 2401.0, close: 2403.5 },
    { id: 'bs6', open: 2403.5, high: 2411.5, low: 2403.0, close: 2410.8 },
    { id: 'bs7', open: 2410.8, high: 2419.0, low: 2410.2, close: 2418.2, highlight: 'bull', annotation: 'BOS: Close di atas 2412.0 mengonfirmasi tren naik!' },
    { id: 'bs8', open: 2418.2, high: 2425.0, low: 2417.6, close: 2424.0 },
    { id: 'bs9', open: 2424.0, high: 2424.4, low: 2417.2, close: 2418.0 },
    { id: 'bs10', open: 2418.0, high: 2418.6, low: 2413.5, close: 2416.8, highlight: 'trigger', annotation: 'HL2 terbentuk di atas ex-HH1 (Flip).' },
    { id: 'bs11', open: 2416.8, high: 2426.4, low: 2416.2, close: 2425.6 },
    { id: 'bs12', open: 2425.6, high: 2433.5, low: 2425.0, close: 2432.6, highlight: 'bull' },
  ],
};

const CHOCH_STRUCTURE_DATASET: ChartDataset = {
  id: 'vis-choch-struct',
  title: 'Visual Change of Character (CHoCH) & Invalidasi Tren',
  subtitle: 'Gagal membuat HH baru lalu close menembus HL terakhir menandai struktur naik patah.',
  timeframe: 'H1 Simulasi',
  yDomain: [2392, 2436],
  levels: [
    { id: 'choch-hl', label: 'Batas HL Terakhir (CHoCH di Bawah 2411.0)', price: 2411.0, color: 'crimson', dashed: true, startIndex: 3 },
  ],
  trendLines: [
    {
      id: 'choch-zz',
      color: 'crimson',
      points: [
        { index: 0, price: 2398 },
        { index: 2, price: 2428 },
        { index: 4, price: 2411 },
        { index: 6, price: 2422 },
        { index: 9, price: 2396 },
      ],
    },
  ],
  callouts: [
    { candleIndex: 2, title: 'HH', detail: 'Puncak tertinggi 2428.', tone: 'blue', position: 'top' },
    { candleIndex: 4, title: 'HL', detail: 'Lembah pengaman 2411.', tone: 'gold', position: 'bottom' },
    { candleIndex: 6, title: 'LH (Gagal HH)', detail: 'Kenaikan melemah di 2422.', tone: 'crimson', position: 'top' },
    { candleIndex: 8, title: 'CHoCH!', detail: 'Close tembus HL 2411.', tone: 'crimson', position: 'bottom' },
  ],
  candles: [
    { id: 'cc1', open: 2398.0, high: 2409.0, low: 2397.4, close: 2408.2 },
    { id: 'cc2', open: 2408.2, high: 2420.4, low: 2407.6, close: 2419.6 },
    { id: 'cc3', open: 2419.6, high: 2428.0, low: 2418.8, close: 2426.4 },
    { id: 'cc4', open: 2426.4, high: 2427.0, low: 2416.2, close: 2417.0 },
    { id: 'cc5', open: 2417.0, high: 2417.6, low: 2411.0, close: 2413.4 },
    { id: 'cc6', open: 2413.4, high: 2420.5, low: 2412.8, close: 2419.8 },
    { id: 'cc7', open: 2419.8, high: 2422.4, low: 2415.0, close: 2416.2, highlight: 'neutral', annotation: 'Lower High: pembeli gagal menembus puncak 2428.' },
    { id: 'cc8', open: 2416.2, high: 2416.8, low: 2411.4, close: 2412.2 },
    { id: 'cc9', open: 2412.2, high: 2412.8, low: 2403.5, close: 2404.2, highlight: 'trigger', annotation: 'CHoCH! Close di bawah HL 2411 membatalkan tren naik.' },
    { id: 'cc10', open: 2404.2, high: 2404.8, low: 2396.0, close: 2396.8, highlight: 'bear' },
    { id: 'cc11', open: 2396.8, high: 2403.5, low: 2396.2, close: 2402.0 },
    { id: 'cc12', open: 2402.0, high: 2402.4, low: 2394.0, close: 2394.8, highlight: 'bear' },
  ],
};

export const MarketStructureVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'fractal' | 'bos' | 'choch' | 'confluence'>('fractal');
  const [fractalType, setFractalType] = useState<'sh' | 'sl'>('sh');
  const [layers, setLayers] = useState({ round: true, flip: true, asia: true });

  const activeLayerCount = Number(layers.round) + Number(layers.flip) + Number(layers.asia);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">LABORATORIUM VISUAL BAB 4</div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Peta Visual Struktur Pasar &amp; Confluence
          </h2>
        </div>
      </div>

      {/* Sub-topic tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'fractal', label: '1. Fraktal Swing High / Low' },
          { id: 'bos', label: '2. Break of Structure (BOS)' },
          { id: 'choch', label: '3. Change of Character (CHoCH)' },
          { id: 'confluence', label: '4. Confluence & Psikologis' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              tab === t.id
                ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab 1: 3-Candle Fractal */}
      {tab === 'fractal' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Syarat objektif menentukan puncak (<strong>Swing High</strong>) dan lembah (<strong>Swing Low</strong>) menggunakan aturan fraktal 3 candle.
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setFractalType('sh')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  fractalType === 'sh'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Swing High
              </button>
              <button
                type="button"
                onClick={() => setFractalType('sl')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  fractalType === 'sl'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Swing Low
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[#0D1D33] border border-slate-800 p-4 text-slate-100">
            <svg viewBox="0 0 640 230" className="w-full h-auto" role="img" aria-label="Diagram fraktal 3 candle">
              {fractalType === 'sh' ? (
                <>
                  {/* Peak guideline */}
                  <line x1="120" y1="42" x2="520" y2="42" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="5 4" />
                  <text x="530" y="46" fill="#FBBF24" fontSize="11" fontWeight="700">
                    High Tertinggi
                  </text>

                  {/* Candle 1 (Left) */}
                  <line x1="180" y1="82" x2="180" y2="165" stroke="#10B981" strokeWidth="3" />
                  <rect x="160" y="96" width="40" height="52" rx="3" fill="#10B981" />
                  <text x="180" y="192" textAnchor="middle" fill="#94A3B8" fontSize="12">
                    Candle Kiri
                  </text>
                  <text x="180" y="208" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    H: 2421.0
                  </text>

                  {/* Candle 2 (Center Peak) */}
                  <rect x="280" y="34" width="80" height="145" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#F59E0B" strokeDasharray="4 3" />
                  <line x1="320" y1="42" x2="320" y2="148" stroke="#10B981" strokeWidth="3" />
                  <rect x="300" y="72" width="40" height="54" rx="3" fill="#10B981" />
                  <text x="320" y="25" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="700">
                    SWING HIGH (Puncak)
                  </text>
                  <text x="320" y="192" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="700">
                    Candle Tengah
                  </text>
                  <text x="320" y="208" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    H: 2426.5
                  </text>

                  {/* Candle 3 (Right) */}
                  <line x1="460" y1="86" x2="460" y2="176" stroke="#EF4444" strokeWidth="3" />
                  <rect x="440" y="100" width="40" height="58" rx="3" fill="#EF4444" />
                  <text x="460" y="192" textAnchor="middle" fill="#94A3B8" fontSize="12">
                    Candle Kanan
                  </text>
                  <text x="460" y="208" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    H: 2420.2
                  </text>
                </>
              ) : (
                <>
                  {/* Valley guideline */}
                  <line x1="120" y1="168" x2="520" y2="168" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 4" />
                  <text x="530" y="172" fill="#34D399" fontSize="11" fontWeight="700">
                    Low Terendah
                  </text>

                  {/* Candle 1 (Left) */}
                  <line x1="180" y1="48" x2="180" y2="132" stroke="#EF4444" strokeWidth="3" />
                  <rect x="160" y="64" width="40" height="50" rx="3" fill="#EF4444" />
                  <text x="180" y="195" textAnchor="middle" fill="#94A3B8" fontSize="12">
                    Candle Kiri
                  </text>
                  <text x="180" y="211" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    L: 2404.0
                  </text>

                  {/* Candle 2 (Center Valley) */}
                  <rect x="280" y="38" width="80" height="138" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10B981" strokeDasharray="4 3" />
                  <line x1="320" y1="62" x2="320" y2="168" stroke="#10B981" strokeWidth="3" />
                  <rect x="300" y="88" width="40" height="44" rx="3" fill="#10B981" />
                  <text x="320" y="26" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="700">
                    SWING LOW (Lembah)
                  </text>
                  <text x="320" y="195" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="700">
                    Candle Tengah
                  </text>
                  <text x="320" y="211" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    L: 2398.5
                  </text>

                  {/* Candle 3 (Right) */}
                  <line x1="460" y1="46" x2="460" y2="130" stroke="#10B981" strokeWidth="3" />
                  <rect x="440" y="62" width="40" height="52" rx="3" fill="#10B981" />
                  <text x="460" y="195" textAnchor="middle" fill="#94A3B8" fontSize="12">
                    Candle Kanan
                  </text>
                  <text x="460" y="211" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    L: 2405.2
                  </text>
                </>
              )}
            </svg>
            <div className="mt-2 text-xs text-slate-300 text-center">
              {fractalType === 'sh'
                ? 'Aturan Swing High: High candle tengah (2426.5) harus lebih tinggi daripada High candle kiri (2421.0) DAN candle kanan (2420.2).'
                : 'Aturan Swing Low: Low candle tengah (2398.5) harus lebih rendah daripada Low candle kiri (2404.0) DAN candle kanan (2405.2).'}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: BOS */}
      {tab === 'bos' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <strong>Break of Structure (BOS)</strong> hanya sah bila body candle <em>close</em> melewati puncak Swing High sebelumnya (bukan sekadar sentuhan wick). Putar animasi untuk melihat urutan HH1 → HL1 → BOS → HL2 → HH2.
          </p>
          <AnimatedCandlestickChart dataset={BOS_STRUCTURE_DATASET} height={340} autoPlay />
        </div>
      )}

      {/* Tab 3: CHoCH */}
      {tab === 'choch' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <strong>Change of Character (CHoCH)</strong> adalah sinyal peringatan dini: tren naik gagal mencetak Higher High (terbentuk Lower High), lalu candle close di bawah <strong>HL terakhir</strong>. Di titik ini ide Buy dibatalkan.
          </p>
          <AnimatedCandlestickChart dataset={CHOCH_STRUCTURE_DATASET} height={340} autoPlay />
        </div>
      )}

      {/* Tab 4: Confluence */}
      {tab === 'confluence' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Nyalakan beberapa lapisan di bawah untuk melihat bagaimana bertemunya beberapa alasan teknikal menciptakan area <strong>Confluence</strong> probabilitas tinggi.
            </p>
            <div className="text-xs font-mono-num font-bold text-[#9A7214] dark:text-[#E5B84B]">
              {activeLayerCount} / 3 Lapisan Aktif
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: 'round' as const, label: 'Angka Psikologis 2400.00' },
              { key: 'flip' as const, label: 'Zona Flip Support H4 (2399–2402)' },
              { key: 'asia' as const, label: 'Low Sesi Asia (2399.5)' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setLayers((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  layers[item.key]
                    ? 'bg-emerald-600/15 border-emerald-600/50 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#0D1D33] border border-slate-800 p-4 text-slate-100">
            <svg viewBox="0 0 640 210" className="w-full h-auto" role="img" aria-label="Diagram Confluence XAUUSD">
              {/* Flip Zone */}
              {layers.flip && (
                <g>
                  <rect x="40" y="102" width="520" height="36" fill="rgba(212, 160, 23, 0.2)" stroke="#E5B84B" strokeWidth="1" />
                  <text x="52" y="116" fill="#F5C953" fontSize="10.5" fontWeight="700">
                    ZONA FLIP H4 (2399.0 – 2402.0)
                  </text>
                </g>
              )}

              {/* Round Number 2400 */}
              {layers.round && (
                <g>
                  <line x1="40" y1="126" x2="560" y2="126" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="6 4" />
                  <text x="566" y="129" fill="#38BDF8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
                    2400.0
                  </text>
                </g>
              )}

              {/* Asia Low */}
              {layers.asia && (
                <g>
                  <line x1="40" y1="133" x2="560" y2="133" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="566" y="143" fill="#34D399" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    2399.5
                  </text>
                </g>
              )}

              {/* Price path bouncing on confluence */}
              <path
                d="M 55 150 L 125 96 L 195 72 L 265 100 L 335 128 L 415 80 L 495 45"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2"
              />
              {/* Trigger Pin Bar at Confluence */}
              <line x1="335" y1="106" x2="335" y2="138" stroke="#10B981" strokeWidth="3" />
              <rect x="325" y="108" width="20" height="14" rx="2" fill="#10B981" stroke="#F8FAFC" strokeWidth="1" />

              {activeLayerCount >= 2 && (
                <g>
                  <circle cx="335" cy="126" r="24" fill="none" stroke="#E5B84B" strokeWidth="2" strokeDasharray="4 3" />
                  <text x="335" y="176" textAnchor="middle" fill="#FBBF24" fontSize="11.5" fontWeight="700">
                    {activeLayerCount === 3 ? 'CONFLUENCE KUAT (3 ALASAN BERTEMU)' : 'CONFLUENCE SEDANG (2 ALASAN)'}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      )}
    </section>
  );
};

/* ============================================================================
 * 4. BAB 5 & 6 — VISUAL TREN SEHAT vs TREN MELEMAH
 * ============================================================================ */

export const TrendWaveAndWeaknessVisual: React.FC<{ mode: 'bullish' | 'bearish' }> = ({ mode }) => {
  const [view, setView] = useState<'healthy' | 'weak'>('healthy');
  const isBull = mode === 'bullish';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">
            VISUAL KUALITAS TREN {isBull ? 'BULLISH' : 'BEARISH'}
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Bandingkan Gelombang Tren Sehat vs Tren Melemah
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setView('healthy')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              view === 'healthy'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Tren Sehat</span>
          </button>
          <button
            type="button"
            onClick={() => setView('weak')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              view === 'weak'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Mulai Melemah</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0D1D33] border border-slate-800 p-4 text-slate-100">
        <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label={`Visual tren ${mode}`}>
          {isBull ? (
            view === 'healthy' ? (
              <>
                <path
                  d="M 40 165 L 155 85 L 210 112 L 350 45 L 405 74 L 565 20"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="155" cy="85" r="5" fill="#10B981" />
                <text x="155" y="74" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">HH1</text>
                <circle cx="210" cy="112" r="5" fill="#F59E0B" />
                <text x="210" y="130" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">HL1 (Dangkal)</text>
                <circle cx="350" cy="45" r="5" fill="#10B981" />
                <text x="350" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">HH2 (+Impuls)</text>
                <circle cx="405" cy="74" r="5" fill="#F59E0B" />
                <text x="415" y="92" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">HL2 (Di atas HH1/Zona Flip)</text>
                <text x="100" y="176" fill="#94A3B8" fontSize="11">
                  Dorongan panjang · Koreksi pendek 30–40% · Setiap puncak baru ditembus tegas
                </text>
              </>
            ) : (
              <>
                <path
                  d="M 40 160 L 175 62 L 250 115 L 365 56 L 440 118 L 545 155"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="250" y1="115" x2="575" y2="115" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 4" />
                <text x="530" y="108" textAnchor="end" fill="#FCA5A5" fontSize="10.5">Batas HL1 Patah (CHoCH)</text>
                <circle cx="175" cy="62" r="5" fill="#38BDF8" />
                <text x="175" y="48" textAnchor="middle" fill="#93C5FD" fontSize="11" fontWeight="700">HH1</text>
                <circle cx="365" cy="56" r="5" fill="#F59E0B" />
                <text x="365" y="42" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">Gagal HH Jauh (Wick Panjang)</text>
                <circle cx="440" cy="118" r="5" fill="#EF4444" />
                <text x="440" y="138" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">Tembus HL1</text>
                <text x="100" y="182" fill="#94A3B8" fontSize="11">
                  Impuls memendek · Koreksi makin dalam · Penutupan di bawah HL membatalkan tren naik
                </text>
              </>
            )
          ) : view === 'healthy' ? (
            <>
              <path
                d="M 40 28 L 155 110 L 210 82 L 350 148 L 405 116 L 565 178"
                fill="none"
                stroke="#EF4444"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="155" cy="110" r="5" fill="#EF4444" />
              <text x="155" y="128" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">LL1</text>
              <circle cx="210" cy="82" r="5" fill="#F59E0B" />
              <text x="210" y="70" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">LH1 (Rebound Lemah)</text>
              <circle cx="350" cy="148" r="5" fill="#EF4444" />
              <text x="350" y="166" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">LL2</text>
              <circle cx="405" cy="116" r="5" fill="#F59E0B" />
              <text x="405" y="102" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">LH2</text>
              <text x="115" y="190" fill="#94A3B8" fontSize="11">
                Impuls turun tajam · Rebound kecil ditolak di zona flip · Lower Low terus berlanjut
              </text>
            </>
          ) : (
            <>
              <path
                d="M 40 35 L 175 138 L 250 86 L 365 142 L 440 82 L 545 38"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="250" y1="86" x2="575" y2="86" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="530" y="78" textAnchor="end" fill="#6EE7B7" fontSize="10.5">Batas LH1 Ditembus Naik</text>
              <circle cx="175" cy="138" r="5" fill="#38BDF8" />
              <text x="175" y="156" textAnchor="middle" fill="#93C5FD" fontSize="11" fontWeight="700">LL1</text>
              <circle cx="365" cy="142" r="5" fill="#F59E0B" />
              <text x="365" y="160" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">Gagal LL Jauh (Wick Bawah)</text>
              <circle cx="440" cy="82" r="5" fill="#10B981" />
              <text x="440" y="68" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">Tembus LH1 (CHoCH)</text>
              <text x="105" y="186" fill="#94A3B8" fontSize="11">
                Penurunan kehabisan tenaga · Wick bawah panjang muncul · Close di atas LH mematahkan tren turun
              </text>
            </>
          )}
        </svg>
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. BAB 7 — VISUAL KOMPRESI SEGITIGA + MEASURED MOVE & ANATOMI FAKEOUT
 * ============================================================================ */

export const RangeCompressionAndFakeoutVisual: React.FC = () => {
  const [mode, setMode] = useState<'compression' | 'fakeout'>('compression');

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">VISUALISASI RANGE &amp; BREAKOUT</div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Kompresi Measured Move vs Jebakan Fakeout
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('compression')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'compression'
                ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            Kompresi + Measured Move
          </button>
          <button
            type="button"
            onClick={() => setMode('fakeout')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'fakeout'
                ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            3 Tahap Fakeout
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0D1D33] border border-slate-800 p-4 text-slate-100">
        {mode === 'compression' ? (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label="Visual kompresi segitiga dan measured move">
            {/* Base height H bracket */}
            <line x1="65" y1="90" x2="65" y2="178" stroke="#E5B84B" strokeWidth="2" />
            <line x1="58" y1="90" x2="72" y2="90" stroke="#E5B84B" strokeWidth="2" />
            <line x1="58" y1="178" x2="72" y2="178" stroke="#E5B84B" strokeWidth="2" />
            <text x="52" y="138" textAnchor="end" fill="#F5C953" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              Tinggi H = 20$
            </text>

            {/* Converging triangle lines */}
            <line x1="90" y1="90" x2="365" y2="128" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="90" y1="178" x2="365" y2="142" stroke="#10B981" strokeWidth="2" strokeDasharray="5 4" />

            {/* Price zig-zag compressing then exploding */}
            <path
              d="M 95 174 L 145 98 L 200 163 L 250 112 L 295 148 L 340 126 L 385 102 L 455 96 L 525 32"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="385" cy="102" r="5" fill="#10B981" />
            <text x="385" y="88" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="700">
              Breakout Close
            </text>

            {/* Measured move target */}
            <line x1="548" y1="30" x2="548" y2="118" stroke="#10B981" strokeWidth="2" />
            <line x1="541" y1="30" x2="555" y2="30" stroke="#10B981" strokeWidth="2" />
            <line x1="541" y1="118" x2="555" y2="118" stroke="#10B981" strokeWidth="2" />
            <text x="562" y="74" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              Proyeksi +H (+20$)
            </text>
            <text x="562" y="90" fill="#94A3B8" fontSize="10">
              Target TP ≈ 2480
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 640 215" className="w-full h-auto" role="img" aria-label="Visual 3 tahap terjadinya fakeout">
            {/* Resistance Line */}
            <line x1="40" y1="82" x2="600" y2="82" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 4" />
            <text x="595" y="74" textAnchor="end" fill="#FBBF24" fontSize="10.5" fontWeight="700">
              Resistance Range (2460.0)
            </text>

            {/* Step 1: Approach */}
            <rect x="85" y="102" width="22" height="44" rx="2" fill="#10B981" />
            <line x1="96" y1="90" x2="96" y2="152" stroke="#10B981" strokeWidth="2.5" />

            {/* Step 2: Wick spikes above 2460 then closes below! */}
            <line x1="255" y1="34" x2="255" y2="122" stroke="#EF4444" strokeWidth="3" />
            <rect x="242" y="90" width="26" height="24" rx="2" fill="#EF4444" stroke="#F8FAFC" strokeWidth="1" />
            <circle cx="255" cy="40" r="14" fill="none" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="255" y="22" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">
              1. Wick Tembus → 2. Close Masuk Lagi
            </text>

            {/* Step 3: Sharp reversal */}
            <line x1="415" y1="94" x2="415" y2="165" stroke="#EF4444" strokeWidth="2.5" />
            <rect x="403" y="98" width="24" height="58" rx="2" fill="#EF4444" />
            <line x1="510" y1="145" x2="510" y2="195" stroke="#EF4444" strokeWidth="2.5" />
            <rect x="498" y="150" width="24" height="38" rx="2" fill="#EF4444" />
            <text x="462" y="185" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">
              3. Buyer Terjebak, Harga Jatuh Cepat
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. BAB 9.1 — VISUAL PERBANDINGAN 3 JENIS ENTRY (SL & RR BERBEDA)
 * ============================================================================ */

type EntryTypeMode = 'retest' | 'confirm' | 'breakout';

const ENTRY_MODE_INFO: Record<
  EntryTypeMode,
  { label: string; entryPrice: number; slPrice: number; tpPrice: number; rr: string; pro: string; con: string }
> = {
  retest: {
    label: 'Retest (Limit Order di Zona Flip)',
    entryPrice: 2418.0,
    slPrice: 2411.0,
    tpPrice: 2439.0,
    rr: '1 : 3.0',
    pro: 'Jarak SL sangat rapat (7.0$) sehingga rasio RR optimal (1:3.0).',
    con: 'Risiko harga langsung terbang tanpa menjemput limit order.',
  },
  confirm: {
    label: 'Konfirmasi Close (Tunggu Candle Ditutup)',
    entryPrice: 2423.0,
    slPrice: 2411.0,
    tpPrice: 2439.0,
    rr: '1 : 1.3',
    pro: 'Menghindari sinyal palsu dari wick yang belum selesai.',
    con: 'Harga masuk lebih tinggi sehingga jarak SL melebar (12.0$).',
  },
  breakout: {
    label: 'Breakout (Buy Stop di Atas High)',
    entryPrice: 2425.0,
    slPrice: 2411.0,
    tpPrice: 2439.0,
    rr: '1 : 1.0',
    pro: 'Masuk otomatis hanya jika momentum benar-benar menembus puncak.',
    con: 'Sangat rentan tersapu fakeout & menghasilkan RR paling kecil (1:1.0).',
  },
};

export const EntryTypesVisual: React.FC = () => {
  const [mode, setMode] = useState<EntryTypeMode>('retest');
  const info = ENTRY_MODE_INFO[mode];

  const yMap = (p: number) => 22 + ((2444 - p) / (2444 - 2406)) * 170;
  const yEntry = yMap(info.entryPrice);
  const ySl = yMap(info.slPrice);
  const yTp = yMap(info.tpPrice);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">VISUAL PERBANDINGAN ENTRY</div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Dampak Pemilihan Jenis Entry terhadap Jarak SL dan Risk-Reward
          </h3>
        </div>
        <div className="text-xs font-mono-num font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
          RR: {info.rr}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['retest', 'confirm', 'breakout'] as EntryTypeMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
              mode === k
                ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0B192C] dark:border-[#C89B2B]'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {k === 'retest' ? '1. Retest (Limit)' : k === 'confirm' ? '2. Konfirmasi Close' : '3. Breakout (Stop)'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 rounded-xl bg-[#0D1D33] border border-slate-800 p-3">
          <svg viewBox="0 0 500 215" className="w-full h-auto" role="img" aria-label="Perbandingan posisi entry SL dan TP">
            {/* Zona Flip */}
            <rect x="25" y={yMap(2420)} width="390" height={yMap(2415) - yMap(2420)} fill="rgba(212, 160, 23, 0.18)" />
            <text x="32" y={yMap(2420) - 5} fill="#F5C953" fontSize="10" fontWeight="600">
              Zona Flip 2415–2420
            </text>

            {/* RR Shaded Box */}
            <rect x="220" y={yTp} width="195" height={yEntry - yTp} fill="rgba(16, 185, 129, 0.14)" stroke="rgba(16,185,129,0.4)" />
            <rect x="220" y={yEntry} width="195" height={ySl - yEntry} fill="rgba(239, 68, 68, 0.14)" stroke="rgba(239,68,68,0.4)" />

            {/* Price Curve */}
            <path
              d={`M 35 ${yMap(2410)} L 105 ${yMap(2424)} L 165 ${yMap(2417)} L 210 ${yMap(2418)} L 250 ${yMap(2425)} L 330 ${yMap(2433)} L 400 ${yMap(2440)}`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2.5"
            />

            {/* TP, Entry, SL Lines */}
            <line x1="210" y1={yTp} x2="425" y2={yTp} stroke="#10B981" strokeWidth="1.8" />
            <text x="430" y={yTp + 4} fill="#34D399" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              TP {info.tpPrice.toFixed(1)}
            </text>

            <line x1="210" y1={yEntry} x2="425" y2={yEntry} stroke="#F8FAFC" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="430" y={yEntry + 4} fill="#FFFFFF" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              EN {info.entryPrice.toFixed(1)}
            </text>

            <line x1="210" y1={ySl} x2="425" y2={ySl} stroke="#EF4444" strokeWidth="1.8" />
            <text x="430" y={ySl + 4} fill="#F87171" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              SL {info.slPrice.toFixed(1)}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-xs sm:text-sm">
          <div>
            <div className="font-bold text-slate-900 dark:text-white">{info.label}</div>
            <div className="mt-2 grid grid-cols-3 gap-2 font-mono-num text-xs">
              <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-400">Entry</div>
                <div className="font-bold">{info.entryPrice.toFixed(1)}</div>
              </div>
              <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-400">Risiko SL</div>
                <div className="font-bold text-rose-600 dark:text-rose-400">
                  {(info.entryPrice - info.slPrice).toFixed(1)}$
                </div>
              </div>
              <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-400">Potensi RR</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">{info.rr}</div>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300">
              <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{info.pro}</span>
            </div>
            <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
              <ArrowDownRight className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{info.con}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. BAB 11 — VISUAL 3 KESALAHAN PALING MAHAL TRADER
 * ============================================================================ */

export const MistakeAnatomyVisual: React.FC = () => {
  const cards = [
    {
      title: '1. Mengejar Candle Panjang (FOMO)',
      caption: 'Buy tepat di puncak candle hijau besar saat harga sudah menjauh dari support → SL terlalu lebar, langsung tersapu koreksi.',
      renderSvg: (
        <svg viewBox="0 0 240 120" className="w-full h-auto">
          <rect x="20" y="90" width="200" height="14" fill="rgba(16,185,129,0.2)" />
          <line x1="55" y1="82" x2="55" y2="98" stroke="#10B981" strokeWidth="2" />
          <rect x="49" y="84" width="12" height="10" fill="#10B981" />
          <line x1="90" y1="45" x2="90" y2="85" stroke="#10B981" strokeWidth="2" />
          <rect x="84" y="48" width="12" height="34" fill="#10B981" />
          <line x1="125" y1="16" x2="125" y2="50" stroke="#10B981" strokeWidth="2" />
          <rect x="119" y="18" width="12" height="30" fill="#10B981" />
          <circle cx="125" cy="18" r="7" fill="none" stroke="#EF4444" strokeWidth="2" />
          <text x="140" y="22" fill="#FCA5A5" fontSize="9.5" fontWeight="700">FOMO Buy di Puncak</text>
          <line x1="160" y1="18" x2="160" y2="75" stroke="#EF4444" strokeWidth="2" />
          <rect x="154" y="24" width="12" height="48" fill="#EF4444" />
        </svg>
      ),
    },
    {
      title: '2. Entry di Tengah Range',
      caption: 'Masuk di tengah kotak sideways memberi jarak SL ke tepi bawah sama besarnya dengan TP ke tepi atas (RR ≤ 1:1).',
      renderSvg: (
        <svg viewBox="0 0 240 120" className="w-full h-auto">
          <line x1="20" y1="22" x2="220" y2="22" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="20" y1="98" x2="220" y2="98" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="24" y="16" fill="#FCA5A5" fontSize="9">Resistance</text>
          <text x="24" y="112" fill="#6EE7B7" fontSize="9">Support</text>
          <path d="M 30 96 L 65 25 L 105 94 L 145 58" fill="none" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="145" cy="58" r="6" fill="#F59E0B" />
          <text x="156" y="61" fill="#FBBF24" fontSize="9.5" fontWeight="700">Tengah (RR 1:1)</text>
        </svg>
      ),
    },
    {
      title: '3. Menggeser SL Menjauh',
      caption: 'Ketika harga mendekati Stop Loss, trader menggeser batas rugi makin ke bawah sehingga kerugian -1R membengkak menjadi -4R.',
      renderSvg: (
        <svg viewBox="0 0 240 120" className="w-full h-auto">
          <line x1="20" y1="30" x2="220" y2="30" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="24" y="25" fill="#E2E8F0" fontSize="9">Entry</text>
          <line x1="20" y1="62" x2="220" y2="62" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="24" y="57" fill="#FBBF24" fontSize="9">SL Awal (-1R)</text>
          <line x1="20" y1="102" x2="220" y2="102" stroke="#EF4444" strokeWidth="2" />
          <text x="24" y="96" fill="#FCA5A5" fontSize="9" fontWeight="700">SL Digeser (-4R!)</text>
          <path d="M 55 30 L 95 62 L 155 102" fill="none" stroke="#EF4444" strokeWidth="2.5" />
        </svg>
      ),
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div>
        <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">VISUAL ANATOMI KESALAHAN</div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          3 Kesalahan Eksekusi yang Paling Sering Menguras Akun
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.title} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-800/50 flex flex-col">
            <div className="bg-[#0D1D33] p-3 border-b border-slate-800">{c.renderSvg}</div>
            <div className="p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{c.title}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{c.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
