import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, SkipBack, SkipForward, Activity } from 'lucide-react';
import { ChartDataset } from '../data/chartDatasets';
import {
  analyzeCandle,
  applyLiveTickPulse,
  CandleDatum,
  interpolateCandleTick,
  OHLC,
} from '../utils/tradingMath';

interface AnimatedCandlestickChartProps {
  dataset: ChartDataset;
  height?: number;
  autoPlay?: boolean;
  loopPlayback?: boolean;
  showControls?: boolean;
  livePulseDefault?: boolean;
  compact?: boolean;
  onCandleStepChange?: (activeIndex: number) => void;
}

export const AnimatedCandlestickChart: React.FC<AnimatedCandlestickChartProps> = ({
  dataset,
  height = 360,
  autoPlay = true,
  loopPlayback = false,
  showControls = true,
  livePulseDefault = true,
  compact = false,
  onCandleStepChange,
}) => {
  const total = dataset.candles.length;
  const [cursorFloat, setCursorFloat] = useState<number>(autoPlay ? 1 : total);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay);
  const [speed, setSpeed] = useState<number>(1);
  const [livePulse, setLivePulse] = useState<boolean>(livePulseDefault);
  const [tickPhase, setTickPhase] = useState<number>(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mq.matches);
      const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, []);

  // Reset playback when dataset changes
  useEffect(() => {
    if (prefersReducedMotion) {
      setCursorFloat(total);
      setIsPlaying(false);
    } else {
      setCursorFloat(autoPlay ? 1 : total);
      setIsPlaying(autoPlay);
    }
    setHoverIndex(null);
    lastFrameRef.current = null;
  }, [dataset.id, total, autoPlay, prefersReducedMotion]);

  // Smooth RAF animation loop for candle formation & continuous live tick motion
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!isPlaying && !livePulse) return;

    let rafId = 0;
    const step = (ts: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = ts;
      }
      const dt = Math.min(0.08, (ts - lastFrameRef.current) / 1000);
      lastFrameRef.current = ts;

      if (livePulse) {
        setTickPhase((prev) => (prev + dt * 3.4) % (Math.PI * 200));
      }

      if (isPlaying) {
        setCursorFloat((prev) => {
          const next = prev + dt * 2.1 * speed;
          if (next >= total) {
            if (loopPlayback) {
              return 1;
            }
            setIsPlaying(false);
            return total;
          }
          return next;
        });
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isPlaying, livePulse, speed, total, loopPlayback, prefersReducedMotion]);

  const activeIndex = Math.min(total - 1, Math.max(0, Math.floor(cursorFloat) - (cursorFloat >= total ? 1 : 0)));

  useEffect(() => {
    onCandleStepChange?.(activeIndex);
  }, [activeIndex, onCandleStepChange]);

  // Compute rendered OHLC for every visible candle
  const renderedCandles: (CandleDatum & { current: OHLC; isForming: boolean })[] = useMemo(() => {
    const wholeCount = Math.floor(cursorFloat);
    const frac = cursorFloat - wholeCount;

    return dataset.candles.map((c, idx) => {
      if (idx < wholeCount) {
        // Already closed candle — if it's the last candle and we're done playing with livePulse, gently pulse it!
        const isLastAndLive = idx === total - 1 && cursorFloat >= total && livePulse && !prefersReducedMotion;
        const current = isLastAndLive ? applyLiveTickPulse(c, tickPhase, 0.14) : c;
        return { ...c, current, isForming: isLastAndLive };
      }
      if (idx === wholeCount && cursorFloat < total) {
        const formed = interpolateCandleTick(c, Math.max(0.05, frac));
        return { ...c, current: formed, isForming: true };
      }
      return { ...c, current: { open: c.open, high: c.open, low: c.open, close: c.open }, isForming: false };
    });
  }, [dataset.candles, cursorFloat, total, livePulse, tickPhase, prefersReducedMotion]);

  const visibleCount = Math.min(total, Math.ceil(cursorFloat));

  // Price domain math
  const [yMin, yMax] = useMemo(() => {
    if (dataset.yDomain) return dataset.yDomain;
    let min = Infinity;
    let max = -Infinity;
    for (const c of dataset.candles) {
      if (c.low < min) min = c.low;
      if (c.high > max) max = c.high;
    }
    const pad = Math.max(2, (max - min) * 0.14);
    return [Math.floor(min - pad), Math.ceil(max + pad)];
  }, [dataset.candles, dataset.yDomain]);

  const viewWidth = compact ? 560 : 880;
  const viewHeight = height;
  const padLeft = 18;
  const padRight = compact ? 64 : 78;
  const padTop = 26;
  const padBottom = 30;
  const plotWidth = viewWidth - padLeft - padRight;
  const plotHeight = viewHeight - padTop - padBottom;

  const priceToY = (price: number) => {
    const ratio = (price - yMin) / Math.max(0.01, yMax - yMin);
    return padTop + plotHeight * (1 - ratio);
  };

  const slotWidth = plotWidth / Math.max(1, total);
  const candleWidth = Math.max(5, Math.min(20, slotWidth * 0.62));
  const indexToX = (idx: number) => padLeft + idx * slotWidth + slotWidth / 2;

  // Grid ticks — omit ticks that sit too close to explicit price level badges
  const yTicks = useMemo(() => {
    const span = yMax - yMin;
    const step = span <= 25 ? 5 : span <= 60 ? 10 : 15;
    const start = Math.ceil(yMin / step) * step;
    const levelPrices = dataset.levels?.map((l) => l.price) ?? [];
    const minDist = span * 0.06;
    const ticks: number[] = [];
    for (let v = start; v <= yMax; v += step) {
      const collides = levelPrices.some((p) => Math.abs(p - v) < minDist);
      if (!collides) ticks.push(v);
    }
    return ticks;
  }, [yMin, yMax, dataset.levels]);

  const inspectedIdx = hoverIndex !== null && hoverIndex < visibleCount ? hoverIndex : Math.max(0, visibleCount - 1);
  const inspectedCandle = renderedCandles[inspectedIdx];
  const inspectedAnatomy = inspectedCandle ? analyzeCandle(inspectedCandle.current) : null;

  const activeCallout = useMemo(() => {
    if (!dataset.callouts) return null;
    const matching = dataset.callouts.filter((co) => co.candleIndex <= visibleCount - 1);
    return matching.length > 0 ? matching[matching.length - 1] : null;
  }, [dataset.callouts, visibleCount]);

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * viewWidth;
    const rawIdx = Math.floor((relX - padLeft) / slotWidth);
    if (rawIdx >= 0 && rawIdx < visibleCount) {
      setHoverIndex(rawIdx);
    } else {
      setHoverIndex(null);
    }
  };

  const handleReplay = () => {
    setCursorFloat(1);
    setIsPlaying(true);
  };

  const handleStep = (delta: number) => {
    setIsPlaying(false);
    setCursorFloat((prev) => {
      const base = Math.round(prev);
      return Math.max(1, Math.min(total, base + delta));
    });
  };

  return (
    <div
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0D1D33] text-slate-100 overflow-hidden shadow-sm"
      data-testid={`chart-${dataset.id}`}
      data-visible-candles={visibleCount}
      data-total-candles={total}
    >
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-700/60 bg-[#0A1729]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#E5B84B] font-medium">
            <span>{dataset.timeframe}</span>
            <span aria-hidden="true">·</span>
            <span>XAUUSD Simulasi</span>
          </div>
          <h4 className="text-sm md:text-base font-semibold text-white truncate">{dataset.title}</h4>
        </div>

        {/* Live Inspected OHLC Readout */}
        {inspectedCandle && (
          <div className="flex items-center gap-3 text-xs font-mono-num bg-[#132642] border border-slate-700/70 rounded-lg px-3 py-1.5">
            <span className="text-slate-400">#{inspectedIdx + 1}</span>
            <span>
              <span className="text-slate-400">O </span>
              <span className="text-slate-100">{inspectedCandle.current.open.toFixed(1)}</span>
            </span>
            <span>
              <span className="text-slate-400">H </span>
              <span className="text-slate-100">{inspectedCandle.current.high.toFixed(1)}</span>
            </span>
            <span>
              <span className="text-slate-400">L </span>
              <span className="text-slate-100">{inspectedCandle.current.low.toFixed(1)}</span>
            </span>
            <span>
              <span className="text-slate-400">C </span>
              <span className={inspectedCandle.current.close >= inspectedCandle.current.open ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                {inspectedCandle.current.close.toFixed(1)}
              </span>
            </span>
            {inspectedAnatomy && (
              <span className="hidden sm:inline text-slate-300 border-l border-slate-700 pl-2">
                Body {Math.round(inspectedAnatomy.bodyRatio * 100)}%
              </span>
            )}
          </div>
        )}
      </div>

      {/* SVG Interactive Chart Stage */}
      <div className="relative select-none">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewWidth} ${viewHeight}`}
          className="w-full h-auto block cursor-crosshair"
          onMouseMove={handleSvgMouseMove}
          onMouseLeave={() => setHoverIndex(null)}
          role="img"
          aria-label={dataset.title}
        >
          {/* Subtle horizontal price grid */}
          {yTicks.map((tick) => {
            const y = priceToY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={viewWidth - padRight}
                  y2={y}
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeWidth={1}
                />
                <text
                  x={viewWidth - padRight + 8}
                  y={y + 4}
                  fill="#94A3B8"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {tick.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Zones (Supply / Demand / Flip) */}
          {dataset.zones?.map((z) => {
            const yTop = priceToY(z.max);
            const yBot = priceToY(z.min);
            const fillMap = {
              gold: `rgba(212, 160, 23, ${z.opacity ?? 0.18})`,
              emerald: `rgba(16, 185, 129, ${z.opacity ?? 0.14})`,
              crimson: `rgba(239, 68, 68, ${z.opacity ?? 0.14})`,
              navy: `rgba(59, 130, 246, ${z.opacity ?? 0.14})`,
            };
            const textMap = {
              gold: '#F5C953',
              emerald: '#6EE7B7',
              crimson: '#FCA5A5',
              navy: '#93C5FD',
            };
            return (
              <g key={z.id}>
                <rect
                  x={padLeft}
                  y={yTop}
                  width={plotWidth}
                  height={Math.max(4, yBot - yTop)}
                  fill={fillMap[z.color]}
                />
                <rect
                  x={padLeft + 4}
                  y={yTop - 15}
                  width={Math.min(plotWidth - 12, z.label.length * 6.2 + 12)}
                  height={14}
                  rx={3}
                  fill="rgba(10, 23, 41, 0.85)"
                />
                <text
                  x={padLeft + 10}
                  y={yTop - 5}
                  fill={textMap[z.color]}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                >
                  {z.label}
                </text>
              </g>
            );
          })}

          {/* Risk/Reward Shaded Box (Bab 10) */}
          {dataset.rrBox && visibleCount - 1 >= dataset.rrBox.startIndex && (() => {
            const box = dataset.rrBox;
            const x1 = indexToX(box.startIndex) - candleWidth * 0.7;
            const x2 = indexToX(Math.min(box.endIndex, visibleCount - 1)) + candleWidth * 0.7;
            const w = Math.max(12, x2 - x1);
            const yEntry = priceToY(box.entry);
            const ySl = priceToY(box.sl);
            const yTp = priceToY(box.tp);
            const hasReward = Math.abs(box.tp - box.entry) > 0.2;

            return (
              <g>
                {hasReward && (
                  <rect
                    x={x1}
                    y={Math.min(yEntry, yTp)}
                    width={w}
                    height={Math.abs(yEntry - yTp)}
                    fill="rgba(16, 185, 129, 0.13)"
                    stroke="rgba(16, 185, 129, 0.35)"
                    strokeWidth={1}
                  />
                )}
                <rect
                  x={x1}
                  y={Math.min(yEntry, ySl)}
                  width={w}
                  height={Math.abs(yEntry - ySl)}
                  fill="rgba(239, 68, 68, 0.14)"
                  stroke="rgba(239, 68, 68, 0.35)"
                  strokeWidth={1}
                />
              </g>
            );
          })()}

          {/* Horizontal Price Levels */}
          {dataset.levels?.map((lvl) => {
            const y = priceToY(lvl.price);
            const startX = lvl.startIndex !== undefined ? indexToX(lvl.startIndex) : padLeft;
            const colorHex = {
              emerald: '#10B981',
              crimson: '#EF4444',
              gold: '#E5B84B',
              blue: '#38BDF8',
              slate: '#CBD5E1',
            }[lvl.color];
            return (
              <g key={lvl.id}>
                <line
                  x1={startX}
                  y1={y}
                  x2={viewWidth - padRight}
                  y2={y}
                  stroke={colorHex}
                  strokeWidth={1.5}
                  strokeDasharray={lvl.dashed ? '5 4' : undefined}
                />
                <rect
                  x={viewWidth - padRight + 3}
                  y={y - 9}
                  width={padRight - 7}
                  height={18}
                  rx={4}
                  fill={colorHex}
                />
                <text
                  x={viewWidth - padRight + 8}
                  y={y + 3.5}
                  fill={lvl.color === 'slate' || lvl.color === 'gold' ? '#0F172A' : '#FFFFFF'}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {lvl.price.toFixed(1)}
                </text>
                {(() => {
                  const estW = Math.min(plotWidth * 0.55, lvl.label.length * 5.8 + 8);
                  return (
                    <>
                      <rect
                        x={viewWidth - padRight - estW - 6}
                        y={y - 16}
                        width={estW + 4}
                        height={13}
                        rx={3}
                        fill="rgba(10, 23, 41, 0.85)"
                      />
                      <text
                        x={viewWidth - padRight - 6}
                        y={y - 6}
                        textAnchor="end"
                        fill={colorHex}
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="DM Sans, sans-serif"
                      >
                        {lvl.label}
                      </text>
                    </>
                  );
                })()}
              </g>
            );
          })}

          {/* Trend Lines (HH-HL / LH-LL) */}
          {dataset.trendLines?.map((line) => {
            const visiblePts = line.points.filter((pt) => pt.index < visibleCount);
            if (visiblePts.length < 2) return null;
            const d = visiblePts
              .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${indexToX(pt.index)} ${priceToY(pt.price)}`)
              .join(' ');
            const strokeColor =
              line.color === 'blue' ? '#38BDF8' : line.color === 'emerald' ? '#10B981' : '#EF4444';
            return (
              <path
                key={line.id}
                d={d}
                fill="none"
                stroke={strokeColor}
                strokeWidth={2}
                strokeDasharray={line.dashed ? '6 4' : undefined}
              />
            );
          })}

          {/* Candlesticks */}
          {renderedCandles.slice(0, visibleCount).map((c, idx) => {
            const x = indexToX(idx);
            const o = c.current.open;
            const h = c.current.high;
            const l = c.current.low;
            const cl = c.current.close;
            const isBull = cl >= o;
            const color = isBull ? '#10B981' : '#EF4444';
            const glowColor = isBull ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)';

            const yHigh = priceToY(h);
            const yLow = priceToY(l);
            const yOpen = priceToY(o);
            const yClose = priceToY(cl);
            const bodyTop = Math.min(yOpen, yClose);
            const bodyH = Math.max(2.2, Math.abs(yClose - yOpen));
            const isInspected = hoverIndex === idx;
            const isTriggerHighlight = c.highlight === 'trigger';

            return (
              <g key={c.id}>
                {/* Subtle spotlight halo on trigger candle or active forming candle */}
                {(c.isForming || isTriggerHighlight || isInspected) && (
                  <rect
                    x={x - candleWidth * 0.85}
                    y={yHigh - 4}
                    width={candleWidth * 1.7}
                    height={Math.max(10, yLow - yHigh + 8)}
                    rx={4}
                    fill={isTriggerHighlight ? 'rgba(229, 184, 75, 0.14)' : glowColor}
                    opacity={isInspected ? 0.55 : 0.3}
                  />
                )}

                {/* Wick (Upper & Lower shadow) */}
                <line
                  x1={x}
                  y1={yHigh}
                  x2={x}
                  y2={yLow}
                  stroke={color}
                  strokeWidth={Math.max(1.6, candleWidth * 0.14)}
                  strokeLinecap="round"
                />

                {/* Candle Body */}
                <rect
                  x={x - candleWidth / 2}
                  y={bodyTop}
                  width={candleWidth}
                  height={bodyH}
                  rx={1.5}
                  fill={color}
                  stroke={isInspected || isTriggerHighlight ? '#F8FAFC' : 'none'}
                  strokeWidth={isInspected || isTriggerHighlight ? 1 : 0}
                />

                {/* Live moving horizontal price ray on active candle */}
                {c.isForming && (
                  <g>
                    <line
                      x1={x + candleWidth / 2}
                      y1={yClose}
                      x2={viewWidth - padRight}
                      y2={yClose}
                      stroke={color}
                      strokeWidth={1}
                      strokeDasharray="3 3"
                      opacity={0.75}
                    />
                    <circle cx={x} cy={yClose} r={2.8} fill="#FFFFFF" stroke={color} strokeWidth={1.5} />
                  </g>
                )}
              </g>
            );
          })}

          {/* Callout Badges on Key Candles */}
          {dataset.callouts?.map((co) => {
            if (co.candleIndex >= visibleCount) return null;
            const c = renderedCandles[co.candleIndex];
            const x = indexToX(co.candleIndex);
            const isTop = co.position !== 'bottom';
            const yAnchor = isTop ? priceToY(c.high) - 10 : priceToY(c.low) + 16;
            const clampedY = Math.max(padTop + 12, Math.min(viewHeight - padBottom - 8, yAnchor));
            const colorMap = {
              emerald: '#34D399',
              crimson: '#F87171',
              blue: '#60A5FA',
              gold: '#FBBF24',
            };
            const fill = colorMap[co.tone];
            return (
              <g key={`${co.candleIndex}-${co.title}`}>
                <circle cx={x} cy={isTop ? priceToY(c.high) - 4 : priceToY(c.low) + 4} r={2.5} fill={fill} />
                <text
                  x={x}
                  y={clampedY}
                  textAnchor="middle"
                  fill={fill}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                >
                  {co.title}
                </text>
              </g>
            );
          })}

          {/* Hover Crosshair */}
          {hoverIndex !== null && hoverIndex < visibleCount && (
            <g pointerEvents="none">
              <line
                x1={indexToX(hoverIndex)}
                y1={padTop}
                x2={indexToX(hoverIndex)}
                y2={viewHeight - padBottom}
                stroke="rgba(226, 232, 240, 0.3)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Live Candle Story / Narration Bar */}
      <div className="px-4 py-2.5 border-t border-slate-700/60 bg-[#0F223D] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-slate-200 min-w-0">
          <Activity className="w-3.5 h-3.5 text-[#E5B84B] shrink-0" />
          <span className="truncate">
            {inspectedCandle?.annotation
              ? inspectedCandle.annotation
              : activeCallout
                ? `${activeCallout.title}: ${activeCallout.detail}`
                : dataset.subtitle}
          </span>
        </div>
        <span className="font-mono-num text-slate-400 shrink-0">
          Candle {visibleCount} / {total}
        </span>
      </div>

      {/* Playback Controls */}
      {showControls && (
        <div className="px-4 py-2.5 border-t border-slate-700/60 bg-[#0A1729] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => (isPlaying ? setIsPlaying(false) : cursorFloat >= total ? handleReplay() : setIsPlaying(true))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C89B2B] text-[#0A1729] hover:bg-[#dfb03b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={isPlaying ? 'Jeda animasi chart' : 'Putar animasi chart'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Jeda' : cursorFloat >= total ? 'Putar Ulang' : 'Putar'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Candle sebelumnya"
              title="Candle sebelumnya"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleStep(1)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Candle berikutnya"
              title="Candle berikutnya"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Ulang dari awal"
              title="Ulang dari awal"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Scrubber Slider */}
          <div className="flex-1 min-w-[140px] max-w-xs flex items-center gap-2">
            <label htmlFor={`scrubber-${dataset.id}`} className="sr-only">
              Posisi candle pada {dataset.title}
            </label>
            <input
              id={`scrubber-${dataset.id}`}
              type="range"
              min={1}
              max={total}
              step={0.1}
              value={Math.min(total, cursorFloat)}
              onChange={(e) => {
                setIsPlaying(false);
                setCursorFloat(parseFloat(e.target.value));
              }}
              className="w-full accent-[#C89B2B] cursor-pointer"
            />
          </div>

          {/* Speed & Live Tick Toggle */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#132642] rounded-lg p-0.5 border border-slate-700/60">
              {[1, 2, 4].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-1 text-[11px] font-mono-num rounded-md transition-colors cursor-pointer ${
                    speed === s ? 'bg-slate-200 text-[#0A1729] font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLivePulse((v) => !v)}
              aria-pressed={livePulse}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                livePulse
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              Tick Hidup: {livePulse ? 'Aktif' : 'Mati'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
