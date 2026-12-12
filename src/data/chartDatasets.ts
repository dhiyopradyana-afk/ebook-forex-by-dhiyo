import { CandleDatum } from '../utils/tradingMath';

export interface ChartZone {
  id: string;
  label: string;
  min: number;
  max: number;
  color: 'gold' | 'emerald' | 'crimson' | 'navy';
  opacity?: number;
}

export interface ChartLevel {
  id: string;
  label: string;
  price: number;
  color: 'emerald' | 'crimson' | 'gold' | 'blue' | 'slate';
  dashed?: boolean;
  startIndex?: number;
}

export interface ChartSegmentLine {
  id: string;
  points: { index: number; price: number }[];
  color: 'blue' | 'emerald' | 'crimson' | 'gold';
  dashed?: boolean;
}

export interface ChartCallout {
  candleIndex: number;
  title: string;
  detail: string;
  tone: 'emerald' | 'crimson' | 'blue' | 'gold';
  position?: 'top' | 'bottom';
}

export interface ChartRewardRiskBox {
  startIndex: number;
  endIndex: number;
  entry: number;
  sl: number;
  tp: number;
}

export interface ChartDataset {
  id: string;
  title: string;
  subtitle: string;
  timeframe: string;
  candles: CandleDatum[];
  zones?: ChartZone[];
  levels?: ChartLevel[];
  trendLines?: ChartSegmentLine[];
  callouts?: ChartCallout[];
  rrBox?: ChartRewardRiskBox;
  yDomain?: [number, number];
}

export const COVER_HERO_CANDLES: CandleDatum[] = [
  { id: 'h1', open: 2392.0, high: 2394.5, low: 2390.2, close: 2391.0, annotation: 'Sesi Asia dibuka tenang dekat support 2390.' },
  { id: 'h2', open: 2391.0, high: 2393.0, low: 2388.4, close: 2389.2, annotation: 'Tekanan jual menguji area psikologis.' },
  { id: 'h3', open: 2389.2, high: 2390.5, low: 2385.8, close: 2387.0, annotation: 'Harga menyapu likuiditas bawah.' },
  { id: 'h4', open: 2387.0, high: 2389.8, low: 2385.5, close: 2387.4, annotation: 'Doji keseimbangan — penjual mulai kehabisan tenaga.' },
  { id: 'h5', open: 2387.4, high: 2391.0, low: 2386.5, close: 2388.0, annotation: 'Kompresi candle kecil di dasar.' },
  { id: 'h6', open: 2388.0, high: 2389.5, low: 2384.2, close: 2388.6, annotation: 'Pin bar bullish: wick bawah panjang menolak harga rendah!' },
  { id: 'h7', open: 2388.6, high: 2392.0, low: 2387.2, close: 2386.8, annotation: 'Retest minor sebelum dorongan London.' },
  { id: 'h8', open: 2386.8, high: 2391.5, low: 2386.0, close: 2390.8, annotation: 'Bullish engulfing mengambil alih momentum.' },
  { id: 'h9', open: 2390.8, high: 2395.0, low: 2390.0, close: 2394.2, annotation: 'Impuls naik menembus swing minor.' },
  { id: 'h10', open: 2394.2, high: 2396.4, low: 2391.5, close: 2392.4, annotation: 'Pullback sehat dengan body kecil.' },
  { id: 'h11', open: 2392.4, high: 2396.8, low: 2391.8, close: 2395.9, annotation: 'Pembeli masuk kembali mempertahankan Higher Low.' },
  { id: 'h12', open: 2395.9, high: 2400.5, low: 2395.2, close: 2399.8, annotation: 'Menuju level psikologis 2400.00.' },
  { id: 'h13', open: 2399.8, high: 2406.0, low: 2399.4, close: 2405.1, annotation: 'Breakout tegas di atas 2400 dengan body momentum.' },
  { id: 'h14', open: 2405.1, high: 2410.4, low: 2404.2, close: 2409.5, annotation: 'Ekspansi sesi Overlap London–New York.' },
  { id: 'h15', open: 2409.5, high: 2411.8, low: 2406.0, close: 2407.2, annotation: 'Profit taking singkat di swing high.' },
  { id: 'h16', open: 2407.2, high: 2408.5, low: 2403.5, close: 2405.0, annotation: 'Koreksi ringan menuju area demand 2405.' },
  { id: 'h17', open: 2405.0, high: 2409.2, low: 2403.8, close: 2408.4, annotation: 'Higher Low terkunci, pembeli kembali dominan.' },
  { id: 'h18', open: 2408.4, high: 2415.6, low: 2407.8, close: 2414.9, annotation: 'Break of Structure (BOS) mencetak Higher High baru.' },
  { id: 'h19', open: 2414.9, high: 2420.5, low: 2414.1, close: 2419.6, annotation: 'Reli impulsif berlanjut.' },
  { id: 'h20', open: 2419.6, high: 2426.4, low: 2418.8, close: 2425.2, annotation: 'Candle marubozu kuat di atas 2420.' },
  { id: 'h21', open: 2425.2, high: 2430.5, low: 2424.0, close: 2429.4, annotation: 'Momentum bullish konsisten.' },
  { id: 'h22', open: 2429.4, high: 2434.8, low: 2427.6, close: 2433.2, annotation: 'Puncak baru 2434.8 dengan wick sehat.' },
  { id: 'h23', open: 2433.2, high: 2435.5, low: 2429.8, close: 2431.4, annotation: 'Jeda sejenak di dekat resistance.' },
  { id: 'h24', open: 2431.4, high: 2438.6, low: 2430.9, close: 2437.2, annotation: 'Candle penutup aktif — tren naik HH–HL utuh.' },
];

export interface PatternPreset {
  id: string;
  name: string;
  category: '1 Candle' | '2 Candle' | '3 Candle';
  bias: 'Bullish' | 'Bearish' | 'Netral / Waspada';
  tagline: string;
  psychology: string;
  contextTip: string;
  triggerPrice: string;
  invalidationPrice: string;
  candles: CandleDatum[];
  highlightIndices: number[];
}

export const PATTERN_PRESETS: PatternPreset[] = [
  {
    id: 'hammer',
    name: 'Hammer / Pin Bar Bullish',
    category: '1 Candle',
    bias: 'Bullish',
    tagline: 'Penolakan keras terhadap harga rendah di zona support.',
    psychology:
      'Penjual sempat menekan harga turun 10.5 dolar dari Open 2392.0 ke Low 2381.5, namun pembeli menarik seluruh penurunan dan menutup di 2392.8 (wick bawah ≈ 90% range).',
    contextTip: 'Paling bermakna di zona support atau area flip setelah pullback tren naik.',
    triggerPrice: 'Tembus High 2393.2',
    invalidationPrice: 'Tembus Low 2381.5',
    highlightIndices: [3],
    candles: [
      { id: 'hm1', open: 2401.0, high: 2402.0, low: 2397.0, close: 2397.8, annotation: 'Koreksi dimulai dari resistance minor.' },
      { id: 'hm2', open: 2397.8, high: 2398.5, low: 2394.2, close: 2395.0, annotation: 'Penjual terus menekan mendekati support.' },
      { id: 'hm3', open: 2395.0, high: 2395.8, low: 2391.4, close: 2392.0, annotation: 'Mendekati zona demand 2390–2382.' },
      { id: 'hm4', open: 2392.0, high: 2393.2, low: 2381.5, close: 2392.8, highlight: 'trigger', tag: 'Hammer', annotation: 'Hammer: O 2392.0, H 2393.2, L 2381.5, C 2392.8 (ekor bawah 10.5).' },
      { id: 'hm5', open: 2392.8, high: 2398.6, low: 2392.2, close: 2397.9, highlight: 'bull', tag: 'Konfirmasi', annotation: 'Candle konfirmasi menembus High 2393.2 — trigger aktif!' },
    ],
  },
  {
    id: 'shooting_star',
    name: 'Shooting Star / Pin Bar Bearish',
    category: '1 Candle',
    bias: 'Bearish',
    tagline: 'Penolakan keras terhadap harga tinggi di zona resistance.',
    psychology:
      'Pembeli mendorong harga naik 12.5 dolar menuju 2410.5, namun penjual menolak seluruh kenaikan dan menutup candle di 2397.8 (wick atas ≈ 95% range).',
    contextTip: 'Bermakna di resistance atau puncak Lower High dalam tren turun.',
    triggerPrice: 'Tembus Low 2397.4',
    invalidationPrice: 'Tembus High 2410.5',
    highlightIndices: [3],
    candles: [
      { id: 'ss1', open: 2388.5, high: 2392.4, low: 2388.0, close: 2391.8, annotation: 'Harga naik menguji area suplai.' },
      { id: 'ss2', open: 2391.8, high: 2395.8, low: 2391.2, close: 2395.0, annotation: 'Momentum beli berlanjut mendekati 2400.' },
      { id: 'ss3', open: 2395.0, high: 2398.6, low: 2394.5, close: 2398.0, annotation: 'Mendekati resistance kuat.' },
      { id: 'ss4', open: 2398.0, high: 2410.5, low: 2397.4, close: 2397.8, highlight: 'trigger', tag: 'Shooting Star', annotation: 'Shooting Star: O 2398.0, H 2410.5, L 2397.4, C 2397.8 (ekor atas 12.5).' },
      { id: 'ss5', open: 2397.8, high: 2398.2, low: 2391.5, close: 2392.4, highlight: 'bear', tag: 'Konfirmasi', annotation: 'Harga menembus Low 2397.4 — tekanan jual mengambil alih.' },
    ],
  },
  {
    id: 'doji',
    name: 'Doji (Long-Legged)',
    category: '1 Candle',
    bias: 'Netral / Waspada',
    tagline: 'Keraguan pasar — Open dan Close nyaris identik.',
    psychology:
      'Pembeli sempat membawa harga ke 2401.6, penjual menekan ke 2388.7, namun ditutup nyaris tepat di Open (2395.5). Tidak ada pihak yang menang.',
    contextTip: 'Setelah reli panjang di resistance menjadi sinyal waspada; di tengah range hanya noise.',
    triggerPrice: 'Close di bawah 2388.7 / di atas 2401.6',
    invalidationPrice: 'Sisi berlawanan dari wick Doji',
    highlightIndices: [3],
    candles: [
      { id: 'dj1', open: 2385.0, high: 2389.0, low: 2384.5, close: 2388.4, annotation: 'Dorongan naik candle ke-1.' },
      { id: 'dj2', open: 2388.4, high: 2392.5, low: 2387.8, close: 2392.0, annotation: 'Dorongan naik candle ke-2.' },
      { id: 'dj3', open: 2392.0, high: 2396.0, low: 2391.5, close: 2395.3, annotation: 'Dorongan naik candle ke-3 mendekati resistance.' },
      { id: 'dj4', open: 2395.3, high: 2401.6, low: 2388.7, close: 2395.5, highlight: 'trigger', tag: 'Doji', annotation: 'Doji: O 2395.3, H 2401.6, L 2388.7, C 2395.5 (body hanya 0.2).' },
      { id: 'dj5', open: 2395.5, high: 2396.2, low: 2387.2, close: 2388.1, highlight: 'bear', tag: 'Konfirmasi', annotation: 'Bukan sinyal otomatis — tunggu candle berikutnya close menembus Low Doji.' },
    ],
  },
  {
    id: 'marubozu',
    name: 'Marubozu Bullish',
    category: '1 Candle',
    bias: 'Bullish',
    tagline: 'Dominasi penuh pembeli dari Open hingga Close.',
    psychology:
      'Body mencapai 96,6% dari total range (O 2399.5 → C 2411.0). Muncul setelah konsolidasi sempit sebagai sinyal breakout tegas.',
    contextTip: 'Hindari mengejar tepat di puncak; sering lebih aman menunggu pullback ke area body marubozu.',
    triggerPrice: 'Breakout close di atas konsolidasi',
    invalidationPrice: 'Close kembali di bawah Open 2399.5',
    highlightIndices: [3],
    candles: [
      { id: 'mb1', open: 2399.0, high: 2401.2, low: 2398.1, close: 2400.2, annotation: 'Konsolidasi sempit di sekitar angka bulat 2400.' },
      { id: 'mb2', open: 2400.2, high: 2401.8, low: 2398.8, close: 2399.4, annotation: 'Tarikan napas pasar sebelum ekspansi.' },
      { id: 'mb3', open: 2399.4, high: 2401.0, low: 2398.5, close: 2399.5, annotation: 'Volatilitas terkompresi.' },
      { id: 'mb4', open: 2399.5, high: 2411.2, low: 2399.3, close: 2411.0, highlight: 'trigger', tag: 'Marubozu', annotation: 'Marubozu Bullish: body 11.5 (96.6% dari range) menembus konsolidasi!' },
      { id: 'mb5', open: 2411.0, high: 2413.5, low: 2406.5, close: 2408.2, annotation: 'Pullback wajar ke tengah body sebelum lanjut.' },
    ],
  },
  {
    id: 'bullish_engulfing',
    name: 'Bullish Engulfing',
    category: '2 Candle',
    bias: 'Bullish',
    tagline: 'Candle bullish menelan penuh body candle bearish sebelumnya.',
    psychology:
      'Candle 1 turun (2395.2 → 2393.0, body 2.2). Candle 2 langsung mengambil alih dan menutup di 2398.0 (body 5.6, ±2.5× lebih besar).',
    contextTip: 'Bernilai tinggi saat muncul di zona support atau dasar range setelah penurunan.',
    triggerPrice: 'Tembus High 2398.4',
    invalidationPrice: 'Tembus Low 2391.8',
    highlightIndices: [2, 3],
    candles: [
      { id: 'be1', open: 2402.5, high: 2403.0, low: 2398.4, close: 2399.0, annotation: 'Penurunan mendekati zona support.' },
      { id: 'be2', open: 2399.0, high: 2399.5, low: 2394.8, close: 2395.2, annotation: 'Tekanan jual mulai melambat.' },
      { id: 'be3', open: 2395.2, high: 2396.0, low: 2392.6, close: 2393.0, highlight: 'neutral', tag: 'Candle 1', annotation: 'Candle 1 bearish kecil (body 2.2).' },
      { id: 'be4', open: 2392.4, high: 2398.4, low: 2391.8, close: 2398.0, highlight: 'trigger', tag: 'Engulfing', annotation: 'Candle 2 bullish (body 5.6) menelan penuh body candle 1!' },
      { id: 'be5', open: 2398.0, high: 2403.2, low: 2397.4, close: 2402.5, highlight: 'bull', tag: 'Lanjutan', annotation: 'Follow-through naik mengonfirmasi pengambilalihan.' },
    ],
  },
  {
    id: 'bearish_engulfing',
    name: 'Bearish Engulfing',
    category: '2 Candle',
    bias: 'Bearish',
    tagline: 'Candle bearish menelan penuh body candle bullish sebelumnya.',
    psychology:
      'Candle 1 naik lemah (2395.8 → 2398.0, body 2.2). Candle 2 berbalik tajam dari 2398.6 ke 2392.2 (body 6.4), menghapus dominasi pembeli.',
    contextTip: 'Efektif di resistance atau saat retest breakdown dari bawah.',
    triggerPrice: 'Tembus Low 2391.8',
    invalidationPrice: 'Tembus High 2399.2',
    highlightIndices: [2, 3],
    candles: [
      { id: 'bre1', open: 2389.0, high: 2393.0, low: 2388.5, close: 2392.4, annotation: 'Harga naik menuju resistance.' },
      { id: 'bre2', open: 2392.4, high: 2396.2, low: 2391.8, close: 2395.8, annotation: 'Buyer mendorong masuk zona suplai.' },
      { id: 'bre3', open: 2395.8, high: 2398.5, low: 2395.2, close: 2398.0, highlight: 'neutral', tag: 'Candle 1', annotation: 'Candle 1 bullish kecil (body 2.2).' },
      { id: 'bre4', open: 2398.6, high: 2399.2, low: 2391.8, close: 2392.2, highlight: 'trigger', tag: 'Engulfing', annotation: 'Candle 2 bearish (body 6.4) menelan penuh body candle 1!' },
      { id: 'bre5', open: 2392.2, high: 2393.0, low: 2386.8, close: 2387.5, highlight: 'bear', tag: 'Lanjutan', annotation: 'Lanjutan turun setelah low candle engulfing ditembus.' },
    ],
  },
  {
    id: 'inside_bar',
    name: 'Inside Bar + Breakout',
    category: '2 Candle',
    bias: 'Bullish',
    tagline: 'Kompresi di dalam range "mother bar" sebelum ledakan arah.',
    psychology:
      'Mother bar memiliki range lebar (H 2410.0 / L 2393.0). Inside bar (H 2406.5 / L 2399.5) menunjukkan pasar menarik napas sebelum breakout menutup di 2412.0.',
    contextTip: 'Gunakan hanya searah tren dominan dan dari level struktur penting.',
    triggerPrice: 'Close di atas High Mother Bar (2410.0)',
    invalidationPrice: 'Close di bawah Low Mother Bar (2393.0)',
    highlightIndices: [2, 3, 4],
    candles: [
      { id: 'ib1', open: 2386.0, high: 2390.5, low: 2385.5, close: 2389.8, annotation: 'Tren naik awal.' },
      { id: 'ib2', open: 2389.8, high: 2394.8, low: 2389.2, close: 2394.0, annotation: 'Pembeli mempercepat dorongan.' },
      { id: 'ib3', open: 2394.0, high: 2410.0, low: 2393.0, close: 2408.2, highlight: 'neutral', tag: 'Mother Bar', annotation: 'Mother Bar: H 2410.0 / L 2393.0 (range 17.0).' },
      { id: 'ib4', open: 2404.8, high: 2406.5, low: 2399.5, close: 2401.2, highlight: 'trigger', tag: 'Inside Bar', annotation: 'Inside Bar: H 2406.5 / L 2399.5 — sepenuhnya di dalam mother bar.' },
      { id: 'ib5', open: 2401.2, high: 2413.2, low: 2400.8, close: 2412.0, highlight: 'bull', tag: 'Breakout', annotation: 'Close 2412.0 di atas High mother bar -> breakout bullish!' },
    ],
  },
  {
    id: 'tweezer_bottom',
    name: 'Tweezer Bottom',
    category: '2 Candle',
    bias: 'Bullish',
    tagline: 'Dua candle berurutan menolak level Low yang sama (2388.0).',
    psychology:
      'Level 2388.0 diuji dua kali berturut-turut namun selalu ditolak naik, membuktikan pembeli menjaga batas bawah tersebut.',
    contextTip: 'Efektif di area support kuat saat pasar gagal mencetak Lower Low lebih dalam.',
    triggerPrice: 'Tembus High candle ke-2',
    invalidationPrice: 'Close di bawah 2388.0',
    highlightIndices: [2, 3],
    candles: [
      { id: 'tb1', open: 2399.0, high: 2399.8, low: 2394.5, close: 2395.2, annotation: 'Harga turun menuju area support 2388.' },
      { id: 'tb2', open: 2395.2, high: 2396.0, low: 2391.0, close: 2392.0, annotation: 'Penjual menekan mendekati lantai.' },
      { id: 'tb3', open: 2392.0, high: 2392.8, low: 2388.0, close: 2389.6, highlight: 'trigger', tag: 'Sentuh 2388', annotation: 'Candle 1 menyentuh Low 2388.0 lalu ditolak.' },
      { id: 'tb4', open: 2389.6, high: 2394.8, low: 2388.0, close: 2394.2, highlight: 'trigger', tag: 'Tweezer', annotation: 'Candle 2 kembali menyentuh Low 2388.0 lalu memantul bullish!' },
      { id: 'tb5', open: 2394.2, high: 2398.5, low: 2393.8, close: 2397.9, highlight: 'bull', tag: 'Konfirmasi', annotation: 'Pembeli mengonfirmasi pantulan ganda.' },
    ],
  },
  {
    id: 'morning_star',
    name: 'Morning Star',
    category: '3 Candle',
    bias: 'Bullish',
    tagline: 'Pola pembalikan 3 candle dari penurunan menuju kenaikan.',
    psychology:
      'Candle 1 bearish besar (2396.0 → 2389.8), Candle 2 kecil ragu-ragu di 2388.6–2389.0, Candle 3 bullish kuat menutup di 2398.0 (di atas titik tengah 2392.9).',
    contextTip: 'Cari Morning Star di support utama setelah koreksi selesai.',
    triggerPrice: 'Close Candle 3 di atas titik tengah 2392.9',
    invalidationPrice: 'Tembus Low Candle 2 (2387.8)',
    highlightIndices: [1, 2, 3],
    candles: [
      { id: 'ms0', open: 2400.2, high: 2401.0, low: 2395.6, close: 2396.0, annotation: 'Penurunan awal menuju support.' },
      { id: 'ms1', open: 2396.0, high: 2396.6, low: 2389.4, close: 2389.8, highlight: 'neutral', tag: 'C1 Bear', annotation: 'Candle 1 bearish besar (titik tengah body: 2392.9).' },
      { id: 'ms2', open: 2389.0, high: 2390.2, low: 2387.8, close: 2388.6, highlight: 'trigger', tag: 'C2 Bintang', annotation: 'Candle 2 kecil — tekanan jual melemah dan ragu.' },
      { id: 'ms3', open: 2389.2, high: 2398.8, low: 2388.8, close: 2398.0, highlight: 'bull', tag: 'C3 Bull', annotation: 'Candle 3 bullish menutup di 2398.0 (> 2392.9) -> pola valid!' },
      { id: 'ms4', open: 2398.0, high: 2402.5, low: 2397.2, close: 2401.8, annotation: 'Kelanjutan momentum naik.' },
    ],
  },
  {
    id: 'evening_star',
    name: 'Evening Star',
    category: '3 Candle',
    bias: 'Bearish',
    tagline: 'Pola pembalikan 3 candle dari kenaikan menuju penurunan.',
    psychology:
      'Candle 1 bullish (2394.0 → 2401.5, titik tengah 2397.75), Candle 2 kecil di puncak, Candle 3 bearish menutup kembali di 2394.0 (di bawah titik tengah).',
    contextTip: 'Paling efektif di resistance kuat atau batas atas range.',
    triggerPrice: 'Close Candle 3 di bawah titik tengah 2397.75',
    invalidationPrice: 'Tembus High Candle 2 (2403.5)',
    highlightIndices: [1, 2, 3],
    candles: [
      { id: 'es0', open: 2389.5, high: 2394.5, low: 2389.0, close: 2394.0, annotation: 'Kenaikan mendekati resistance.' },
      { id: 'es1', open: 2394.0, high: 2402.0, low: 2393.5, close: 2401.5, highlight: 'neutral', tag: 'C1 Bull', annotation: 'Candle 1 bullish (titik tengah body: 2397.75).' },
      { id: 'es2', open: 2401.8, high: 2403.5, low: 2401.0, close: 2402.1, highlight: 'trigger', tag: 'C2 Bintang', annotation: 'Candle 2 kecil di puncak — pembeli kehilangan tenaga.' },
      { id: 'es3', open: 2401.4, high: 2401.8, low: 2393.4, close: 2394.0, highlight: 'bear', tag: 'C3 Bear', annotation: 'Candle 3 bearish menutup di 2394.0 (< 2397.75) -> pola valid!' },
      { id: 'es4', open: 2394.0, high: 2394.8, low: 2388.5, close: 2389.2, annotation: 'Tekanan jual berlanjut turun.' },
    ],
  },
];

// Gambar 4.1 — Support - Resistance sebagai zona, dan 'flip' (resistance -> support)
export const FLIP_ZONE_CHART: ChartDataset = {
  id: 'flip-zone-4-1',
  title: 'Support–Resistance sebagai Zona dan Prinsip Flip',
  subtitle: 'Gambar 4.1 — Zona 2418.5–2421.5 ditolak dua kali, ditembus, lalu berperan sebagai support saat retest.',
  timeframe: 'H1 Simulasi',
  yDomain: [2394, 2445],
  zones: [
    { id: 'z-flip', label: 'Zona 2418.5 – 2421.5', min: 2418.5, max: 2421.5, color: 'gold', opacity: 0.2 },
  ],
  callouts: [
    { candleIndex: 5, title: 'Ditolak (1)', detail: 'High ~2418.2 tertahan di zona resistance.', tone: 'crimson', position: 'top' },
    { candleIndex: 12, title: 'Ditolak (2)', detail: 'High ~2419.2 kembali ditolak penjual.', tone: 'crimson', position: 'top' },
    { candleIndex: 19, title: 'Breakout Close', detail: 'Candle bullish close tegas di atas zona!', tone: 'emerald', position: 'top' },
    { candleIndex: 23, title: 'Retest Flip', detail: 'Low 2420.7 ditahan -> atap berbalik jadi lantai.', tone: 'blue', position: 'bottom' },
  ],
  candles: [
    { id: 'f1', open: 2397.0, high: 2400.5, low: 2396.2, close: 2399.8 },
    { id: 'f2', open: 2399.8, high: 2404.0, low: 2399.0, close: 2403.2 },
    { id: 'f3', open: 2403.2, high: 2407.5, low: 2402.8, close: 2406.8 },
    { id: 'f4', open: 2406.8, high: 2411.5, low: 2406.2, close: 2410.5 },
    { id: 'f5', open: 2410.5, high: 2416.2, low: 2410.0, close: 2415.4 },
    { id: 'f6', open: 2415.4, high: 2418.2, low: 2414.5, close: 2416.8, highlight: 'bear', tag: 'Tolak 1', annotation: 'Penolakan pertama di batas bawah zona 2418.5.' },
    { id: 'f7', open: 2416.8, high: 2417.4, low: 2413.0, close: 2413.8 },
    { id: 'f8', open: 2413.8, high: 2414.5, low: 2410.2, close: 2411.0 },
    { id: 'f9', open: 2411.0, high: 2411.8, low: 2407.8, close: 2409.2 },
    { id: 'f10', open: 2409.2, high: 2412.0, low: 2408.2, close: 2411.4 },
    { id: 'f11', open: 2411.4, high: 2415.6, low: 2410.8, close: 2414.9 },
    { id: 'f12', open: 2414.9, high: 2418.4, low: 2414.2, close: 2417.6 },
    { id: 'f13', open: 2417.6, high: 2419.2, low: 2416.2, close: 2417.0, highlight: 'bear', tag: 'Tolak 2', annotation: 'Penolakan kedua di zona resistance.' },
    { id: 'f14', open: 2417.0, high: 2417.5, low: 2412.6, close: 2413.4 },
    { id: 'f15', open: 2413.4, high: 2414.0, low: 2408.5, close: 2409.4 },
    { id: 'f16', open: 2409.4, high: 2410.8, low: 2405.8, close: 2407.2 },
    { id: 'f17', open: 2407.2, high: 2414.0, low: 2406.5, close: 2413.2 },
    { id: 'f18', open: 2413.2, high: 2419.2, low: 2412.6, close: 2418.4 },
    { id: 'f19', open: 2418.4, high: 2423.5, low: 2417.6, close: 2422.8 },
    { id: 'f20', open: 2422.8, high: 2428.0, low: 2422.0, close: 2427.2, highlight: 'bull', tag: 'Breakout', annotation: 'Breakout valid — close jauh di atas zona 2421.5.' },
    { id: 'f21', open: 2427.2, high: 2431.4, low: 2426.5, close: 2430.2 },
    { id: 'f22', open: 2430.2, high: 2430.8, low: 2425.2, close: 2426.0 },
    { id: 'f23', open: 2426.0, high: 2426.8, low: 2421.8, close: 2422.6 },
    { id: 'f24', open: 2422.6, high: 2424.5, low: 2420.7, close: 2423.8, highlight: 'trigger', tag: 'Retest Flip', annotation: 'Low 2420.7 menyentuh zona flip lalu memantul!' },
    { id: 'f25', open: 2423.8, high: 2429.0, low: 2423.2, close: 2428.2 },
    { id: 'f26', open: 2428.2, high: 2433.8, low: 2427.6, close: 2432.6 },
    { id: 'f27', open: 2432.6, high: 2438.0, low: 2431.8, close: 2436.9 },
    { id: 'f28', open: 2436.9, high: 2441.5, low: 2436.0, close: 2440.6, highlight: 'bull', tag: 'Ekspansi' },
  ],
};

// Gambar 5.1 — Struktur BULLISH: Higher High (HH) dan Higher Low (HL)
export const BULLISH_STRUCTURE_CHART: ChartDataset = {
  id: 'bullish-5-1',
  title: 'Struktur BULLISH: Higher High (HH) dan Higher Low (HL)',
  subtitle: 'Gambar 5.1 — Swing high dan swing low berurutan lebih tinggi. Garis biru menghubungkan HL; garis merah adalah invalidasi.',
  timeframe: 'H1/H4 Simulasi',
  yDomain: [2378, 2448],
  levels: [
    { id: 'inv-bull', label: 'Invalidasi Bullish (close < 2415.7)', price: 2415.7, color: 'crimson', dashed: true, startIndex: 20 },
  ],
  trendLines: [
    {
      id: 'hl-line',
      color: 'blue',
      dashed: true,
      points: [
        { index: 6, price: 2390.1 },
        { index: 13, price: 2401.3 },
        { index: 20, price: 2415.7 },
      ],
    },
  ],
  callouts: [
    { candleIndex: 4, title: 'SH 2398.4', detail: 'Puncak awal tren naik.', tone: 'emerald', position: 'top' },
    { candleIndex: 6, title: 'SL 2390.1', detail: 'Lembah awal sebagai dasar struktur.', tone: 'blue', position: 'bottom' },
    { candleIndex: 10, title: 'HH 2410.2', detail: 'Higher High pertama menembus 2398.4.', tone: 'emerald', position: 'top' },
    { candleIndex: 13, title: 'HL 2401.3', detail: 'Higher Low di atas SL 2390.1.', tone: 'blue', position: 'bottom' },
    { candleIndex: 17, title: 'HH 2425.8', detail: 'Higher High kedua melanjutkan impuls.', tone: 'emerald', position: 'top' },
    { candleIndex: 20, title: 'HL 2415.7', detail: 'Higher Low terbaru = batas invalidasi.', tone: 'blue', position: 'bottom' },
    { candleIndex: 24, title: 'HH 2437.2', detail: 'Higher High ketiga mengonfirmasi tren sehat.', tone: 'emerald', position: 'top' },
  ],
  candles: [
    { id: 'b1', open: 2382.0, high: 2386.5, low: 2381.4, close: 2385.8 },
    { id: 'b2', open: 2385.8, high: 2390.2, low: 2385.2, close: 2389.6 },
    { id: 'b3', open: 2389.6, high: 2394.0, low: 2389.0, close: 2393.2 },
    { id: 'b4', open: 2393.2, high: 2396.8, low: 2392.4, close: 2396.0 },
    { id: 'b5', open: 2396.0, high: 2398.4, low: 2394.8, close: 2395.4, tag: 'SH 2398.4' },
    { id: 'b6', open: 2395.4, high: 2396.0, low: 2391.2, close: 2392.0 },
    { id: 'b7', open: 2392.0, high: 2394.2, low: 2390.1, close: 2393.6, highlight: 'trigger', tag: 'SL 2390.1' },
    { id: 'b8', open: 2393.6, high: 2398.8, low: 2393.0, close: 2398.2 },
    { id: 'b9', open: 2398.2, high: 2404.0, low: 2397.6, close: 2403.4 },
    { id: 'b10', open: 2403.4, high: 2408.8, low: 2402.8, close: 2407.9 },
    { id: 'b11', open: 2407.9, high: 2410.2, low: 2406.5, close: 2407.4, highlight: 'bull', tag: 'HH 2410.2' },
    { id: 'b12', open: 2407.4, high: 2408.0, low: 2403.0, close: 2403.8 },
    { id: 'b13', open: 2403.8, high: 2404.6, low: 2401.5, close: 2402.4 },
    { id: 'b14', open: 2402.4, high: 2406.0, low: 2401.3, close: 2405.4, highlight: 'trigger', tag: 'HL 2401.3' },
    { id: 'b15', open: 2405.4, high: 2411.8, low: 2405.0, close: 2411.0 },
    { id: 'b16', open: 2411.0, high: 2417.6, low: 2410.5, close: 2417.0 },
    { id: 'b17', open: 2417.0, high: 2423.0, low: 2416.4, close: 2422.4 },
    { id: 'b18', open: 2422.4, high: 2425.8, low: 2421.0, close: 2423.8, highlight: 'bull', tag: 'HH 2425.8' },
    { id: 'b19', open: 2423.8, high: 2424.2, low: 2419.0, close: 2419.6 },
    { id: 'b20', open: 2419.6, high: 2420.2, low: 2416.4, close: 2417.2 },
    { id: 'b21', open: 2417.2, high: 2420.5, low: 2415.7, close: 2419.8, highlight: 'trigger', tag: 'HL 2415.7' },
    { id: 'b22', open: 2419.8, high: 2425.5, low: 2419.2, close: 2424.9 },
    { id: 'b23', open: 2424.9, high: 2430.8, low: 2424.2, close: 2430.1 },
    { id: 'b24', open: 2430.1, high: 2435.0, low: 2429.5, close: 2434.2 },
    { id: 'b25', open: 2434.2, high: 2437.2, low: 2433.4, close: 2436.6, highlight: 'bull', tag: 'HH 2437.2' },
  ],
};

// Gambar 6.1 — Struktur BEARISH: Lower High (LH) dan Lower Low (LL)
export const BEARISH_STRUCTURE_CHART: ChartDataset = {
  id: 'bearish-6-1',
  title: 'Struktur BEARISH: Lower High (LH) dan Lower Low (LL)',
  subtitle: 'Gambar 6.1 — Swing high dan swing low berurutan lebih rendah. Garis hijau adalah level invalidasi bearish.',
  timeframe: 'H1/H4 Simulasi',
  yDomain: [2376, 2448],
  levels: [
    { id: 'inv-bear', label: 'Invalidasi Bearish (close > 2403.6)', price: 2403.6, color: 'emerald', dashed: true, startIndex: 20 },
  ],
  trendLines: [
    {
      id: 'lh-line',
      color: 'blue',
      dashed: true,
      points: [
        { index: 6, price: 2429.6 },
        { index: 13, price: 2418.9 },
        { index: 20, price: 2403.6 },
      ],
    },
  ],
  callouts: [
    { candleIndex: 3, title: 'SL 2421.6', detail: 'Lembah awal penurunan.', tone: 'crimson', position: 'bottom' },
    { candleIndex: 6, title: 'SH 2429.6', detail: 'Puncak rebound pertama.', tone: 'blue', position: 'top' },
    { candleIndex: 10, title: 'LL 2409.4', detail: 'Lower Low pertama menembus 2421.6.', tone: 'crimson', position: 'bottom' },
    { candleIndex: 13, title: 'LH 2418.9', detail: 'Lower High lebih rendah dari 2429.6.', tone: 'blue', position: 'top' },
    { candleIndex: 17, title: 'LL 2394.5', detail: 'Lower Low kedua memperdalam penurunan.', tone: 'crimson', position: 'bottom' },
    { candleIndex: 20, title: 'LH 2403.6', detail: 'Lower High terbaru = batas invalidasi.', tone: 'blue', position: 'top' },
    { candleIndex: 24, title: 'LL 2382.2', detail: 'Lower Low ketiga — penjual dominan penuh.', tone: 'crimson', position: 'bottom' },
  ],
  candles: [
    { id: 'br1', open: 2439.5, high: 2440.5, low: 2434.2, close: 2435.0 },
    { id: 'br2', open: 2435.0, high: 2435.6, low: 2429.0, close: 2429.8 },
    { id: 'br3', open: 2429.8, high: 2430.4, low: 2424.5, close: 2425.2 },
    { id: 'br4', open: 2425.2, high: 2426.0, low: 2421.6, close: 2423.4, tag: 'SL 2421.6' },
    { id: 'br5', open: 2423.4, high: 2427.0, low: 2422.8, close: 2426.2 },
    { id: 'br6', open: 2426.2, high: 2429.0, low: 2425.4, close: 2428.5 },
    { id: 'br7', open: 2428.5, high: 2429.6, low: 2426.2, close: 2427.0, highlight: 'trigger', tag: 'SH 2429.6' },
    { id: 'br8', open: 2427.0, high: 2427.4, low: 2420.5, close: 2421.2 },
    { id: 'br9', open: 2421.2, high: 2421.8, low: 2414.8, close: 2415.4 },
    { id: 'br10', open: 2415.4, high: 2416.2, low: 2411.0, close: 2411.8 },
    { id: 'br11', open: 2411.8, high: 2412.6, low: 2409.4, close: 2410.5, highlight: 'bear', tag: 'LL 2409.4' },
    { id: 'br12', open: 2410.5, high: 2415.0, low: 2410.0, close: 2414.2 },
    { id: 'br13', open: 2414.2, high: 2417.8, low: 2413.6, close: 2417.1 },
    { id: 'br14', open: 2417.1, high: 2418.9, low: 2415.0, close: 2415.8, highlight: 'trigger', tag: 'LH 2418.9' },
    { id: 'br15', open: 2415.8, high: 2416.2, low: 2408.5, close: 2409.2 },
    { id: 'br16', open: 2409.2, high: 2410.0, low: 2401.8, close: 2402.5 },
    { id: 'br17', open: 2402.5, high: 2403.2, low: 2396.5, close: 2397.4 },
    { id: 'br18', open: 2397.4, high: 2398.2, low: 2394.5, close: 2396.0, highlight: 'bear', tag: 'LL 2394.5' },
    { id: 'br19', open: 2396.0, high: 2400.2, low: 2395.4, close: 2399.5 },
    { id: 'br20', open: 2399.5, high: 2402.8, low: 2398.8, close: 2402.0 },
    { id: 'br21', open: 2402.0, high: 2403.6, low: 2399.0, close: 2399.6, highlight: 'trigger', tag: 'LH 2403.6' },
    { id: 'br22', open: 2399.6, high: 2400.2, low: 2393.8, close: 2394.4 },
    { id: 'br23', open: 2394.4, high: 2395.0, low: 2388.2, close: 2389.0 },
    { id: 'br24', open: 2389.0, high: 2389.8, low: 2384.0, close: 2384.6 },
    { id: 'br25', open: 2384.6, high: 2385.4, low: 2382.2, close: 2383.0, highlight: 'bear', tag: 'LL 2382.2' },
  ],
};

// Gambar 7.1 — SIDEWAYS: range antara support 2440 dan resistance 2460, lalu breakout
export const SIDEWAYS_RANGE_CHART: ChartDataset = {
  id: 'sideways-7-1',
  title: 'SIDEWAYS: Range 2440–2460, Zona Beli/Jual, lalu Breakout',
  subtitle: 'Gambar 7.1 — Area beli (25% bawah), tengah range (hindari entry), area jual (25% atas), lalu breakout valid & retest.',
  timeframe: 'H1 Simulasi',
  yDomain: [2435, 2476],
  zones: [
    { id: 'z-sell', label: 'Area Jual (25% atas: 2455–2460)', min: 2455, max: 2460, color: 'crimson', opacity: 0.14 },
    { id: 'z-buy', label: 'Area Beli (25% bawah: 2440–2445)', min: 2440, max: 2445, color: 'emerald', opacity: 0.14 },
  ],
  levels: [
    { id: 'res-2460', label: 'Resistance 2460', price: 2460, color: 'crimson' },
    { id: 'mid-2450', label: 'Tengah range 2450 (hindari entry)', price: 2450, color: 'slate', dashed: true },
    { id: 'sup-2440', label: 'Support 2440', price: 2440, color: 'emerald' },
  ],
  callouts: [
    { candleIndex: 6, title: 'Pantulan Support #1', detail: 'Pembeli mempertahankan 2440.', tone: 'emerald', position: 'bottom' },
    { candleIndex: 13, title: 'Pantulan Support #2', detail: 'Wick bawah menolak dekat 2441.', tone: 'emerald', position: 'bottom' },
    { candleIndex: 19, title: 'Pantulan Support #3', detail: 'Contoh rencana BUY: Entry 2442.5, SL 2437.8, TP 2456.5.', tone: 'emerald', position: 'bottom' },
    { candleIndex: 24, title: 'Breakout Close', detail: 'Close jelas di atas 2460.', tone: 'emerald', position: 'top' },
    { candleIndex: 27, title: 'Retest 2460 Jadi Support', detail: 'Harga bertahan di atas 2460 -> tren naik baru.', tone: 'blue', position: 'bottom' },
  ],
  candles: [
    { id: 'sw1', open: 2449.0, high: 2453.5, low: 2448.2, close: 2452.8 },
    { id: 'sw2', open: 2452.8, high: 2458.5, low: 2452.0, close: 2457.8 },
    { id: 'sw3', open: 2457.8, high: 2459.4, low: 2454.0, close: 2454.8 },
    { id: 'sw4', open: 2454.8, high: 2455.2, low: 2449.5, close: 2450.2 },
    { id: 'sw5', open: 2450.2, high: 2451.0, low: 2444.8, close: 2445.5 },
    { id: 'sw6', open: 2445.5, high: 2446.2, low: 2441.2, close: 2442.4 },
    { id: 'sw7', open: 2442.4, high: 2447.8, low: 2440.8, close: 2447.0, highlight: 'bull', tag: 'Pantul 1' },
    { id: 'sw8', open: 2447.0, high: 2453.2, low: 2446.4, close: 2452.5 },
    { id: 'sw9', open: 2452.5, high: 2459.0, low: 2451.8, close: 2458.2 },
    { id: 'sw10', open: 2458.2, high: 2459.6, low: 2454.5, close: 2455.2 },
    { id: 'sw11', open: 2455.2, high: 2456.0, low: 2450.0, close: 2450.8 },
    { id: 'sw12', open: 2450.8, high: 2451.4, low: 2445.2, close: 2446.0 },
    { id: 'sw13', open: 2446.0, high: 2446.6, low: 2441.0, close: 2442.2 },
    { id: 'sw14', open: 2442.2, high: 2448.2, low: 2440.6, close: 2447.6, highlight: 'bull', tag: 'Pantul 2' },
    { id: 'sw15', open: 2447.6, high: 2454.0, low: 2447.0, close: 2453.4 },
    { id: 'sw16', open: 2453.4, high: 2459.2, low: 2452.8, close: 2458.4 },
    { id: 'sw17', open: 2458.4, high: 2459.5, low: 2451.8, close: 2452.5 },
    { id: 'sw18', open: 2452.5, high: 2453.2, low: 2446.0, close: 2446.8 },
    { id: 'sw19', open: 2446.8, high: 2447.4, low: 2441.4, close: 2442.2 },
    { id: 'sw20', open: 2442.2, high: 2447.6, low: 2440.5, close: 2446.8, highlight: 'trigger', tag: 'Pantul 3' },
    { id: 'sw21', open: 2446.8, high: 2452.5, low: 2446.2, close: 2451.8 },
    { id: 'sw22', open: 2451.8, high: 2457.6, low: 2451.2, close: 2456.8 },
    { id: 'sw23', open: 2456.8, high: 2461.0, low: 2456.2, close: 2459.8 },
    { id: 'sw24', open: 2459.8, high: 2464.5, low: 2459.2, close: 2463.8, highlight: 'bull', tag: 'Breakout' },
    { id: 'sw25', open: 2463.8, high: 2467.2, low: 2463.0, close: 2466.4 },
    { id: 'sw26', open: 2466.4, high: 2466.8, low: 2462.6, close: 2463.2 },
    { id: 'sw27', open: 2463.2, high: 2463.8, low: 2460.8, close: 2461.6 },
    { id: 'sw28', open: 2461.6, high: 2465.4, low: 2460.4, close: 2464.8, highlight: 'trigger', tag: 'Retest 2460' },
    { id: 'sw29', open: 2464.8, high: 2469.5, low: 2464.2, close: 2468.8 },
    { id: 'sw30', open: 2468.8, high: 2472.4, low: 2468.0, close: 2471.5 },
  ],
};

// Gambar 8.1 — VALID vs TIDAK VALID
export const VALID_SETUP_CHART: ChartDataset = {
  id: 'valid-8-1',
  title: 'VALID: Pin Bar di Zona Flip + Tren Naik HH–HL',
  subtitle: 'Konteks naik + lokasi di zona 2416–2419.5 + trigger jelas -> bergerak naik.',
  timeframe: 'H1 Simulasi',
  yDomain: [2398, 2436],
  zones: [
    { id: 'z-v', label: 'Zona Flip 2416 – 2419.5', min: 2416, max: 2419.5, color: 'gold', opacity: 0.22 },
  ],
  callouts: [
    { candleIndex: 13, title: 'Pin Bar di Zona', detail: 'Sesuai tren naik HH–HL, ekor menolak zona.', tone: 'emerald', position: 'bottom' },
  ],
  candles: [
    { id: 'v1', open: 2400.5, high: 2404.0, low: 2400.0, close: 2403.4 },
    { id: 'v2', open: 2403.4, high: 2408.2, low: 2403.0, close: 2407.6 },
    { id: 'v3', open: 2407.6, high: 2412.5, low: 2407.2, close: 2411.8 },
    { id: 'v4', open: 2411.8, high: 2417.6, low: 2411.4, close: 2416.8 },
    { id: 'v5', open: 2416.8, high: 2417.4, low: 2412.8, close: 2413.4 },
    { id: 'v6', open: 2413.4, high: 2414.2, low: 2410.4, close: 2411.8 },
    { id: 'v7', open: 2411.8, high: 2418.2, low: 2411.4, close: 2417.6 },
    { id: 'v8', open: 2417.6, high: 2423.4, low: 2417.0, close: 2422.6 },
    { id: 'v9', open: 2422.6, high: 2426.4, low: 2422.0, close: 2425.6 },
    { id: 'v10', open: 2425.6, high: 2426.0, low: 2422.0, close: 2422.8 },
    { id: 'v11', open: 2422.8, high: 2423.4, low: 2419.6, close: 2420.4 },
    { id: 'v12', open: 2420.4, high: 2421.0, low: 2418.2, close: 2419.0 },
    { id: 'v13', open: 2419.0, high: 2419.8, low: 2415.6, close: 2419.4 },
    { id: 'v14', open: 2419.4, high: 2422.8, low: 2418.8, close: 2422.2, highlight: 'trigger', tag: 'Pin Bar Valid' },
    { id: 'v15', open: 2422.2, high: 2426.8, low: 2421.6, close: 2426.0 },
    { id: 'v16', open: 2426.0, high: 2430.4, low: 2425.4, close: 2429.8 },
    { id: 'v17', open: 2429.8, high: 2433.8, low: 2429.2, close: 2432.9, highlight: 'bull', tag: 'Target Tercapai' },
  ],
};

export const INVALID_SETUP_CHART: ChartDataset = {
  id: 'invalid-8-1',
  title: 'TIDAK VALID: Pin Bar Tanpa Level Melawan Tren Turun',
  subtitle: 'Pola terlihat meyakinkan, tetapi berada di tengah ruang kosong & melawan struktur LH–LL.',
  timeframe: 'H1 Simulasi',
  yDomain: [2396, 2445],
  callouts: [
    { candleIndex: 11, title: 'Pin Bar Tanpa Level', detail: 'Melawan tren turun LH–LL -> berisiko terkena stop.', tone: 'crimson', position: 'bottom' },
  ],
  candles: [
    { id: 'iv1', open: 2442.5, high: 2443.2, low: 2438.4, close: 2439.2 },
    { id: 'iv2', open: 2439.2, high: 2439.8, low: 2435.0, close: 2435.8 },
    { id: 'iv3', open: 2435.8, high: 2436.4, low: 2431.8, close: 2432.5 },
    { id: 'iv4', open: 2432.5, high: 2433.2, low: 2427.6, close: 2428.4 },
    { id: 'iv5', open: 2428.4, high: 2429.2, low: 2425.0, close: 2425.8 },
    { id: 'iv6', open: 2425.8, high: 2429.4, low: 2425.2, close: 2428.6 },
    { id: 'iv7', open: 2428.6, high: 2429.0, low: 2424.5, close: 2425.2 },
    { id: 'iv8', open: 2425.2, high: 2425.8, low: 2421.2, close: 2422.0 },
    { id: 'iv9', open: 2422.0, high: 2422.6, low: 2417.6, close: 2418.4 },
    { id: 'iv10', open: 2418.4, high: 2419.2, low: 2415.4, close: 2416.2 },
    { id: 'iv11', open: 2416.2, high: 2417.6, low: 2415.0, close: 2416.8 },
    { id: 'iv12', open: 2416.8, high: 2417.8, low: 2412.2, close: 2417.2, highlight: 'trigger', tag: 'Pin Bar Jebakan' },
    { id: 'iv13', open: 2417.2, high: 2417.5, low: 2412.6, close: 2413.2 },
    { id: 'iv14', open: 2413.2, high: 2413.8, low: 2408.8, close: 2409.5 },
    { id: 'iv15', open: 2409.5, high: 2410.2, low: 2405.4, close: 2406.2 },
    { id: 'iv16', open: 2406.2, high: 2406.8, low: 2401.8, close: 2402.6, highlight: 'bear', tag: 'Stop Tersapu' },
  ],
};

// Bab 10 — 4 Studi Kasus Lengkap
export interface CaseStudySpec {
  id: string;
  number: string;
  title: string;
  verdict: 'VALID' | 'TIDAK VALID';
  direction: 'BUY' | 'SELL' | 'BUY (Tidak Valid)';
  orderType: string;
  entry: number;
  sl: number;
  tp: number;
  rr: string;
  lot: string;
  resultR: string;
  resultUsd: string;
  context: string;
  triggerDetail: string;
  whyValidOrInvalid: string[];
  invalidationPlan: string;
  dataset: ChartDataset;
}

export const CASE_STUDIES: CaseStudySpec[] = [
  {
    id: 'kasus-1',
    number: '10.1',
    title: 'Kasus 1 — BUY: Breakout, Retest, Pin Bar Bullish',
    verdict: 'VALID',
    direction: 'BUY',
    orderType: 'Buy Stop',
    entry: 2407.4,
    sl: 2394.9,
    tp: 2432.4,
    rr: '1 : 2.0',
    lot: '0.04 lot',
    resultR: '+2R',
    resultUsd: '+USD 100.0',
    context:
      'Harga tertahan di bawah 2400, lalu breakout dengan candle bullish besar yang close di atas 2400 dan naik ke swing high ≈ 2433.3. Setelah itu harga terkoreksi kembali ke area 2400 yang kini berperan sebagai support (flip).',
    triggerDetail:
      'Pin bar bullish: O 2404.8, H 2406.9, L 2396.4, C 2405.9. Ekor bawah 8.4 (≈ 80% range), body 1.1, ekor atas 1.0. Ekor menembus bawah zona 2398–2402 lalu ditolak dan harga close kembali di atas zona.',
    whyValidOrInvalid: [
      'Konteks: breakout dengan close di atas level 2400, bias naik.',
      'Lokasi: retest zona flip 2398–2402, bukan di ruang kosong.',
      'Trigger: pin bar dengan penolakan jelas, close di atas zona.',
      'Risiko: SL 2394.9 berada 1.5 di bawah low pin bar; TP 2432.4 tepat di bawah swing high sebelumnya (≈ 2433.3); RR 1:2.',
    ],
    invalidationPlan:
      'Jika harga menembus 2394.9 (di bawah ekor pin bar), penolakan di zona dinyatakan gagal. Jika tidak pernah menyentuh buy stop 2407.4 dan malah jatuh menembus 2396, order dibatalkan. Dalam skenario ini harga naik dan TP tercapai: +2R.',
    dataset: {
      id: 'case-1-chart',
      title: 'Studi Kasus 1 — BUY: Breakout, Retest, Pin Bar Bullish (H1)',
      subtitle: 'Gambar 10.1 — Zona flip 2398–2402 menahan retest. Kotak hijau = potensi reward (+2R), kotak merah = risiko (-1R).',
      timeframe: 'H1 Simulasi',
      yDomain: [2385, 2442],
      zones: [
        { id: 'c1-z', label: 'Zona 2398–2402 (ex-resistance 2400)', min: 2398, max: 2402, color: 'gold', opacity: 0.2 },
      ],
      levels: [
        { id: 'c1-tp', label: 'TP 2432.4', price: 2432.4, color: 'emerald' },
        { id: 'c1-entry', label: 'Entry 2407.4', price: 2407.4, color: 'slate' },
        { id: 'c1-sl', label: 'SL 2394.9', price: 2394.9, color: 'crimson' },
      ],
      rrBox: { startIndex: 18, endIndex: 24, entry: 2407.4, sl: 2394.9, tp: 2432.4 },
      callouts: [
        { candleIndex: 8, title: '1. Breakout', detail: 'Close di atas 2400 mengonfirmasi pembeli.', tone: 'emerald', position: 'top' },
        { candleIndex: 13, title: '2. Pullback / Retest', detail: 'Harga terkoreksi kembali menguji zona 2398–2402.', tone: 'blue', position: 'top' },
        { candleIndex: 17, title: '3. Pin Bar Bullish', detail: 'O 2404.8, L 2396.4, C 2405.9 — ekor ditolak di zona!', tone: 'blue', position: 'bottom' },
        { candleIndex: 24, title: 'TP Tercapai (+2R)', detail: 'Harga mencapai 2432.4 di bawah SH 2433.3.', tone: 'emerald', position: 'top' },
      ],
      candles: [
        { id: 'c1-1', open: 2388.5, high: 2391.2, low: 2388.0, close: 2390.6 },
        { id: 'c1-2', open: 2390.6, high: 2393.5, low: 2390.0, close: 2392.8 },
        { id: 'c1-3', open: 2392.8, high: 2395.8, low: 2392.2, close: 2395.0 },
        { id: 'c1-4', open: 2395.0, high: 2397.8, low: 2394.5, close: 2396.8 },
        { id: 'c1-5', open: 2396.8, high: 2397.4, low: 2395.2, close: 2395.8 },
        { id: 'c1-6', open: 2395.8, high: 2396.4, low: 2394.2, close: 2394.8 },
        { id: 'c1-7', open: 2394.8, high: 2401.2, low: 2394.4, close: 2400.6 },
        { id: 'c1-8', open: 2400.6, high: 2406.5, low: 2400.0, close: 2405.8 },
        { id: 'c1-9', open: 2405.8, high: 2415.4, low: 2405.2, close: 2414.6, highlight: 'bull', tag: 'Breakout' },
        { id: 'c1-10', open: 2414.6, high: 2423.8, low: 2414.0, close: 2423.0 },
        { id: 'c1-11', open: 2423.0, high: 2429.2, low: 2422.4, close: 2428.5 },
        { id: 'c1-12', open: 2428.5, high: 2433.3, low: 2427.8, close: 2432.1 },
        { id: 'c1-13', open: 2432.1, high: 2432.6, low: 2427.2, close: 2428.0 },
        { id: 'c1-14', open: 2428.0, high: 2428.5, low: 2422.0, close: 2422.8 },
        { id: 'c1-15', open: 2422.8, high: 2423.4, low: 2415.8, close: 2416.6 },
        { id: 'c1-16', open: 2416.6, high: 2417.2, low: 2409.5, close: 2410.4 },
        { id: 'c1-17', open: 2410.4, high: 2411.0, low: 2404.2, close: 2404.8 },
        { id: 'c1-18', open: 2404.8, high: 2406.9, low: 2396.4, close: 2405.9, highlight: 'trigger', tag: 'Pin Bar' },
        { id: 'c1-19', open: 2405.9, high: 2411.4, low: 2405.5, close: 2410.8, highlight: 'bull', tag: 'Entry Triggered' },
        { id: 'c1-20', open: 2410.8, high: 2416.5, low: 2410.2, close: 2415.8 },
        { id: 'c1-21', open: 2415.8, high: 2421.8, low: 2415.2, close: 2421.0 },
        { id: 'c1-22', open: 2421.0, high: 2426.2, low: 2420.4, close: 2425.4 },
        { id: 'c1-23', open: 2425.4, high: 2430.5, low: 2424.8, close: 2429.6 },
        { id: 'c1-24', open: 2429.6, high: 2436.2, low: 2429.0, close: 2435.4, highlight: 'bull', tag: 'TP +2R' },
      ],
    },
  },
  {
    id: 'kasus-2',
    number: '10.2',
    title: 'Kasus 2 — SELL: Breakdown, Retest, Bearish Engulfing',
    verdict: 'VALID',
    direction: 'SELL',
    orderType: 'Sell Stop',
    entry: 2454.9,
    sl: 2464.0,
    tp: 2436.7,
    rr: '1 : 2.0',
    lot: '0.05 lot',
    resultR: '+2R',
    resultUsd: '+USD 91.0',
    context:
      'Harga membentuk Lower High di 2467, lalu menembus support 2461.5 dengan candle bearish yang close di bawahnya. Rebound berikutnya naik menguji area itu dari bawah (retest).',
    triggerDetail:
      'Candle sebelumnya bullish kecil (body 2458.0 → 2460.1). Candle berikutnya bearish engulfing: O 2460.9, H 2463.0, L 2455.4, C 2455.9 (body 5.0, menelan body sebelumnya). High 2463.0 persis di dalam zona resistance baru.',
    whyValidOrInvalid: [
      'Konteks: struktur LH–LL dan breakdown yang close di bawah support 2461.5.',
      'Lokasi: retest zona flip 2460–2463.5 dari bawah; high candle penolakan berada di zona.',
      'Trigger: bearish engulfing dengan penolakan jelas; entry baru aktif saat low 2455.4 ditembus.',
      'Risiko: SL 2464.0 berada 1.0 di atas high engulfing dan di atas zona; TP 2436.7 = 2R.',
    ],
    invalidationPlan:
      'Close H1 di atas 2464.0 berarti retest berhasil menembus zona dan ide sell gagal. Dalam skenario ini harga turun mencapai TP: +2R.',
    dataset: {
      id: 'case-2-chart',
      title: 'Studi Kasus 2 — SELL: Breakdown, Retest, Bearish Engulfing (H1)',
      subtitle: 'Gambar 10.2 — Retest zona 2460–2463.5 dari bawah. Bearish engulfing memicu kelanjutan tren turun.',
      timeframe: 'H1 Simulasi',
      yDomain: [2428, 2482],
      zones: [
        { id: 'c2-z', label: 'Zona 2460–2463.5 (ex-support 2461.5)', min: 2460, max: 2463.5, color: 'gold', opacity: 0.2 },
      ],
      levels: [
        { id: 'c2-sl', label: 'SL 2464.0', price: 2464.0, color: 'crimson' },
        { id: 'c2-entry', label: 'Entry 2454.9', price: 2454.9, color: 'slate' },
        { id: 'c2-tp', label: 'TP 2436.7', price: 2436.7, color: 'emerald' },
      ],
      rrBox: { startIndex: 17, endIndex: 23, entry: 2454.9, sl: 2464.0, tp: 2436.7 },
      callouts: [
        { candleIndex: 5, title: 'LH 2467', detail: 'Puncak lebih rendah membentuk bias bearish.', tone: 'crimson', position: 'top' },
        { candleIndex: 12, title: '1. Breakdown', detail: 'Close jelas di bawah support 2461.', tone: 'crimson', position: 'bottom' },
        { candleIndex: 15, title: '2. Retest dari Bawah', detail: 'Rebound naik menguji zona 2460–2463.5.', tone: 'blue', position: 'top' },
        { candleIndex: 16, title: '3. Bearish Engulfing', detail: 'O 2460.9, H 2463.0, C 2455.9 menelan candle sebelumnya.', tone: 'blue', position: 'bottom' },
        { candleIndex: 23, title: 'TP Tercapai (+2R)', detail: 'Harga turun menembus 2436.7.', tone: 'emerald', position: 'bottom' },
      ],
      candles: [
        { id: 'c2-1', open: 2475.0, high: 2476.2, low: 2471.0, close: 2471.8 },
        { id: 'c2-2', open: 2471.8, high: 2472.4, low: 2466.5, close: 2467.4 },
        { id: 'c2-3', open: 2467.4, high: 2468.2, low: 2463.2, close: 2464.2 },
        { id: 'c2-4', open: 2464.2, high: 2467.5, low: 2463.5, close: 2466.8 },
        { id: 'c2-5', open: 2466.8, high: 2470.5, low: 2466.0, close: 2469.2 },
        { id: 'c2-6', open: 2469.2, high: 2470.0, low: 2465.2, close: 2466.2, tag: 'LH 2467' },
        { id: 'c2-7', open: 2466.2, high: 2466.8, low: 2462.8, close: 2463.5 },
        { id: 'c2-8', open: 2463.5, high: 2464.5, low: 2461.8, close: 2462.6 },
        { id: 'c2-9', open: 2462.6, high: 2465.8, low: 2462.0, close: 2465.2 },
        { id: 'c2-10', open: 2465.2, high: 2467.2, low: 2464.4, close: 2466.4 },
        { id: 'c2-11', open: 2466.4, high: 2466.8, low: 2461.4, close: 2462.0 },
        { id: 'c2-12', open: 2462.0, high: 2462.5, low: 2457.2, close: 2458.0 },
        { id: 'c2-13', open: 2458.0, high: 2458.6, low: 2452.0, close: 2453.2, highlight: 'bear', tag: 'Breakdown' },
        { id: 'c2-14', open: 2453.2, high: 2456.4, low: 2452.4, close: 2455.8 },
        { id: 'c2-15', open: 2455.8, high: 2458.8, low: 2455.2, close: 2458.0 },
        { id: 'c2-16', open: 2458.0, high: 2460.8, low: 2457.5, close: 2460.1 },
        { id: 'c2-17', open: 2460.9, high: 2463.0, low: 2455.4, close: 2455.9, highlight: 'trigger', tag: 'Bear Engulfing' },
        { id: 'c2-18', open: 2455.9, high: 2456.5, low: 2451.8, close: 2452.6, highlight: 'bear', tag: 'Entry Triggered' },
        { id: 'c2-19', open: 2452.6, high: 2453.2, low: 2448.0, close: 2448.8 },
        { id: 'c2-20', open: 2448.8, high: 2449.5, low: 2444.2, close: 2445.0 },
        { id: 'c2-21', open: 2445.0, high: 2445.8, low: 2440.5, close: 2441.2 },
        { id: 'c2-22', open: 2441.2, high: 2442.0, low: 2437.8, close: 2438.4 },
        { id: 'c2-23', open: 2438.4, high: 2439.2, low: 2435.2, close: 2436.2, highlight: 'bear', tag: 'TP +2R' },
      ],
    },
  },
  {
    id: 'kasus-3',
    number: '10.3',
    title: 'Kasus 3 — BUY di Dasar Range: Bullish Engulfing',
    verdict: 'VALID',
    direction: 'BUY',
    orderType: 'Buy Stop',
    entry: 2415.7,
    sl: 2409.0,
    tp: 2429.1,
    rr: '1 : 2.0',
    lot: '0.07 lot',
    resultR: '+2R',
    resultUsd: '+USD 93.8',
    context:
      'Harga memantul tiga kali antara support ≈ 2410 dan resistance ≈ 2430 tanpa tren jelas. Pada kunjungan ketiga ke dasar range, muncul pola penolakan.',
    triggerDetail:
      'Candle bearish kecil (body 2413.6 → 2412.0) diikuti bullish engulfing: O 2411.6, H 2415.2, L 2410.4, C 2414.4 (body 2.8, menelan body sebelumnya 1.6). Low 2410.4 tepat di area support.',
    whyValidOrInvalid: [
      'Konteks: pasar sideways; strategi range sesuai dengan kondisi, bukan melawan tren.',
      'Lokasi: dasar range (support teruji berulang), bukan di tengah range.',
      'Trigger: bullish engulfing di tepi range.',
      'Risiko: SL 2409.0 di bawah support & low engulfing; TP 2429.1 tepat sebelum resistance 2430.',
    ],
    invalidationPlan:
      'Close di bawah 2409.0 berarti support gagal dan range kemungkinan pecah ke bawah; ide beli dibatalkan. Dalam skenario ini TP tercapai: +2R.',
    dataset: {
      id: 'case-3-chart',
      title: 'Studi Kasus 3 — BUY di Dasar Range: Bullish Engulfing (M30/H1)',
      subtitle: 'Gambar 10.3 — Range 2410–2430, BUY pada pantulan ketiga di support.',
      timeframe: 'M30 / H1 Simulasi',
      yDomain: [2405, 2435],
      levels: [
        { id: 'c3-res', label: 'Resistance range ≈ 2430', price: 2430, color: 'crimson' },
        { id: 'c3-tp', label: 'TP 2429.1', price: 2429.1, color: 'emerald' },
        { id: 'c3-entry', label: 'Entry 2415.7', price: 2415.7, color: 'slate' },
        { id: 'c3-sup', label: 'Support range ≈ 2410', price: 2410, color: 'emerald' },
        { id: 'c3-sl', label: 'SL 2409.0', price: 2409.0, color: 'crimson' },
      ],
      rrBox: { startIndex: 19, endIndex: 26, entry: 2415.7, sl: 2409.0, tp: 2429.1 },
      callouts: [
        { candleIndex: 8, title: 'Pantulan Range #2', detail: 'Harga menolak batas atas 2430.', tone: 'crimson', position: 'top' },
        { candleIndex: 18, title: 'Bullish Engulfing (ke-3)', detail: 'O 2411.6, H 2415.2, L 2410.4, C 2414.4 di support.', tone: 'blue', position: 'bottom' },
        { candleIndex: 26, title: 'TP Tercapai (+2R)', detail: 'Target 2429.1 tepat sebelum resistance 2430.', tone: 'emerald', position: 'top' },
      ],
      candles: [
        { id: 'c3-1', open: 2419.5, high: 2424.0, low: 2419.0, close: 2423.4 },
        { id: 'c3-2', open: 2423.4, high: 2429.0, low: 2422.8, close: 2428.2 },
        { id: 'c3-3', open: 2428.2, high: 2429.6, low: 2424.0, close: 2424.8 },
        { id: 'c3-4', open: 2424.8, high: 2425.2, low: 2418.2, close: 2418.8 },
        { id: 'c3-5', open: 2418.8, high: 2419.4, low: 2412.0, close: 2412.6 },
        { id: 'c3-6', open: 2412.6, high: 2417.5, low: 2410.5, close: 2416.8 },
        { id: 'c3-7', open: 2416.8, high: 2423.0, low: 2416.2, close: 2422.4 },
        { id: 'c3-8', open: 2422.4, high: 2428.8, low: 2421.8, close: 2428.0 },
        { id: 'c3-9', open: 2428.0, high: 2429.8, low: 2423.8, close: 2424.4 },
        { id: 'c3-10', open: 2424.4, high: 2425.0, low: 2417.5, close: 2418.2 },
        { id: 'c3-11', open: 2418.2, high: 2418.8, low: 2411.5, close: 2412.4 },
        { id: 'c3-12', open: 2412.4, high: 2418.6, low: 2410.8, close: 2418.0 },
        { id: 'c3-13', open: 2418.0, high: 2425.0, low: 2417.4, close: 2424.4 },
        { id: 'c3-14', open: 2424.4, high: 2429.2, low: 2423.8, close: 2428.6 },
        { id: 'c3-15', open: 2428.6, high: 2429.4, low: 2422.0, close: 2422.8 },
        { id: 'c3-16', open: 2422.8, high: 2423.4, low: 2416.0, close: 2416.8 },
        { id: 'c3-17', open: 2416.8, high: 2417.4, low: 2413.0, close: 2413.6 },
        { id: 'c3-18', open: 2413.6, high: 2414.2, low: 2411.4, close: 2412.0 },
        { id: 'c3-19', open: 2411.6, high: 2415.2, low: 2410.4, close: 2414.4, highlight: 'trigger', tag: 'Bull Engulfing' },
        { id: 'c3-20', open: 2414.4, high: 2418.6, low: 2413.8, close: 2418.0, highlight: 'bull', tag: 'Entry Triggered' },
        { id: 'c3-21', open: 2418.0, high: 2422.0, low: 2417.4, close: 2421.4 },
        { id: 'c3-22', open: 2421.4, high: 2425.5, low: 2420.8, close: 2424.8 },
        { id: 'c3-23', open: 2424.8, high: 2428.5, low: 2424.2, close: 2427.9 },
        { id: 'c3-24', open: 2427.9, high: 2428.6, low: 2425.2, close: 2426.0 },
        { id: 'c3-25', open: 2426.0, high: 2428.2, low: 2425.4, close: 2427.6 },
        { id: 'c3-26', open: 2427.6, high: 2429.8, low: 2427.0, close: 2429.4, highlight: 'bull', tag: 'TP +2R' },
      ],
    },
  },
  {
    id: 'kasus-4',
    number: '10.4',
    title: 'Kasus 4 — Breakout Palsu (Fakeout): Setup TIDAK Valid',
    verdict: 'TIDAK VALID',
    direction: 'BUY (Tidak Valid)',
    orderType: 'Buy Stop tanpa menunggu close',
    entry: 2430.6,
    sl: 2425.5,
    tp: 2440.8,
    rr: '1 : 2.0',
    lot: '0.09 lot',
    resultR: '-1R',
    resultUsd: '-USD 45.9',
    context:
      'Harga menguji resistance 2430 beberapa kali dan ditolak. Trader membeli “breakout” dengan buy stop di atas level tanpa menunggu penutupan candle.',
    triggerDetail:
      'Candle breakout gagal: O 2428.6, H 2434.2, L 2427.9, C 2428.4. Wick atas 5.6 (≈ 89% dari range candle 6.3), body hanya 0.2, dan close di dalam range! Buy stop 2430.6 terpicu oleh wick, lalu harga berbalik menghantam SL 2425.5.',
    whyValidOrInvalid: [
      'Belum ada penutupan di luar level: candle close di 2428.4, di bawah resistance 2430.',
      'Candle penolakan: wick atas 5.6 menunjukkan penjual menolak harga tinggi, bukan kekuatan pembeli.',
      'Tanpa konfirmasi/retest: entry mengejar harga di titik terburuk tepat di atas level yang belum teruji.',
      'Cara lebih baik: tunggu close di atas 2430 + retest, atau baca sebagai sinyal penolakan di tepi range.',
    ],
    invalidationPlan:
      'Setup ini seharusnya TIDAK PERNAH diambil sejak awal karena gagal pada Pilar 3 (belum close di luar level & wick penolakan berlawanan arah).',
    dataset: {
      id: 'case-4-chart',
      title: 'Studi Kasus 4 — Breakout Palsu (Fakeout): Setup TIDAK Valid (M30/H1)',
      subtitle: 'Gambar 10.4 — Trader membeli breakout 2430 dengan buy stop; wick memicu entry lalu harga berbalik menyentuh SL.',
      timeframe: 'M30 / H1 Simulasi',
      yDomain: [2412, 2440],
      levels: [
        { id: 'c4-buy', label: 'Buy stop 2430.6', price: 2430.6, color: 'slate' },
        { id: 'c4-res', label: 'Resistance 2430 (diuji 3×)', price: 2430.0, color: 'crimson' },
        { id: 'c4-sl', label: 'SL 2425.5 (kena)', price: 2425.5, color: 'crimson', dashed: true },
      ],
      rrBox: { startIndex: 16, endIndex: 20, entry: 2430.6, sl: 2425.5, tp: 2430.6 },
      callouts: [
        { candleIndex: 16, title: 'Fakeout Wick', detail: 'Wick tembus 2434.2, tapi close 2428.4 di dalam range!', tone: 'crimson', position: 'top' },
        { candleIndex: 19, title: 'SL Tersentuh (-1R)', detail: 'Harga kembali ke range dan menyapu SL 2425.5.', tone: 'crimson', position: 'bottom' },
      ],
      candles: [
        { id: 'c4-1', open: 2418.0, high: 2421.8, low: 2417.5, close: 2421.0 },
        { id: 'c4-2', open: 2421.0, high: 2425.0, low: 2420.5, close: 2424.2 },
        { id: 'c4-3', open: 2424.2, high: 2428.2, low: 2423.8, close: 2427.6 },
        { id: 'c4-4', open: 2427.6, high: 2429.8, low: 2426.8, close: 2429.2 },
        { id: 'c4-5', open: 2429.2, high: 2429.6, low: 2426.4, close: 2427.2 },
        { id: 'c4-6', open: 2427.2, high: 2427.8, low: 2424.8, close: 2425.6 },
        { id: 'c4-7', open: 2425.6, high: 2426.4, low: 2423.8, close: 2424.6 },
        { id: 'c4-8', open: 2424.6, high: 2427.8, low: 2424.2, close: 2427.2 },
        { id: 'c4-9', open: 2427.2, high: 2429.8, low: 2426.8, close: 2429.0 },
        { id: 'c4-10', open: 2429.0, high: 2429.5, low: 2426.8, close: 2427.4 },
        { id: 'c4-11', open: 2427.4, high: 2428.0, low: 2425.0, close: 2425.8 },
        { id: 'c4-12', open: 2425.8, high: 2426.5, low: 2424.2, close: 2425.0 },
        { id: 'c4-13', open: 2425.0, high: 2427.8, low: 2424.6, close: 2427.2 },
        { id: 'c4-14', open: 2427.2, high: 2429.2, low: 2426.6, close: 2428.6 },
        { id: 'c4-15', open: 2428.6, high: 2430.0, low: 2427.8, close: 2429.2 },
        { id: 'c4-16', open: 2429.2, high: 2429.6, low: 2427.8, close: 2428.6 },
        { id: 'c4-17', open: 2428.6, high: 2434.2, low: 2427.9, close: 2428.4, highlight: 'trigger', tag: 'Fakeout' },
        { id: 'c4-18', open: 2428.4, high: 2429.0, low: 2426.0, close: 2426.6 },
        { id: 'c4-19', open: 2426.6, high: 2427.2, low: 2424.4, close: 2425.0, highlight: 'bear', tag: 'SL Kena' },
        { id: 'c4-20', open: 2425.0, high: 2425.6, low: 2421.8, close: 2422.4 },
        { id: 'c4-21', open: 2422.4, high: 2423.0, low: 2419.0, close: 2419.8 },
        { id: 'c4-22', open: 2419.8, high: 2420.5, low: 2416.8, close: 2417.6 },
      ],
    },
  },
];
