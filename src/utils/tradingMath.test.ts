import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeCandle,
  interpolateCandleTick,
  calculateXauusdProfit,
  calculatePositionSize,
  calculateBreakevenWinRate,
  calculateExpectancyR,
  evaluateSetupPillars,
} from './tradingMath';

test('analyzeCandle matches Bab 2.3 XAUUSD example (O 2401.30, H 2409.80, L 2399.10, C 2407.60)', () => {
  const result = analyzeCandle({
    open: 2401.3,
    high: 2409.8,
    low: 2399.1,
    close: 2407.6,
  });

  assert.equal(result.range, 10.7);
  assert.equal(result.body, 6.3);
  assert.equal(result.upperWick, 2.2);
  assert.equal(result.lowerWick, 2.2);
  assert.equal(result.isBullish, true);
  assert.equal(result.character, 'normal');
  assert.ok(Math.abs(result.bodyRatio * 100 - 58.9) < 0.1);
});

test('analyzeCandle identifies hammer/pin bar and marubozu accurately', () => {
  const hammer = analyzeCandle({ open: 2392.0, high: 2393.2, low: 2381.5, close: 2392.8 });
  assert.equal(hammer.character, 'rejection');
  assert.equal(hammer.lowerWick, 10.5);

  const marubozu = analyzeCandle({ open: 2399.5, high: 2411.2, low: 2399.3, close: 2411.0 });
  assert.equal(marubozu.character, 'momentum');
  assert.ok(marubozu.bodyRatio > 0.95);
});

test('interpolateCandleTick starts at Open and ends at exact OHLC', () => {
  const candle = { open: 2400, high: 2412, low: 2395, close: 2410 };
  const start = interpolateCandleTick(candle, 0);
  assert.deepEqual(start, { open: 2400, high: 2400, low: 2400, close: 2400 });

  const mid = interpolateCandleTick(candle, 0.5);
  assert.ok(mid.low <= 2400 && mid.high >= mid.low);

  const end = interpolateCandleTick(candle, 1);
  assert.deepEqual(end, candle);
});

test('calculateXauusdProfit matches Bab 1.1 example', () => {
  const p05 = calculateXauusdProfit(2401.3, 2407.6, 0.05, 'buy');
  assert.equal(p05.priceMoveUsd, 6.3);
  assert.equal(p05.pnlUsd, 31.5);

  const p1 = calculateXauusdProfit(2401.3, 2407.6, 1.0, 'buy');
  assert.equal(p1.pnlUsd, 630);
});

test('calculatePositionSize matches all 4 case studies in Bab 9.5', () => {
  const c1 = calculatePositionSize({ balanceUsd: 5000, riskPercent: 1, slDistanceUsd: 12.5 });
  assert.equal(c1.roundedLot, 0.04);
  assert.equal(c1.actualRiskUsd, 50.0);

  const c2 = calculatePositionSize({ balanceUsd: 5000, riskPercent: 1, slDistanceUsd: 9.1 });
  assert.equal(c2.roundedLot, 0.05);
  assert.equal(c2.actualRiskUsd, 45.5);

  const c3 = calculatePositionSize({ balanceUsd: 5000, riskPercent: 1, slDistanceUsd: 6.7 });
  assert.equal(c3.roundedLot, 0.07);
  assert.equal(c3.actualRiskUsd, 46.9);

  const c4 = calculatePositionSize({ balanceUsd: 5000, riskPercent: 1, slDistanceUsd: 5.1 });
  assert.equal(c4.roundedLot, 0.09);
  assert.equal(c4.actualRiskUsd, 45.9);
});

test('calculateBreakevenWinRate and calculateExpectancyR match Bab 9.4 and Bab 10.5', () => {
  assert.equal(calculateBreakevenWinRate(1), 50);
  assert.equal(calculateBreakevenWinRate(1.5), 40);
  assert.equal(calculateBreakevenWinRate(2), 33.3);
  assert.equal(calculateBreakevenWinRate(3), 25);

  const expWin = calculateExpectancyR({ totalTrades: 10, winRatePct: 40, rrRatio: 2 });
  assert.equal(expWin.netR, 2);

  const expLoss = calculateExpectancyR({ totalTrades: 10, winRatePct: 40, rrRatio: 1 });
  assert.equal(expLoss.netR, -2);
});

test('evaluateSetupPillars enforces mandatory gates 1, 2, 3, and 5', () => {
  const valid = evaluateSetupPillars({
    contextAligned: true,
    keyLocation: true,
    triggerClosed: true,
    timingConfirmed: true,
    riskValid: true,
  });
  assert.equal(valid.verdict, 'VALID_OPTIMAL');

  const invalidNoLocation = evaluateSetupPillars({
    contextAligned: true,
    keyLocation: false,
    triggerClosed: true,
    timingConfirmed: true,
    riskValid: true,
  });
  assert.equal(invalidNoLocation.verdict, 'INVALID');
});

import { ENTRY_PATTERNS_GALLERY } from '../data/entryPatternsGallery';

test('ENTRY_PATTERNS_GALLERY has >= 20 patterns with valid OHLC bounds and unique IDs', () => {
  assert.ok(ENTRY_PATTERNS_GALLERY.length >= 20);
  const seenIds = new Set<string>();
  for (const item of ENTRY_PATTERNS_GALLERY) {
    assert.ok(!seenIds.has(item.id), `Duplicate pattern id: ${item.id}`);
    seenIds.add(item.id);
    assert.ok(item.dataset.candles.length >= 8, `Pattern ${item.id} needs >= 8 candles`);
    for (const c of item.dataset.candles) {
      assert.ok(c.high >= Math.max(c.open, c.close), `Invalid high on ${item.id} (${c.id})`);
      assert.ok(c.low <= Math.min(c.open, c.close), `Invalid low on ${item.id} (${c.id})`);
    }
  }
});

