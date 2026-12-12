export interface OHLC {
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface CandleDatum extends OHLC {
  id: string;
  label?: string;
  annotation?: string;
  tag?: string;
  highlight?: 'bull' | 'bear' | 'neutral' | 'trigger';
}

export type CandleCharacter = 'momentum' | 'normal' | 'rejection';

export interface CandleAnatomy {
  range: number;
  body: number;
  upperWick: number;
  lowerWick: number;
  bodyRatio: number; // 0 to 1
  upperWickRatio: number;
  lowerWickRatio: number;
  isBullish: boolean;
  isDoji: boolean;
  character: CandleCharacter;
  characterLabel: string;
  summary: string;
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function analyzeCandle(candle: OHLC): CandleAnatomy {
  const safeHigh = Math.max(candle.high, candle.open, candle.close);
  const safeLow = Math.min(candle.low, candle.open, candle.close);
  const range = Math.max(0.01, safeHigh - safeLow);
  const body = Math.abs(candle.close - candle.open);
  const topOfBody = Math.max(candle.open, candle.close);
  const bottomOfBody = Math.min(candle.open, candle.close);
  const upperWick = Math.max(0, safeHigh - topOfBody);
  const lowerWick = Math.max(0, bottomOfBody - safeLow);

  const bodyRatio = body / range;
  const upperWickRatio = upperWick / range;
  const lowerWickRatio = lowerWick / range;
  const isBullish = candle.close >= candle.open;
  const isDoji = bodyRatio <= 0.05;

  let character: CandleCharacter = 'normal';
  let characterLabel = 'Candle Normal';

  if (bodyRatio >= 0.7) {
    character = 'momentum';
    characterLabel = 'Candle Momentum (Marubozu / Mendekati)';
  } else if (bodyRatio <= 0.3 && (upperWickRatio >= 0.45 || lowerWickRatio >= 0.45 || isDoji)) {
    character = 'rejection';
    characterLabel = isDoji ? 'Candle Indecision (Doji)' : 'Candle Penolakan (Pin Bar / Hammer)';
  } else if (bodyRatio <= 0.3) {
    character = 'rejection';
    characterLabel = 'Candle Penolakan / Indecision';
  }

  let summary = '';
  if (character === 'momentum') {
    summary = isBullish
      ? 'Pembeli mendominasi penuh dari Open hingga Close dengan penolakan balik minimal.'
      : 'Penjual mendominasi penuh dari Open hingga Close; tekanan turun sangat kuat.';
  } else if (isDoji) {
    summary = 'Pembeli dan penjual berakhir seimbang (Open ≈ Close); tunggu konfirmasi candle berikutnya.';
  } else if (lowerWickRatio >= 0.5) {
    summary = 'Penjual sempat menekan harga ke bawah, namun pembeli menolak keras dan menarik harga naik.';
  } else if (upperWickRatio >= 0.5) {
    summary = 'Pembeli sempat mendorong harga naik, namun penjual menolak keras di area atas.';
  } else {
    summary = isBullish
      ? 'Pembeli unggul di periode ini, tetapi konteks lokasi dan tren tetap menentukan maknanya.'
      : 'Penjual unggul di periode ini; perhatikan apakah muncul di zona resistance atau kelanjutan tren.';
  }

  return {
    range: round2(range),
    body: round2(body),
    upperWick: round2(upperWick),
    lowerWick: round2(lowerWick),
    bodyRatio,
    upperWickRatio,
    lowerWickRatio,
    isBullish,
    isDoji,
    character,
    characterLabel,
    summary,
  };
}

/**
 * Animates a single candle from Open -> extreme wick 1 -> extreme wick 2 -> Close
 * so every candle moves organically like a real market session.
 */
export function interpolateCandleTick(candle: OHLC, progress: number): OHLC {
  const t = Math.max(0, Math.min(1, progress));
  const { open, high, low, close } = candle;
  const isBull = close >= open;

  if (t <= 0.001) {
    return { open, high: open, low: open, close: open };
  }
  if (t >= 0.999) {
    return { open, high, low, close };
  }

  let currentPrice: number;
  if (isBull) {
    // Dip toward Low first (0 -> 0.28), surge toward High (0.28 -> 0.78), settle at Close (0.78 -> 1)
    if (t < 0.28) {
      const p = t / 0.28;
      const eased = Math.sin((p * Math.PI) / 2);
      currentPrice = open + (low - open) * eased;
    } else if (t < 0.78) {
      const p = (t - 0.28) / 0.5;
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      currentPrice = low + (high - low) * eased;
    } else {
      const p = (t - 0.78) / 0.22;
      currentPrice = high + (close - high) * p;
    }
  } else {
    // Spike toward High first (0 -> 0.28), drop toward Low (0.28 -> 0.78), settle at Close (0.78 -> 1)
    if (t < 0.28) {
      const p = t / 0.28;
      const eased = Math.sin((p * Math.PI) / 2);
      currentPrice = open + (high - open) * eased;
    } else if (t < 0.78) {
      const p = (t - 0.28) / 0.5;
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      currentPrice = high + (low - high) * eased;
    } else {
      const p = (t - 0.78) / 0.22;
      currentPrice = low + (close - low) * p;
    }
  }

  const runningHigh = Math.max(open, currentPrice, t > 0.28 && !isBull ? high : isBull && t > 0.78 ? high : open);
  const runningLow = Math.min(open, currentPrice, t > 0.28 && isBull ? low : !isBull && t > 0.78 ? low : open);

  return {
    open,
    high: Math.min(high, Math.max(open, currentPrice, runningHigh)),
    low: Math.max(low, Math.min(open, currentPrice, runningLow)),
    close: currentPrice,
  };
}

/**
 * Adds subtle live market tick oscillation inside a candle's valid range so charts feel alive.
 */
export function applyLiveTickPulse(candle: OHLC, phase: number, strength = 0.12): OHLC {
  const range = Math.max(0.2, candle.high - candle.low);
  const wave = Math.sin(phase) * 0.65 + Math.cos(phase * 1.73) * 0.35;
  const delta = wave * range * strength;
  const pulsedClose = Math.max(candle.low + 0.05, Math.min(candle.high - 0.05, candle.close + delta));
  return {
    open: candle.open,
    high: Math.max(candle.high, pulsedClose),
    low: Math.min(candle.low, pulsedClose),
    close: pulsedClose,
  };
}

export function calculateXauusdProfit(entry: number, exit: number, lot: number, direction: 'buy' | 'sell' = 'buy'): {
  priceMoveUsd: number;
  ounces: number;
  pnlUsd: number;
} {
  const diff = direction === 'buy' ? exit - entry : entry - exit;
  const ounces = lot * 100;
  return {
    priceMoveUsd: round2(diff),
    ounces: round2(ounces),
    pnlUsd: round2(diff * ounces),
  };
}

export interface PositionSizingInput {
  balanceUsd: number;
  riskPercent: number;
  slDistanceUsd: number;
  spreadUsd?: number;
}

export interface PositionSizingResult {
  plannedRiskUsd: number;
  rawLot: number;
  roundedLot: number;
  actualRiskUsd: number;
  spreadSharePct: number;
}

export function calculatePositionSize(input: PositionSizingInput): PositionSizingResult {
  const balance = Math.max(0, input.balanceUsd);
  const riskPct = Math.max(0, input.riskPercent);
  const slDist = Math.max(0.01, input.slDistanceUsd);
  const spread = Math.max(0, input.spreadUsd ?? 0.3);

  const plannedRiskUsd = (balance * riskPct) / 100;
  const rawLot = plannedRiskUsd / (slDist * 100);
  // Always round DOWN to 0.01 lot increments per Bab 9.5
  const roundedLot = Math.floor((rawLot + 1e-9) * 100) / 100;
  const actualRiskUsd = round2(roundedLot * slDist * 100);
  const spreadSharePct = round2((spread / slDist) * 100);

  return {
    plannedRiskUsd: round2(plannedRiskUsd),
    rawLot: Math.round(rawLot * 10000) / 10000,
    roundedLot,
    actualRiskUsd,
    spreadSharePct,
  };
}

export function calculateBreakevenWinRate(rrRatio: number): number {
  if (rrRatio <= 0) return 100;
  return Math.round((1 / (1 + rrRatio)) * 1000) / 10;
}

export function calculateExpectancyR(params: {
  totalTrades: number;
  winRatePct: number;
  rrRatio: number;
}): {
  wins: number;
  losses: number;
  netR: number;
  expectancyPerTradeR: number;
  isPositive: boolean;
} {
  const total = Math.max(1, Math.round(params.totalTrades));
  const clampedWr = Math.max(0, Math.min(100, params.winRatePct));
  const wins = Math.round((total * clampedWr) / 100);
  const losses = total - wins;
  const netR = round2(wins * params.rrRatio - losses * 1);
  const expectancyPerTradeR = round2(netR / total);
  return {
    wins,
    losses,
    netR,
    expectancyPerTradeR,
    isPositive: netR > 0,
  };
}

export interface SetupPillarState {
  contextAligned: boolean;
  keyLocation: boolean;
  triggerClosed: boolean;
  timingConfirmed: boolean;
  riskValid: boolean;
}

export function evaluateSetupPillars(pillars: SetupPillarState): {
  mandatoryPassed: boolean;
  score: number;
  verdict: 'VALID_OPTIMAL' | 'VALID_WAIT_TIMING' | 'INVALID';
  headline: string;
  explanation: string;
} {
  const mandatoryPassed =
    pillars.contextAligned &&
    pillars.keyLocation &&
    pillars.triggerClosed &&
    pillars.riskValid;

  const score = [
    pillars.contextAligned,
    pillars.keyLocation,
    pillars.triggerClosed,
    pillars.timingConfirmed,
    pillars.riskValid,
  ].filter(Boolean).length;

  if (!mandatoryPassed) {
    return {
      mandatoryPassed: false,
      score,
      verdict: 'INVALID',
      headline: 'Setup TIDAK VALID — Lewati',
      explanation:
        'Salah satu gerbang wajib (Konteks, Lokasi, Trigger yang sudah close, atau Risiko RR ≥ 1:2) belum terpenuhi.',
    };
  }

  if (!pillars.timingConfirmed) {
    return {
      mandatoryPassed: true,
      score,
      verdict: 'VALID_WAIT_TIMING',
      headline: 'Gerbang Wajib Terpenuhi — Siapkan Order Pemicu',
      explanation:
        'Pilar 1, 2, 3, dan 5 sudah lengkap. Pasang stop order / tunggu harga menembus high/low candle trigger (Pilar 4).',
    };
  }

  return {
    mandatoryPassed: true,
    score,
    verdict: 'VALID_OPTIMAL',
    headline: 'Setup VALID Optimal (5/5 Pilar)',
    explanation:
      'Semua pilar terpenuhi lengkap: konteks selaras, lokasi di level kunci, trigger close jelas, konfirmasi terpicu, dan RR memadai.',
  };
}
