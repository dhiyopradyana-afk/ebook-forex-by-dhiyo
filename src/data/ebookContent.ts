export interface ChapterNavItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  readMinutes: number;
  summary: string;
}

export const CHAPTERS: ChapterNavItem[] = [
  {
    id: 'cover',
    code: 'Pendahuluan',
    title: 'Tentang Ebook Ini & Peta Isi',
    shortTitle: 'Sampul & Peta Isi',
    readMinutes: 2,
    summary: 'Kerangka membaca candlestick & price action pada XAUUSD beserta konvensi dan catatan risiko.',
  },
  {
    id: 'bab-1',
    code: 'Bab 1',
    title: 'Mengenal XAUUSD dan Dasar Candlestick',
    shortTitle: 'Mengenal XAUUSD',
    readMinutes: 5,
    summary: 'Nilai kontrak per lot, faktor penggerak emas, sesi Asia/London/New York, dan mengapa candlestick merekam pasar.',
  },
  {
    id: 'bab-2',
    code: 'Bab 2',
    title: 'Anatomi Candlestick',
    shortTitle: 'Anatomi Candlestick',
    readMinutes: 6,
    summary: 'Empat harga OHLC, body & wick, menghitung rasio body terhadap range, dan pentingnya menunggu candle close.',
  },
  {
    id: 'bab-3',
    code: 'Bab 3',
    title: 'Pola Candlestick Penting',
    shortTitle: 'Pola Candlestick',
    readMinutes: 8,
    summary: 'Tiga syarat pola bermakna dan simulasi 10 pola 1, 2, hingga 3 candle beserta psikologi pembeli vs penjual.',
  },
  {
    id: 'galeri-pola',
    code: 'Galeri',
    title: 'Galeri 24 Pola Entry Price Action & SMC',
    shortTitle: 'Galeri Pola Entry',
    readMinutes: 10,
    summary: 'Ensiklopedia visual 24 pola entry lengkap dengan animasi candle, aturan Entry, SL, TP, dan filter kategori.',
  },
  {
    id: 'bab-4',
    code: 'Bab 4',
    title: 'Struktur Pasar, Tren, dan Level Harga',
    shortTitle: 'Struktur & Level',
    readMinutes: 6,
    summary: 'Swing high/low, tren, Break of Structure (BOS), support-resistance sebagai zona, prinsip flip, dan level psikologis.',
  },
  {
    id: 'bab-5',
    code: 'Bab 5',
    title: 'Analisis Bullish',
    shortTitle: 'Analisis Bullish',
    readMinutes: 6,
    summary: 'Ciri tren naik sehat, fase impuls-koreksi-lanjutan, chart HH–HL, tanda melemah, dan checklist bullish.',
  },
  {
    id: 'bab-6',
    code: 'Bab 6',
    title: 'Analisis Bearish',
    shortTitle: 'Analisis Bearish',
    readMinutes: 5,
    summary: 'Struktur LH–LL, pola entry tren turun, karakter khusus penurunan cepat emas, dan tanda bearish melemah.',
  },
  {
    id: 'bab-7',
    code: 'Bab 7',
    title: 'Analisis Sideways (Range)',
    shortTitle: 'Analisis Sideways',
    readMinutes: 6,
    summary: 'Strategi tepi range 25%, breakout valid vs fakeout, kompresi, dan perkiraan measured move.',
  },
  {
    id: 'bab-8',
    code: 'Bab 8',
    title: 'Validitas Setup: Valid atau Tidak?',
    shortTitle: 'Validitas Setup',
    readMinutes: 6,
    summary: 'Lima pilar setup valid, 7 alasan setup ditolak, studi visual Valid vs Tidak Valid, dan invalidasi setelah entry.',
  },
  {
    id: 'bab-9',
    code: 'Bab 9',
    title: 'Entry, Stop Loss, Take Profit, dan Invalidasi',
    shortTitle: 'Manajemen Trade',
    readMinutes: 7,
    summary: 'Jenis entry, stop loss berbasis invalidasi + buffer ATR, konsep R, win rate impas, dan kalkulator lot XAUUSD.',
  },
  {
    id: 'bab-10',
    code: 'Bab 10',
    title: 'Studi Kasus: Entry, Stop Loss, Take Profit, dan Invalidasi',
    shortTitle: 'Studi Kasus (1–4)',
    readMinutes: 9,
    summary: 'Replay interaktif 4 studi kasus XAUUSD (BUY flip, SELL breakdown, BUY range, dan Fakeout tidak valid) + expectancy.',
  },
  {
    id: 'bab-11',
    code: 'Bab 11',
    title: 'Kesalahan Umum Trader dan Cara Menghindarinya',
    shortTitle: 'Kesalahan Umum',
    readMinutes: 5,
    summary: '14 kesalahan analisis, manajemen risiko, dan psikologis lengkap dengan kuis diagnostik skenario.',
  },
  {
    id: 'bab-12',
    code: 'Bab 12',
    title: 'Rencana Trading, Jurnal, dan Latihan',
    shortTitle: 'Jurnal & Latihan',
    readMinutes: 5,
    summary: 'Checklist pra-entry interaktif, jurnal trading XAUUSD tersimpan otomatis, aturan harian, dan 6 latihan terstruktur.',
  },
  {
    id: 'glosarium',
    code: 'Lampiran',
    title: 'Glosarium Istilah Price Action & XAUUSD',
    shortTitle: 'Glosarium',
    readMinutes: 3,
    summary: 'Kamus cepat 21 istilah kunci mulai dari ATR, BOS, Confluence, Fakeout, Flip, hingga Whipsaw.',
  },
];

export const FUNDAMENTAL_FACTORS = [
  {
    factor: 'Kekuatan dolar AS (DXY)',
    tendency: 'Dolar menguat → emas cenderung tertekan, dan sebaliknya',
    note: 'Emas dihargai dalam USD, sehingga dolar kuat membuat emas lebih mahal bagi pembeli non-AS.',
  },
  {
    factor: 'Imbal hasil obligasi AS (riil)',
    tendency: 'Yield naik → emas cenderung melemah',
    note: 'Emas tidak membayar bunga; yield tinggi menaikkan biaya peluang memegang emas.',
  },
  {
    factor: 'Ekspektasi suku bunga The Fed',
    tendency: 'Sikap dovish (bunga turun) cenderung mendukung emas',
    note: 'Pergerakan besar sering terjadi saat rapat FOMC dan konferensi pers.',
  },
  {
    factor: 'Data inflasi & tenaga kerja (CPI, PCE, NFP)',
    tendency: 'Reaksi bergantung pada selisih data dengan ekspektasi',
    note: 'Volatilitas melonjak saat rilis; spread bisa melebar.',
  },
  {
    factor: 'Geopolitik dan sentimen risk-off',
    tendency: 'Ketidakpastian meningkat → permintaan aset aman naik',
    note: 'Lonjakan sering cepat dan bisa berbalik cepat ketika berita mereda.',
  },
  {
    factor: 'Pembelian bank sentral & permintaan fisik',
    tendency: 'Dukungan jangka menengah–panjang',
    note: 'Bukan pemicu entry harian, tetapi membentuk latar tren besar.',
  },
];

export const TRADING_SESSIONS = [
  {
    id: 'asia',
    name: 'Asia (Tokyo)',
    hoursWib: '06.00 – 15.00 WIB',
    startHour: 6,
    endHour: 15,
    volatility: 'Rendah – Sedang',
    character: 'Cenderung lebih tenang; sering membentuk range sebelum sesi berikutnya.',
  },
  {
    id: 'london',
    name: 'London',
    hoursWib: '14.00/15.00 – 23.00/00.00 WIB',
    startHour: 14,
    endHour: 23,
    volatility: 'Tinggi',
    character: 'Likuiditas meningkat; sering muncul breakout dari range sesi Asia.',
  },
  {
    id: 'newyork',
    name: 'New York',
    hoursWib: '19.00/20.00 – 04.00/05.00 WIB',
    startHour: 19,
    endHour: 28,
    volatility: 'Tinggi',
    character: 'Reaksi terhadap data ekonomi AS; volatilitas terbesar saat overlap dengan London.',
  },
  {
    id: 'overlap',
    name: 'Overlap London–New York',
    hoursWib: '19.00 – 23.00 WIB',
    startHour: 19,
    endHour: 23,
    volatility: 'Sangat Tinggi (Puncak)',
    character: 'Biasanya jendela paling aktif: gerakan impulsif, namun juga rawan fakeout.',
  },
];

export const GLOSSARY_ITEMS = [
  { term: 'ATR', category: 'Indikator & Risiko', meaning: 'Average True Range; ukuran rata-rata rentang pergerakan harga per candle.' },
  { term: 'BOS', category: 'Struktur Pasar', meaning: 'Break of Structure; close melewati swing sebelumnya yang menandai kelanjutan atau perubahan struktur.' },
  { term: 'Body', category: 'Anatomi Candle', meaning: 'Jarak antara harga Open dan Close dalam sebuah candle.' },
  { term: 'Buffer', category: 'Manajemen Risiko', meaning: 'Jarak tambahan pada SL untuk menutup spread dan noise.' },
  { term: 'Confluence', category: 'Setup & Level', meaning: 'Beberapa alasan teknikal yang bertemu di satu area.' },
  { term: 'DXY', category: 'Fundamental', meaning: 'Indeks dolar AS terhadap sekeranjang mata uang utama.' },
  { term: 'Fakeout', category: 'Struktur Pasar', meaning: 'Breakout palsu: harga menembus level lalu kembali ke sisi semula.' },
  { term: 'Flip', category: 'Setup & Level', meaning: 'Perubahan peran level: resistance menjadi support, atau sebaliknya.' },
  { term: 'HH / HL', category: 'Struktur Pasar', meaning: 'Higher High / Higher Low; puncak dan lembah yang makin tinggi (tren naik).' },
  { term: 'LH / LL', category: 'Struktur Pasar', meaning: 'Lower High / Lower Low; puncak dan lembah yang makin rendah (tren turun).' },
  { term: 'Invalidasi', category: 'Manajemen Risiko', meaning: 'Kondisi yang membuktikan ide trade salah.' },
  { term: 'Lot', category: 'Manajemen Risiko', meaning: 'Satuan ukuran posisi; 1 lot XAUUSD umumnya 100 ons.' },
  { term: 'Pin bar', category: 'Anatomi Candle', meaning: 'Candle dengan body kecil dan wick panjang yang menunjukkan penolakan harga.' },
  { term: 'Pullback', category: 'Struktur Pasar', meaning: 'Koreksi sementara melawan arah tren utama.' },
  { term: 'R (risk)', category: 'Manajemen Risiko', meaning: 'Satuan risiko; jarak entry ke stop loss.' },
  { term: 'Retest', category: 'Setup & Level', meaning: 'Harga kembali menguji level yang baru saja ditembus.' },
  { term: 'RR', category: 'Manajemen Risiko', meaning: 'Risk-Reward; perbandingan potensi reward terhadap risiko.' },
  { term: 'Spread', category: 'Manajemen Risiko', meaning: 'Selisih harga beli (ask) dan jual (bid); biaya transaksi.' },
  { term: 'Swing high / low', category: 'Struktur Pasar', meaning: 'Puncak atau lembah lokal pada chart.' },
  { term: 'Wick / shadow', category: 'Anatomi Candle', meaning: 'Garis tipis di atas dan bawah body yang menunjukkan harga ekstrem.' },
  { term: 'Whipsaw', category: 'Struktur Pasar', meaning: 'Ayunan harga bolak-balik yang menyapu stop di kedua arah.' },
];

export const COMMON_ERRORS = {
  analysis: [
    { no: 1, title: 'Menghafal pola tanpa konteks', why: 'Pola di lokasi acak tidak punya keunggulan; sinyal palsu banyak', fix: 'Wajib memeriksa tiga syarat: lokasi, konteks, trigger (Bab 3 & 8). Jangan entry jika salah satu kosong.' },
    { no: 2, title: 'Melawan tren timeframe besar', why: 'Counter-trend menuntut ketepatan tinggi dan target kecil', fix: 'Tentukan bias di H4/D1 dulu. Trade melawan bias hanya dengan aturan khusus dan lot lebih kecil.' },
    { no: 3, title: 'Entry di tengah range', why: 'RR buruk; arah acak', fix: 'Hanya bertransaksi di 25% tepi range (Bab 7).' },
    { no: 4, title: 'Mengejar breakout tanpa close/retest', why: 'Terkena fakeout (Kasus 4)', fix: 'Tunggu close di luar level dan, bila mungkin, retest yang bertahan.' },
    { no: 5, title: 'Terlalu banyak indikator', why: 'Sinyal saling bertentangan; analysis paralysis', fix: 'Gunakan struktur + level + satu alat bantu (misalnya ATR atau EMA) maksimal.' },
  ],
  risk: [
    { no: 6, title: 'Tidak memakai SL atau SL terlalu ketat', why: 'Satu kerugian besar menghapus banyak keuntungan; SL ketat tersapu noise', fix: 'Tentukan SL di titik pembatal ide + buffer (Bab 9), lalu sesuaikan lot, bukan lebar SL.' },
    { no: 7, title: 'Lot terlalu besar / overleverage', why: 'Rangkaian kalah wajar bisa menguras akun', fix: 'Risiko tetap 0,5–1% modal per trade; hitung lot dengan rumus (Bab 9.5).' },
    { no: 8, title: 'Menggeser SL menjauh atau averaging down', why: 'Mengubah kerugian kecil menjadi besar', fix: 'Tulis aturan SL sebelum entry; SL hanya digeser mendekati profit.' },
    { no: 9, title: 'RR buruk (target kecil, stop besar)', why: 'Butuh win rate sangat tinggi agar impas', fix: 'Syarat minimal RR 1:2 sebelum entry; lewati jika tidak terpenuhi.' },
    { no: 10, title: 'Mengabaikan rilis berita', why: 'Spread melebar, slippage, lonjakan dua arah', fix: 'Cek kalender ekonomi; pangkas lot atau tunda entry di sekitar CPI/NFP/FOMC.' },
  ],
  psychology: [
    { no: 11, title: 'Revenge trading dan overtrading', why: 'Keputusan dikendalikan emosi; kualitas setup turun', fix: 'Batas harian: maksimal 2–3 trade dan batas rugi harian (misalnya 2–3% modal). Berhenti setelah dua loss beruntun.' },
    { no: 12, title: 'FOMO (takut ketinggalan)', why: 'Masuk terlambat di ujung gerakan', fix: 'Jika harga sudah jauh dari level, tunggu pullback atau lewati. Peluang selalu datang lagi.' },
    { no: 13, title: 'Tidak mencatat jurnal', why: 'Kesalahan terulang tanpa disadari', fix: 'Catat setiap trade lengkap dengan tangkapan layar dan alasan (Bab 12).' },
    { no: 14, title: 'Menganggap satu hasil = bukti strategi', why: 'Sampel kecil menyesatkan', fix: 'Evaluasi minimal puluhan trade dalam satuan R, bukan hasil satu-dua trade.' },
  ],
};

export interface ErrorDiagnosticQuizItem {
  id: string;
  scenario: string;
  question: string;
  options: { id: string; label: string; isCorrect: boolean; feedback: string }[];
}

export const ERROR_QUIZ_ITEMS: ErrorDiagnosticQuizItem[] = [
  {
    id: 'eq1',
    scenario: 'H4 XAUUSD sedang membentuk Lower High dan Lower Low yang jelas. Di M15, Anda melihat Pin Bar Bullish cantik di tengah grafik (tidak ada support H4 terdekat) dan langsung klik BUY.',
    question: 'Kesalahan apa yang paling dominan terjadi?',
    options: [
      { id: 'a', label: 'Menghafal pola tanpa konteks & melawan tren timeframe besar', isCorrect: true, feedback: 'Tepat! Pin bar di tengah ruang kosong melawan bias H4 LH–LL melanggar syarat Lokasi dan Konteks (Kesalahan #1 & #2).' },
      { id: 'b', label: 'Menggunakan terlalu banyak indikator', isCorrect: false, feedback: 'Tidak ada indikator disebut; masalah utamanya adalah mengabaikan struktur H4 dan lokasi level.' },
      { id: 'c', label: 'Take profit terlalu jauh', isCorrect: false, feedback: 'Masalahnya terjadi sebelum TP: setup sendiri tidak valid sejak awal.' },
    ],
  },
  {
    id: 'eq2',
    scenario: 'Harga melonjak menembus resistance 2430 pada menit ke-20 candle H1. Anda langsung membuka BUY market agar tidak ketinggalan kereta. Saat candle H1 close, harga berbalik menutup di 2428.4.',
    question: 'Kesalahan eksekusi mana yang memicu kerugian ini?',
    options: [
      { id: 'a', label: 'Mengejar breakout tanpa menunggu close candle & FOMO', isCorrect: true, feedback: 'Benar! Candle yang belum close masih bisa berbalik menjadi wick penolakan panjang (fakeout seperti Kasus 4).' },
      { id: 'b', label: 'Spread terlalu kecil', isCorrect: false, feedback: 'Spread kecil justru menguntungkan; penyebab kerugian adalah masuk sebelum candle close.' },
      { id: 'c', label: 'Lot terlalu kecil', isCorrect: false, feedback: 'Ukuran lot tidak menentukan validitas sinyal breakout.' },
    ],
  },
  {
    id: 'eq3',
    scenario: 'Setelah 2 kali kena Stop Loss berturut-turut, Anda menggandakan lot dari 0.04 menjadi 0.12 di setup seadanya dengan harapan langsung balik modal hari ini.',
    question: 'Kombinasi kesalahan berbahaya apa yang sedang terjadi?',
    options: [
      { id: 'a', label: 'Revenge trading & overleverage', isCorrect: true, feedback: 'Tepat! Menggandakan lot setelah loss untuk balas dendam (Kesalahan #7 & #11) bisa menguras akun dalam satu hari.' },
      { id: 'b', label: 'Partial take profit terlalu cepat', isCorrect: false, feedback: 'Ini bukan soal take profit, melainkan pengendalian emosi dan risiko lot.' },
      { id: 'c', label: 'Menunggu retest terlalu lama', isCorrect: false, feedback: 'Justru trader terburu-buru masuk di setup seadanya karena emosi.' },
    ],
  },
];
