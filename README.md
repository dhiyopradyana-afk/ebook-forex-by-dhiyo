# Membaca Candlestick & Price Action pada XAUUSD — E-Book Interaktif

E-book web interaktif teknikal analisis XAUUSD dengan animasi setiap candlestick yang bergerak, laboratorium visual struktur pasar, galeri 24 pola entry, studi kasus replay, serta kalkulator risiko dan jurnal trading.

## Fitur Utama

- **Chart Candlestick Animasi**: Simulasi pembentukan setiap candle (Open → High/Low → Close), kontrol Putar/Jeda/Langkah, kecepatan 1x–4x, scrubber timeline, dan *Tick Hidup*.
- **Galeri 24 Pola Entry**: Mencakup Candlestick Trigger, Breakout & Retest, Pola Chart, dan Smart Money & Likuiditas (Pin Bar, Engulfing, Inside Bar, Fakey, Bull Flag, Double Bottom, Liquidity Sweep, CHoCH, Order Block, Fair Value Gap, Quasimodo) lengkap dengan aturan Entry, SL, TP, dan filter pencarian.
- **Peta Visual Struktur Pasar (Bab 4) & Visual Bab Lainnya**: Visualisasi Fraktal 3 Candle (Swing High/Low), Break of Structure (BOS), Change of Character (CHoCH), Confluence, timbangan fundamental, penggabungan 4 candle H1 ke 1 candle H4, gelombang tren sehat vs melemah, kompresi segitiga vs fakeout, perbandingan 3 jenis entry, dan anatomi kesalahan umum.
- **Laboratorium & Kalkulator Interaktif**: Simulasi sesi & pip XAUUSD, anatomi OHLC, validator 5 pilar setup, kalkulator posisi lot & Risk-Reward, simulator expectancy, kuis diagnostik, dan jurnal trading tersimpan di browser (`localStorage`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser Anda.

## Pengujian & Build

```bash
npx tsx --test src/utils/tradingMath.test.ts
npm run lint
npm run build
```
