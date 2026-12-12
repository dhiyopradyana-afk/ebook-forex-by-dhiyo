import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import {
  BEARISH_STRUCTURE_CHART,
  BULLISH_STRUCTURE_CHART,
  CASE_STUDIES,
  COVER_HERO_CANDLES,
  FLIP_ZONE_CHART,
  INVALID_SETUP_CHART,
  SIDEWAYS_RANGE_CHART,
  VALID_SETUP_CHART,
} from '../data/chartDatasets';
import { COMMON_ERRORS, FUNDAMENTAL_FACTORS } from '../data/ebookContent';
import { AnimatedCandlestickChart } from './AnimatedCandlestickChart';
import {
  CandleAnatomyLab,
  ChecklistAndJournalLab,
  ErrorDiagnosticQuiz,
  ExpectancySimulator,
  GlossaryExplorer,
  PatternInteractiveLab,
  RiskAndPositionCalculator,
  SessionAndPipSimulator,
  SetupValidatorLab,
} from './InteractiveLabs';
import {
  EntryTypesVisual,
  FundamentalBalanceVisual,
  MarketStructureVisualizer,
  MistakeAnatomyVisual,
  MultiTimeframeCandleVisual,
  RangeCompressionAndFakeoutVisual,
  TrendWaveAndWeaknessVisual,
} from './ChapterVisuals';
import { PatternGallery } from './PatternGallery';

interface ChapterReaderProps {
  chapterId: string;
  onNavigate: (chapterId: string) => void;
}

const BullishChecklistWidget: React.FC = () => {
  const questions = [
    'Struktur timeframe utama HH–HL (atau breakout yang diterima di atas level)?',
    'Harga berada di zona dukungan (support / zona flip / swing low), bukan di tengah ruang kosong?',
    'Ada trigger: pin bar / engulfing / inside bar breakout yang sudah close?',
    'Stop loss logis di bawah titik yang membatalkan ide, dan risk-reward ≥ 1:2?',
    'Tidak ada rilis berita besar dalam waktu dekat yang belum diperhitungkan?',
  ];
  const [checks, setChecks] = useState<boolean[]>([false, false, false, false, false]);
  const allChecked = checks.every(Boolean);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 my-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h4 className="text-base font-semibold text-slate-900 dark:text-white">
          5.6 Checklist Bullish yang Valid
        </h4>
        <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
          {checks.filter(Boolean).length} / 5 terpenuhi
        </span>
      </div>
      <div className="space-y-2">
        {questions.map((q, i) => (
          <label
            key={q}
            className="flex items-start gap-3 p-2.5 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={checks[i]}
              onChange={() => setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
              className="mt-0.5 h-4 w-4 accent-emerald-600 cursor-pointer"
            />
            <span className="text-sm text-slate-700 dark:text-slate-300">
              <span className="font-mono-num text-xs text-slate-400 mr-1.5">{i + 1}.</span>
              {q}
            </span>
          </label>
        ))}
      </div>
      {allChecked && (
        <div className="mt-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 text-xs font-medium text-emerald-800 dark:text-emerald-200">
          Semua 5 syarat bullish terpenuhi — setup layak masuk rencana eksekusi.
        </div>
      )}
    </div>
  );
};

export const ChapterReader: React.FC<ChapterReaderProps> = ({ chapterId, onNavigate }) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  if (chapterId === 'cover') {
    return (
      <div className="space-y-10 animate-chapter-enter">
        {/* Hero Cover Inspired Directly by PDF Page 1 */}
        <section className="rounded-2xl bg-[#0B192C] text-white border border-slate-800 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#E5B84B] mb-3">
                  EBOOK EDUKASI TRADING · XAUUSD
                </div>
                <div className="w-16 h-1 bg-[#C89B2B] mb-6" />
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-balance">
                  Membaca Candlestick &amp; Price Action pada{' '}
                  <span className="text-[#E5B84B]">XAUUSD</span>
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  Teori mendalam, analisis bullish – bearish – sideways, validitas setup, serta studi kasus
                  entry, stop loss, take profit, dan invalidasi — lengkap dengan animasi setiap candlestick yang bergerak.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('bab-1')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#C89B2B] text-[#0B192C] hover:bg-[#dfb03b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Mulai Membaca Bab 1</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('bab-10')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-600 text-slate-200 hover:border-[#E5B84B] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#E5B84B]" />
                    <span>Replay Studi Kasus</span>
                  </button>
                </div>

                <div className="text-xs text-slate-400">
                  Edisi Desember 2026 · Semua chart menggunakan data simulasi · Bukan saran investasi
                </div>
              </div>
            </div>

            {/* Live Animated Cover Candlestick Chart */}
            <div className="lg:col-span-6 p-4 sm:p-6 bg-[#081322] flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-800">
              <AnimatedCandlestickChart
                dataset={{
                  id: 'hero-xauusd',
                  title: 'Pergerakan Simulasi XAUUSD (Tren Naik HH–HL)',
                  subtitle: 'Arahkan kursor ke candle mana saja atau klik Putar untuk melihat pembentukan tiap candle.',
                  timeframe: 'H1 Simulasi',
                  candles: COVER_HERO_CANDLES,
                  yDomain: [2380, 2444],
                }}
                height={310}
                compact
                autoPlay
                loopPlayback={false}
              />
            </div>
          </div>
        </section>

        {/* Peta Isi (Halaman 5) */}
        <section className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">SEBELUM ANDA MULAI</div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Tentang Ebook Ini &amp; Peta Isi
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed max-w-3xl">
              Ebook interaktif ini disusun untuk trader yang ingin memahami candlestick dan price action secara
              terstruktur, dengan <strong>XAUUSD (emas terhadap dolar AS)</strong> sebagai instrumen utama.
              Setiap konsep dilengkapi teori, visualisasi candlestick animasi, dan laboratorium interaktif.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Kebutuhan Anda</th>
                  <th className="py-3 px-4 font-semibold">Dijawab di</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  { need: 'Penjelasan teori mendalam dalam bentuk bab dan subbab', target: 'Bab 1 – 4 (dasar) dan seluruh bab berikutnya', id: 'bab-1' },
                  { need: 'Ilustrasi chart candlestick bergerak & simulasi pembentukan', target: 'Seluruh chart interaktif, terutama Bab 2 – 7 dan Bab 10', id: 'bab-2' },
                  { need: 'Galeri lengkap 24 pola entry (Candlestick, Chart, Breakout, SMC)', target: 'Menu Galeri Pola Entry (dengan animasi & aturan SL/TP)', id: 'galeri-pola' },
                  { need: 'Analisis bullish, bearish, dan sideways', target: 'Bab 5 (bullish), Bab 6 (bearish), Bab 7 (sideways)', id: 'bab-5' },
                  { need: 'Alasan sebuah setup valid atau tidak valid', target: 'Bab 8 (validitas setup) dan Bab 10 (studi kasus)', id: 'bab-8' },
                  { need: 'Studi kasus entry, stop loss, take profit, invalidasi', target: 'Bab 9 (konsep & kalkulator) dan Bab 10 (4 studi kasus)', id: 'bab-9' },
                  { need: 'Kesalahan umum trader dan cara menghindarinya', target: 'Bab 11 (14 kesalahan & kuis)', id: 'bab-11' },
                  { need: 'Rencana trading, jurnal, latihan, glosarium', target: 'Bab 12 dan Lampiran Glosarium', id: 'bab-12' },
                ].map((row) => (
                  <tr key={row.need} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-4 text-slate-800 dark:text-slate-200">{row.need}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(row.id)}
                        className="text-left font-medium text-[#0E223D] dark:text-[#E5B84B] hover:underline cursor-pointer"
                      >
                        {row.target}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Konvensi & Catatan Risiko */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Konvensi yang Dipakai</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
              <li><strong>Warna candle:</strong> hijau = bullish (Close lebih tinggi dari Open), merah = bearish (Close lebih rendah dari Open).</li>
              <li><strong>Angka harga:</strong> ditulis dengan titik sebagai desimal, misalnya <span className="font-mono-num font-semibold">2401.30</span>.</li>
              <li><strong>R (Risk):</strong> jarak risiko dari entry ke stop loss. “+2R” berarti keuntungan dua kali risiko.</li>
              <li><strong>Timeframe:</strong> M15, M30, H1, H4, D1 berarti candle 15 menit, 30 menit, 1 jam, 4 jam, dan harian.</li>
              <li><strong>Waktu sesi:</strong> ditulis dalam WIB dan bersifat perkiraan (bergeser ±1 jam saat daylight saving AS/Eropa).</li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 p-6 space-y-3">
            <h3 className="text-lg font-bold text-amber-900 dark:text-amber-200">Catatan Penting Data &amp; Risiko</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Semua chart dalam ebook ini dibuat dari <strong>data simulasi (ilustrasi)</strong> agar pola terlihat jelas;
              bukan data historis XAUUSD sebenarnya. Skenario yang berakhir di take profit ditampilkan untuk menjelaskan logika,
              bukan jaminan hasil. Dalam praktik banyak trade berakhir di stop loss, dan itu normal.
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Ebook ini bersifat edukasi, bukan saran investasi. Trading emas dengan leverage berisiko tinggi. Uji semua konsep
              di akun demo dan dengan data historis Anda sendiri.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (chapterId === 'bab-1') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 1 · PENGANTAR PASAR EMAS</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-balance">
            Mengenal XAUUSD dan Dasar Candlestick
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Sebelum membaca pola, kita perlu paham apa yang sebenarnya diperdagangkan, apa yang menggerakkannya, dan mengapa candlestick menjadi bahasa utama pembacaan harga.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">1.1 Apa itu XAUUSD</h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>XAU</strong> adalah kode standar internasional (ISO 4217) untuk satu troy ounce emas, dan <strong>USD</strong> adalah dolar AS.
            Kuotasi XAUUSD menyatakan berapa dolar AS yang dibutuhkan untuk membeli satu troy ounce (±31,1 gram) emas. Jika XAUUSD berada di{' '}
            <span className="font-mono-num font-semibold">2401.30</span>, artinya satu ons emas dihargai USD 2.401,30.
          </p>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Pada kebanyakan broker CFD/forex, satu lot standar setara dengan <strong>100 ons</strong>. Konsekuensinya, setiap pergerakan harga sebesar USD 1,00 pada 1 lot mengubah profit/loss sebesar USD 100; pada 0.10 lot sebesar USD 10; dan pada 0.01 lot sebesar USD 1.
          </p>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">Contoh XAUUSD:</strong> Harga naik dari{' '}
            <span className="font-mono-num">2401.30</span> ke <span className="font-mono-num">2407.60</span> = pergerakan{' '}
            <span className="font-mono-num font-semibold">6.30 dolar</span>. Pada 0.05 lot (5 ons) hasilnya{' '}
            <span className="font-mono-num">6.30 × 5 = USD 31.50</span>. Pada 1 lot hasilnya{' '}
            <span className="font-mono-num">6.30 × 100 = USD 630</span>.
          </div>
        </section>

        <SessionAndPipSimulator />

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">1.2 Faktor-Faktor yang Menggerakkan Harga Emas</h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Candlestick merekam <em>hasil</em> dari tarik-menarik pembeli dan penjual; faktor fundamental menjelaskan <em>mengapa</em> tarik-menarik itu terjadi.
          </p>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Faktor</th>
                  <th className="py-3 px-4 font-semibold">Kecenderungan Umum</th>
                  <th className="py-3 px-4 font-semibold">Catatan untuk Trader</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {FUNDAMENTAL_FACTORS.map((item) => (
                  <tr key={item.factor}>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">{item.factor}</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{item.tendency}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FundamentalBalanceVisual />
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">1.4 Mengapa Candlestick</h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Setiap candlestick adalah ringkasan satu periode waktu: di mana harga dibuka, seberapa tinggi dan seberapa rendah ia sempat pergi, dan di mana ia ditutup. Bentuk grafik ini secara tradisi dikaitkan dengan pedagang beras di Jepang pada abad ke-18 dan dipopulerkan oleh Steve Nison pada 1990-an.
          </p>
          <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/25 p-4 text-sm text-slate-700 dark:text-slate-300">
            <strong className="text-blue-950 dark:text-blue-200 block mb-1">Prinsip Dasar Sepanjang Ebook Ini</strong>
            Candlestick tidak <em>meramal</em>; ia <em>merekam</em>. Pola hanya bernilai bila muncul di <strong>lokasi</strong> yang tepat, searah (atau jelas melawan) <strong>konteks</strong> yang terbaca, dan disertai rencana risiko yang tertulis.
          </div>
        </section>
      </div>
    );
  }

  if (chapterId === 'bab-2') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 2 · ANATOMI CANDLE</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Anatomi Candlestick</h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Satu candle terdiri dari empat harga dan tiga bagian visual. Menguasai anatomi ini membuat semua pola pada bab berikutnya terasa masuk akal, bukan hafalan.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">2.1 Empat Harga: OHLC</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              <li><strong>Open</strong> — harga pertama pada periode tersebut.</li>
              <li><strong>High</strong> — harga tertinggi yang tercapai.</li>
              <li><strong>Low</strong> — harga terendah yang tercapai.</li>
              <li><strong>Close</strong> — harga terakhir saat periode berakhir. Close adalah harga paling penting karena menunjukkan di mana pihak yang menang “mengunci” hasilnya.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">2.2 Body dan Wick (Shadow)</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              <li><strong>Body panjang</strong> = satu pihak mendominasi sepanjang periode (momentum).</li>
              <li><strong>Body pendek</strong> = tarik-menarik seimbang atau pasar ragu-ragu.</li>
              <li><strong>Wick atas panjang</strong> = harga tinggi ditolak; penjual masuk di atas.</li>
              <li><strong>Wick bawah panjang</strong> = harga rendah ditolak; pembeli masuk di bawah.</li>
            </ul>
          </div>
        </section>

        <CandleAnatomyLab />

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">2.3 Menghitung Anatomi Satu Candle</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300 space-y-1.5">
            <div className="font-semibold text-slate-900 dark:text-white font-mono-num">
              Contoh XAUUSD — candle H1: O 2401.30, H 2409.80, L 2399.10, C 2407.60
            </div>
            <p>
              Range = <span className="font-mono-num">2409.80 − 2399.10 = 10.70</span>. Body ={' '}
              <span className="font-mono-num">2407.60 − 2401.30 = 6.30</span> (58,9% dari range). Wick atas ={' '}
              <span className="font-mono-num">2.20</span> (20,6%). Wick bawah = <span className="font-mono-num">2.20</span> (20,6%).
            </p>
            <p>
              <strong>Pembacaan:</strong> Close dekat High dan body mendominasi → pembeli menguasai jam tersebut.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">2.4 Rasio Body terhadap Range</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Body / Range</th>
                  <th className="py-3 px-4 font-semibold">Karakter</th>
                  <th className="py-3 px-4 font-semibold">Arti Umum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-3 px-4 font-mono-num font-semibold">≥ 70%</td>
                  <td className="py-3 px-4">Candle momentum (marubozu)</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">Dominasi satu pihak; sering muncul di breakout yang kuat.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono-num font-semibold">30% – 70%</td>
                  <td className="py-3 px-4">Candle normal</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">Perlu konteks lokasi dan tren untuk ditafsirkan.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono-num font-semibold">≤ 30% + wick panjang</td>
                  <td className="py-3 px-4">Candle penolakan / indecision</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">Pin bar, doji, hammer; bermakna di level penting.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 p-5 space-y-2">
          <h3 className="text-base font-bold text-amber-900 dark:text-amber-200">2.5 Timeframe &amp; Tunggu Candle Selesai (Close)</h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Satu candle H4 merangkum empat candle H1, dan satu candle harian merangkum enam candle H4. Candle yang masih berjalan bisa berubah total sebelum ditutup — sebuah wick “penolakan” bisa berubah menjadi candle marubozu dalam beberapa menit terakhir. Putar visualisasi di bawah untuk melihat bagaimana 4 candle H1 menyusun 1 candle H4 secara langsung.
          </p>
        </section>

        <MultiTimeframeCandleVisual />
      </div>
    );
  }

  if (chapterId === 'bab-3') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 3 · POLA CANDLESTICK</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Pola Candlestick Penting</h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Pola candlestick adalah cerita singkat tentang pergeseran kendali antara pembeli dan penjual. Pilih salah satu dari 10 pola di bawah untuk memutar animasi pembentukannya candle demi candle.
          </p>
        </header>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">3.1 Tiga Syarat Sebelum Pola Dianggap Bermakna</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">1. Lokasi</div>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">Pola muncul di level penting (support/resistance, zona flip, swing high/low), bukan di ruang kosong.</p>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">2. Konteks</div>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">Ada tren atau pergerakan sebelumnya yang bisa “dibalik” atau “dilanjutkan”.</p>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">3. Konfirmasi / Trigger</div>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">Harga benar-benar bergerak melewati titik pemicu (menembus high/low pola).</p>
            </div>
          </div>
        </section>

        <PatternInteractiveLab />

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">3.5 Konteks Lebih Penting Daripada Pola</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Pola</th>
                  <th className="py-3 px-4 font-semibold">Konteks yang Memperkuat</th>
                  <th className="py-3 px-4 font-semibold">Konteks yang Melemahkan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-3 px-4 font-semibold">Pin bar bullish</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Di support/zona flip, setelah pullback pada tren naik</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Di tengah ruang kosong, melawan tren turun kuat</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Bearish engulfing</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Di resistance atau retest breakdown, setelah kenaikan</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Di dasar range atau tepat di atas support besar</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Inside bar</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Searah tren, dekat level penting</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Di tengah range sempit tanpa arah</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Doji</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Di ujung pergerakan panjang dan di level kunci</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Di tengah konsolidasi (hanya noise)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="rounded-xl border border-[#C89B2B]/40 bg-amber-50/60 dark:bg-amber-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9A7214] dark:text-[#E5B84B]">ENSIKLOPEDIA POLA ENTRY</div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              Ingin melihat lebih banyak pola seperti Fakey, Bull Flag, Order Block, FVG, hingga Quasimodo?
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('galeri-pola')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#0E223D] text-white dark:bg-[#C89B2B] dark:text-[#0B192C] hover:opacity-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Buka Galeri 24 Pola Entry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (chapterId === 'galeri-pola') {
    return <PatternGallery />;
  }

  if (chapterId === 'bab-4') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 4 · TATA BAHASA PASAR</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Struktur Pasar, Tren, dan Level Harga
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Pola candlestick adalah “huruf”; struktur pasar adalah “tata bahasanya”. Bab ini membahas cara menentukan tren dan level tempat pola layak diperhatikan.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">4.1 Swing High dan Swing Low</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Swing high</strong> adalah puncak lokal: sebuah candle dengan high lebih tinggi dari candle di kiri dan kanannya. <strong>Swing low</strong> adalah lembah lokal dengan low lebih rendah dari tetangganya (fraktal tiga candle). Semakin besar timeframe, semakin signifikan swing-nya.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">4.3 Break of Structure (BOS) &amp; Perubahan Karakter</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Break of Structure</strong> terjadi ketika harga <em>close</em> melewati swing sebelumnya searah tren (kelanjutan). Ketika tren naik gagal membuat HH lalu menembus HL terakhir, itulah tanda <strong>perubahan karakter</strong> — struktur tidak lagi utuh dan level tersebut menjadi batas invalidasi.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">4.2 Mendefinisikan Tren</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Kondisi</th>
                  <th className="py-3 px-4 font-semibold">Struktur Swing</th>
                  <th className="py-3 px-4 font-semibold">Pembacaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-400">Tren naik (bullish)</td>
                  <td className="py-3 px-4 font-mono-num">Higher High (HH) &amp; Higher Low (HL)</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">Pembeli konsisten menerima harga lebih tinggi; pullback dibeli di titik lebih tinggi.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-rose-700 dark:text-rose-400">Tren turun (bearish)</td>
                  <td className="py-3 px-4 font-mono-num">Lower High (LH) &amp; Lower Low (LL)</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">Penjual konsisten menolak rally di titik lebih rendah.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-amber-700 dark:text-amber-400">Sideways (range)</td>
                  <td className="py-3 px-4 font-mono-num">Swing high &amp; low relatif sejajar</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">Keseimbangan; harga memantul di antara dua batas.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <MarketStructureVisualizer />

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">4.4 Support, Resistance, dan Prinsip Flip</h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Perlakukan support dan resistance sebagai <strong>zona (rentang)</strong>, bukan garis tipis. Ketika harga menembus dan diterima (<em>close</em> dan bertahan) di sisi lain, peran level berbalik: resistance lama menjadi support baru (<strong>flip</strong>).
          </p>
          <AnimatedCandlestickChart dataset={FLIP_ZONE_CHART} height={360} autoPlay />
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300">
            <strong>Contoh XAUUSD — Gambar 4.1:</strong> Zona <span className="font-mono-num">2418.5–2421.5</span> menolak harga dua kali (<span className="font-mono-num">≈2418.2</span> dan <span className="font-mono-num">≈2419.2</span>). Harga kemudian close jelas di atas zona dan melaju ke <span className="font-mono-num">2431</span>. Saat kembali turun (retest), low berada di <span className="font-mono-num">2420.7</span> lalu memantul naik — atap menjadi lantai.
          </div>
        </section>

        <section className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/25 p-5 space-y-2">
          <h3 className="text-base font-bold text-blue-950 dark:text-blue-200">4.5 Level Psikologis pada XAUUSD</h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Angka bulat kelipatan 50 dan 100 (<span className="font-mono-num">2400, 2450, 2500</span>) sering menjadi magnet order, target, dan stop. Gabungkan dengan high/low hari sebelumnya, high/low sesi Asia, dan swing H4/D1 untuk menemukan area <strong>confluence</strong>.
          </p>
        </section>
      </div>
    );
  }

  if (chapterId === 'bab-5') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 5 · TREN NAIK</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Analisis Bullish</h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Bullish berarti pembeli mengendalikan harga. Kenali ciri tren naik sehat, fase impuls–koreksi–lanjutan, serta kapan ide bullish harus ditinggalkan.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">5.1 Ciri Tren Naik yang Sehat</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              <li><strong>Struktur:</strong> rangkaian Higher High dan Higher Low terjaga.</li>
              <li><strong>Candle:</strong> kenaikan didominasi body bullish besar; koreksi bertubuh kecil dengan banyak wick bawah.</li>
              <li><strong>Pullback dangkal–sedang:</strong> koreksi berhenti di atas swing low sebelumnya atau zona flip.</li>
              <li><strong>Breakout bertahan:</strong> level ditembus dilanjutkan retest yang ditahan.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">5.2 Fase Impuls, Koreksi, Lanjutan</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Tren naik bergerak seperti gelombang: <strong>impuls</strong> (dorongan naik), <strong>koreksi/pullback</strong> (penurunan sebagian), lalu <strong>lanjutan</strong> ke high baru. Peluang risiko-terkontrol ada di akhir koreksi ketika harga menyentuh zona dukungan dan muncul pin bar atau engulfing.
            </p>
          </div>
        </section>

        <AnimatedCandlestickChart dataset={BULLISH_STRUCTURE_CHART} height={360} autoPlay />

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300">
          <strong>Contoh XAUUSD — Gambar 5.1:</strong> Swing high: <span className="font-mono-num">2398.4 → 2410.2 → 2425.8 → 2437.2</span>. Swing low: <span className="font-mono-num">2390.1 → 2401.3 → 2415.7</span>. Selama harga tidak close di bawah HL terakhir (<span className="font-mono-num font-semibold">2415.7</span>), struktur bullish tetap utuh.
        </div>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">5.5 Tanda-Tanda Bullish Melemah</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            <li>Gagal membuat HH baru (muncul Lower High).</li>
            <li>Close di bawah HL terakhir (struktur patah).</li>
            <li>Candle penolakan di resistance (shooting star / bearish engulfing).</li>
            <li>Body bullish mengecil sementara wick atas memanjang.</li>
          </ul>
        </section>

        <TrendWaveAndWeaknessVisual mode="bullish" />

        <BullishChecklistWidget />
      </div>
    );
  }

  if (chapterId === 'bab-6') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 6 · TREN TURUN</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Analisis Bearish</h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Bearish berarti penjual mengendalikan harga. Logikanya cermin dari bab bullish, namun XAUUSD memiliki nuansa kecepatan penurunan saat likuidasi atau penguatan dolar.
          </p>
        </header>

        <AnimatedCandlestickChart dataset={BEARISH_STRUCTURE_CHART} height={360} autoPlay />

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300">
          <strong>Contoh XAUUSD — Gambar 6.1:</strong> Swing high: <span className="font-mono-num">2429.6 → 2418.9 → 2403.6</span>. Swing low: <span className="font-mono-num">2421.6 → 2409.4 → 2394.5 → 2382.2</span>. Selama harga tidak close di atas LH terakhir (<span className="font-mono-num font-semibold">2403.6</span>), struktur bearish masih utuh.
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">6.3 Pola Entry dalam Tren Turun</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              <li><strong>Retest dan penolakan:</strong> menembus support, menguji dari bawah, muncul bearish engulfing atau pin bar bearish.</li>
              <li><strong>Lower High yang ditolak:</strong> rally gagal melewati puncak sebelumnya dan membentuk shooting star / evening star.</li>
              <li><strong>Breakout inside bar ke bawah</strong> searah tren dari level penting.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 p-5 space-y-2">
            <h2 className="text-lg font-bold text-amber-900 dark:text-amber-200">6.4 Karakter Khusus Penurunan Emas</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Penurunan emas sering lebih cepat dan tajam dibanding kenaikannya ketika terjadi likuidasi posisi atau penguatan dolar mendadak. Pada momen berita, slippage dan spread melebar lebih terasa — gunakan ukuran lot konservatif dan hindari simetri buta (“jual selalu sama dengan beli terbalik”).
            </p>
          </div>
        </section>

        <TrendWaveAndWeaknessVisual mode="bearish" />
      </div>
    );
  }

  if (chapterId === 'bab-7') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 7 · PASAR KONSOLIDASI</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Analisis Sideways (Range)</h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Sebagian besar waktu pasar tidak bertren. Memahami range membantu Anda mengambil peluang di tepi batas sekaligus mengenali kapan breakout benar-benar valid.
          </p>
        </header>

        <AnimatedCandlestickChart dataset={SIDEWAYS_RANGE_CHART} height={370} autoPlay />

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-sm text-slate-700 dark:text-slate-300 space-y-1">
          <p>
            <strong>Contoh XAUUSD — Gambar 7.1:</strong> Range support <span className="font-mono-num">2440</span>, resistance <span className="font-mono-num">2460</span> (lebar <span className="font-mono-num">20.0</span>). Area beli = 25% bawah (<span className="font-mono-num">2440–2445</span>); area jual = 25% atas (<span className="font-mono-num">2455–2460</span>). Hindari tengah range (<span className="font-mono-num">≈2450</span>).
          </p>
          <p>
            Rencana beli di tepi bawah: Entry <span className="font-mono-num">2442.5</span>, SL <span className="font-mono-num">2437.8</span> (risiko 4.7), TP <span className="font-mono-num">2456.5</span> (reward 14.0) → RR <span className="font-mono-num font-semibold">1 : 3.0</span>. Setelah 3 pantulan, harga close di atas 2460 dan retest bertahan sebagai support.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">7.5 Breakout Valid versus Fakeout</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Aspek</th>
                  <th className="py-3 px-4 font-semibold">Breakout Valid</th>
                  <th className="py-3 px-4 font-semibold">Fakeout (Breakout Palsu)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-3 px-4 font-semibold">Penutupan candle</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Close jelas di luar level</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Wick menembus, close kembali ke dalam range</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Bentuk candle</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Body besar, wick kecil searah breakout</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Wick panjang searah breakout (penolakan)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Setelah breakout</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Retest level tertahan (flip)</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Harga cepat kembali ke dalam range</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Konteks</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Searah bias timeframe besar, kompresi sebelumnya</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Melawan bias besar, atau tepat sebelum berita</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/25 p-5 space-y-1.5">
          <h3 className="text-base font-bold text-blue-950 dark:text-blue-200">7.6 Kompresi &amp; Perkiraan Target (Measured Move)</h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Saat swing high makin rendah dan swing low makin tinggi (segitiga kompresi), breakout besar sering mengikuti — namun tunggu close di luar pola. Heuristik <em>measured move</em>: proyeksikan tinggi range (<span className="font-mono-num">20.0</span>) dari titik breakout (<span className="font-mono-num">2460 → ≈ 2480</span>).
          </p>
        </section>

        <RangeCompressionAndFakeoutVisual />
      </div>
    );
  }

  if (chapterId === 'bab-8') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 8 · FILTER KUALITAS</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Validitas Setup: Valid atau Tidak?
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Banyak kerugian berasal dari mengeksekusi setup yang sejak awal tidak memenuhi syarat. Gunakan kerangka 5 pilar objektif sebelum menekan tombol order.
          </p>
        </header>

        <SetupValidatorLab />

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">8.3 Contoh Visual: Valid versus Tidak Valid (Gambar 8.1)</h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <div className="space-y-3">
              <AnimatedCandlestickChart dataset={VALID_SETUP_CHART} height={310} compact autoPlay />
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-4 text-sm">
                <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200 mb-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mengapa Kiri VALID</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Konteks naik (HH–HL), lokasi di zona flip <span className="font-mono-num">2416–2419.5</span>, trigger berupa pin bar dengan ekor menusuk zona lalu ditolak, serta ruang kenaikan jelas ke atas.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <AnimatedCandlestickChart dataset={INVALID_SETUP_CHART} height={310} compact autoPlay />
              <div className="rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/25 p-4 text-sm">
                <div className="flex items-center gap-2 font-bold text-rose-900 dark:text-rose-200 mb-1">
                  <XCircle className="w-4 h-4" />
                  <span>Mengapa Kanan TIDAK VALID</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Pin bar muncul di tengah penurunan, tidak ada level di dekatnya, dan struktur LH–LL belum patah. Trader yang membeli hanya karena “bentuk candle” akhirnya tersapu stop.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">8.4 Ketika Setup Menjadi Tidak Valid Setelah Entry</h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Setiap setup memiliki <strong>titik pembatal (invalidasi)</strong>: close di bawah low pin bar, close kembali ke dalam range setelah breakout, atau close di bawah HL terakhir. Begitu titik itu tersentuh, setup dinyatakan gagal — tanpa negosiasi, tanpa menggeser stop menjauh.
          </p>
        </section>
      </div>
    );
  }

  if (chapterId === 'bab-9') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 9 · EKSEKUSI &amp; RISIKO</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Entry, Stop Loss, Take Profit, dan Invalidasi
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Analisis yang benar tetap bisa merugi bila eksekusi dan manajemen risikonya buruk. Bab ini mengubah analisis menjadi rencana trade yang terukur.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">9.1 Jenis Entry</h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0E223D] text-white">
                  <th className="py-3 px-4 font-semibold">Jenis Entry</th>
                  <th className="py-3 px-4 font-semibold">Cara Kerja</th>
                  <th className="py-3 px-4 font-semibold">Kelebihan</th>
                  <th className="py-3 px-4 font-semibold">Kekurangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-3 px-4 font-semibold">Breakout (stop order)</td>
                  <td className="py-3 px-4">Pasang buy stop di atas high pola / sell stop di bawah low pola</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Masuk hanya jika harga membuktikan arah</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Rentan fakeout; SL lebih lebar</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Retest (limit order)</td>
                  <td className="py-3 px-4">Pasang order di zona flip menunggu harga kembali menguji</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Entry dekat level, SL ketat, RR lebih baik</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Harga bisa tidak kembali (peluang terlewat)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold">Konfirmasi close</td>
                  <td className="py-3 px-4">Masuk di market setelah candle trigger close</td>
                  <td className="py-3 px-4 text-emerald-700 dark:text-emerald-300">Mengurangi sinyal palsu dari wick</td>
                  <td className="py-3 px-4 text-rose-700 dark:text-rose-300">Entry lebih terlambat; sebagian jarak sudah lewat</td>
                </tr>
              </tbody>
            </table>
          </div>
          <EntryTypesVisual />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">9.2 Stop Loss: Titik Pembatal Ide + Buffer</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Stop loss bukan angka acak seperti “10 dolar”. Untuk buy, letakkan di bawah low pola/zona ditambah <strong>buffer</strong> (sekitar <span className="font-mono-num">0,2–0,5 × ATR(14)</span>) untuk menutup spread dan noise. Jangan pernah memperlebar SL setelah entry.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">9.6 Invalidasi versus Stop Loss</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Stop loss</strong> menutup posisi otomatis di harga tertentu, sedangkan <strong>invalidasi</strong> adalah kondisi analitis yang membuktikan ide salah (misal “close H1 di bawah 2409.0”). Keduanya wajib ditulis sebelum entry.
            </p>
          </div>
        </section>

        <RiskAndPositionCalculator />
      </div>
    );
  }

  if (chapterId === 'bab-10') {
    const activeCase = CASE_STUDIES[activeCaseIdx] ?? CASE_STUDIES[0];

    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 10 · PRAKTIK LANGSUNG</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Studi Kasus: Entry, Stop Loss, Take Profit, dan Invalidasi
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Tiga kasus pertama adalah setup yang valid (BUY, SELL, range), dan kasus keempat adalah contoh breakout palsu yang tidak valid. Putar ulang setiap candle untuk mengamati logikanya.
          </p>
        </header>

        {/* Case Study Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CASE_STUDIES.map((cs, idx) => {
            const selected = idx === activeCaseIdx;
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setActiveCaseIdx(idx)}
                className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#0E223D] text-white border-[#0E223D] dark:bg-[#C89B2B] dark:text-[#0E223D] dark:border-[#C89B2B]'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-num opacity-80 mb-1">
                  <span>{cs.number}</span>
                  <span className={cs.verdict === 'VALID' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                    {cs.resultR}
                  </span>
                </div>
                <div className="text-xs font-bold leading-snug">{cs.direction} · {cs.verdict}</div>
              </button>
            );
          })}
        </div>

        {/* Active Case Chart */}
        <AnimatedCandlestickChart dataset={activeCase.dataset} height={380} autoPlay />

        {/* Case Details & Trade Plan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div>
              <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">{activeCase.number}</div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{activeCase.title}</h2>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Konteks</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activeCase.context}</p>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Trigger</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activeCase.triggerDetail}</p>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {activeCase.verdict === 'VALID' ? 'Mengapa Setup Ini Valid' : 'Mengapa Setup Ini Tidak Valid'}
              </h3>
              <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {activeCase.whyValidOrInvalid.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Invalidasi &amp; Rencana: </strong>
              {activeCase.invalidationPlan}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Parameter Rencana Trade</h3>
            <table className="w-full text-sm border-collapse">
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Arah / Order</td>
                  <td className="py-2.5 font-semibold text-right text-slate-900 dark:text-white">{activeCase.direction} ({activeCase.orderType})</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Entry</td>
                  <td className="py-2.5 font-mono-num font-bold text-right text-slate-900 dark:text-white">{activeCase.entry.toFixed(1)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Stop Loss</td>
                  <td className="py-2.5 font-mono-num font-bold text-right text-rose-600 dark:text-rose-400">{activeCase.sl.toFixed(1)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Take Profit</td>
                  <td className="py-2.5 font-mono-num font-bold text-right text-emerald-600 dark:text-emerald-400">{activeCase.tp.toFixed(1)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Risk-Reward</td>
                  <td className="py-2.5 font-mono-num font-semibold text-right text-slate-900 dark:text-white">{activeCase.rr}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Ukuran Lot (Risiko USD 50)</td>
                  <td className="py-2.5 font-mono-num font-semibold text-right text-slate-900 dark:text-white">{activeCase.lot}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">Hasil Simulasi</td>
                  <td className="py-2.5 font-mono-num font-bold text-right">
                    <span className={activeCase.resultR.startsWith('+') ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                      {activeCase.resultR} ({activeCase.resultUsd})
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <ExpectancySimulator />
      </div>
    );
  }

  if (chapterId === 'bab-11') {
    const sections = [
      { title: '11.1 Kesalahan Analisis', rows: COMMON_ERRORS.analysis },
      { title: '11.2 Kesalahan Manajemen Risiko', rows: COMMON_ERRORS.risk },
      { title: '11.3 Kesalahan Psikologis dan Disiplin', rows: COMMON_ERRORS.psychology },
    ];

    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 11 · DISIPLIN &amp; ANTI-KESALAHAN</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Kesalahan Umum Trader dan Cara Menghindarinya
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Sebagian besar kerugian berulang berasal dari 14 pola perilaku yang sama. Kenali tanda-tandanya dan siapkan aturan penangkalnya sebelum emosi mengambil alih.
          </p>
        </header>

        {sections.map((sec) => (
          <section key={sec.title} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{sec.title}</h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0E223D] text-white">
                    <th className="py-3 px-4 font-semibold w-1/4">Kesalahan</th>
                    <th className="py-3 px-4 font-semibold w-1/3">Mengapa Merugikan</th>
                    <th className="py-3 px-4 font-semibold">Cara Menghindari</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {sec.rows.map((r) => (
                    <tr key={r.no}>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                        {r.no}. {r.title}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{r.why}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-200">{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/25 p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-700 dark:text-blue-300 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-700 dark:text-slate-300">
            <strong className="text-blue-950 dark:text-blue-200 block mb-1">Satu Prinsip Penyaring</strong>
            Sebelum menekan tombol entry, tanyakan: <em>“Jika trade ini kalah, apakah saya masih menganggapnya keputusan yang benar?”</em> Jika jawabannya tidak, berarti setup belum memenuhi syarat.
          </div>
        </div>

        <MistakeAnatomyVisual />

        <ErrorDiagnosticQuiz />
      </div>
    );
  }

  if (chapterId === 'bab-12') {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">BAB 12 · RUTINITAS &amp; JURNAL</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Rencana Trading, Jurnal, dan Latihan
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Pengetahuan baru bernilai bila dijadikan rutinitas. Gunakan checklist, jurnal interaktif di bawah ini, dan 6 latihan terstruktur untuk membangun kebiasaan yang konsisten.
          </p>
        </header>

        <ChecklistAndJournalLab />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">12.3 Contoh Aturan Harian</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              <li>Maksimal 2–3 trade per hari, risiko ≤ 1% per trade.</li>
              <li>Berhenti trading untuk hari itu jika rugi harian mencapai 2–3% modal atau setelah dua loss beruntun.</li>
              <li>Tidak membuka posisi baru 15–30 menit sebelum dan sesudah rilis berita besar (CPI/NFP/FOMC).</li>
              <li>Tidak mengubah SL/TP setelah entry kecuali sesuai aturan yang ditulis sebelumnya.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">12.4 Latihan Terstruktur</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              <li><strong>Latihan 1:</strong> Ambil 20 candle H1 XAUUSD dan kelompokkan: momentum, normal, penolakan.</li>
              <li><strong>Latihan 2:</strong> Tandai swing high/low H4 dan tentukan struktur (HH–HL, LH–LL, atau range).</li>
              <li><strong>Latihan 3:</strong> Cari 3 pin bar bullish di histori dan nilai 5 pilar validitas (Bab 8).</li>
              <li><strong>Latihan 4:</strong> Bandingkan 1 breakout berhasil dengan 1 fakeout.</li>
              <li><strong>Latihan 5 &amp; 6:</strong> Hitung lot untuk SL 8.0, 12.0, 15.0 dolar dan catat 30 trade demo di jurnal.</li>
            </ul>
          </div>
        </section>

        <section className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 p-5 space-y-2">
          <h2 className="text-lg font-bold text-amber-900 dark:text-amber-200">12.5 Penutup &amp; Pengingat Terakhir</h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Keunggulan dalam trading datang dari kombinasi kecil yang diulang secara konsisten: membaca konteks, menunggu lokasi, memakai trigger jelas, menetapkan risiko sebelum entry, dan menghormati titik invalidasi. Seluruh isi ebook ini bersifat edukasi dan bukan nasihat keuangan pribadi.
          </p>
        </section>
      </div>
    );
  }

  // Lampiran — Glosarium
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="text-xs font-semibold text-[#9A7214] dark:text-[#E5B84B]">LAMPIRAN · REFERENSI CEPAT</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Glosarium Istilah Price Action &amp; XAUUSD
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Cari dan filter 21 istilah inti yang digunakan sepanjang ebook ini.
        </p>
      </header>
      <GlossaryExplorer />
    </div>
  );
};
