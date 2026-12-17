import React, { useEffect, useRef, useCallback, useState, useMemo, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function normalizeRange(min: number, max: number) {
  return min <= max ? [min, max] : [max, min];
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);
    update();
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", update);
      return () => mediaQuery.removeEventListener("change", update);
    }
    mediaQuery.addListener(update);
    return () => mediaQuery.removeListener(update);
  }, []);
  return prefersReducedMotion;
}

interface VerticalGridLinesProps {
  theme?: "dark" | "light";
  animate?: boolean;
  lineCount?: number;
  lineWidth?: number;
  direction?: "down" | "up" | "random";
  colors?: { lineColor?: string; segmentColor?: string };
  segments?: { height?: number; minOpacity?: number; maxOpacity?: number };
  timing?: { loop?: boolean; minDuration?: number; maxDuration?: number; minDelay?: number; maxDelay?: number };
  effects?: {
    enablePulse?: boolean;
    enableJitter?: boolean;
    enableGlow?: boolean;
    enableGradientMask?: boolean;
    gradientMaskColor?: string;
    gradientMaskHeight?: number;
    enableNoise?: boolean;
    noiseOpacity?: number;
  };
  style?: React.CSSProperties;
}

export default function VerticalGridLines({
  theme = "dark",
  animate = true,
  lineCount = 6,
  lineWidth = 1,
  direction = "down",
  colors,
  segments,
  timing,
  effects,
  style,
}: VerticalGridLinesProps) {
  const { lineColor, segmentColor } = colors ?? {};
  const { height: segmentHeight = 12, minOpacity: segmentMinOpacity = 0.3, maxOpacity: segmentMaxOpacity = 0.6 } = segments ?? {};
  const { loop = true, minDuration = 4, maxDuration = 8, minDelay = 1, maxDelay = 6 } = timing ?? {};
  const {
    enablePulse = true,
    enableJitter = true,
    enableGlow = false,
    enableGradientMask = true,
    gradientMaskColor,
    gradientMaskHeight = 60,
    enableNoise = false,
    noiseOpacity = 0.05,
  } = effects ?? {};

  const [resolvedMinOpacity, resolvedMaxOpacity] = normalizeRange(clamp(segmentMinOpacity, 0, 1), clamp(segmentMaxOpacity, 0, 1));
  const [resolvedMinDuration, resolvedMaxDuration] = normalizeRange(Math.max(0.1, minDuration), Math.max(0.1, maxDuration));
  const [resolvedMinDelay, resolvedMaxDelay] = normalizeRange(Math.max(0, minDelay), Math.max(0, maxDelay));
  const resolvedLineCount = clamp(Math.floor(lineCount), 1, 24);
  const resolvedLineWidth = Math.max(1, lineWidth);
  const resolvedSegmentHeight = Math.max(1, segmentHeight);
  const resolvedGradientMaskHeight = Math.max(0, gradientMaskHeight);
  const resolvedNoiseOpacity = clamp(noiseOpacity, 0, 1);
  const prefersReducedMotion = usePrefersReducedMotion();
  const shouldAnimate = animate && !prefersReducedMotion;
  const noiseFilterId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState(0);
  const [segmentMap, setSegmentMap] = useState(new Map());
  const timeoutsRef = useRef(new Set<ReturnType<typeof setTimeout>>());

  const safeTimeout = useCallback((fn: () => void, delay: number) => {
    const id = setTimeout(() => {
      timeoutsRef.current.delete(id);
      fn();
    }, delay);
    timeoutsRef.current.add(id);
    return id;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const updateHeight = (height: number) => {
      setContainerHeight((prev) => (prev === height ? prev : height));
    };
    updateHeight(container.getBoundingClientRect().height);
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateHeight(entry.contentRect.height);
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  const finalLineColor = lineColor ?? "var(--color-gov-border)";
  const finalSegmentColor = segmentColor ?? "var(--color-gov-blue)"; // Use amber
  const finalMaskColor = gradientMaskColor ?? "var(--color-gov-bg)";

  const spawnSegment = useCallback(
    (lineIndex: number) => {
      setSegmentMap((prev) => {
        if (prev.has(lineIndex)) return prev;
        const opacity = resolvedMinOpacity + Math.random() * (resolvedMaxOpacity - resolvedMinOpacity);
        const duration = resolvedMinDuration + Math.random() * (resolvedMaxDuration - resolvedMinDuration);
        const jitter = enableJitter ? (Math.random() - 0.5) * 0.4 : 0;
        const resolvedDirection = direction === "random" ? (Math.random() > 0.5 ? "down" : "up") : direction;
        const next = new Map(prev);
        next.set(lineIndex, {
          id: `${lineIndex}-${Date.now()}`,
          height: resolvedSegmentHeight,
          opacity,
          duration,
          jitter,
          direction: resolvedDirection,
        });
        return next;
      });
    },
    [resolvedSegmentHeight, resolvedMinOpacity, resolvedMaxOpacity, resolvedMinDuration, resolvedMaxDuration, enableJitter, direction]
  );

  const handleSegmentComplete = useCallback(
    (lineIndex: number) => {
      setSegmentMap((prev) => {
        const next = new Map(prev);
        next.delete(lineIndex);
        return next;
      });
      if (loop) {
        const delay = (resolvedMinDelay + Math.random() * (resolvedMaxDelay - resolvedMinDelay)) * 1000;
        safeTimeout(() => spawnSegment(lineIndex), delay);
      }
    },
    [loop, resolvedMinDelay, resolvedMaxDelay, spawnSegment, safeTimeout]
  );

  useEffect(() => {
    setSegmentMap(new Map());
    if (!shouldAnimate || containerHeight <= 0) return;
    for (let i = 0; i < resolvedLineCount; i++) {
      const shouldStartActive = Math.random() > 0.3;
      const delay = shouldStartActive
        ? Math.random() * 2000
        : (resolvedMinDelay + Math.random() * (resolvedMaxDelay - resolvedMinDelay)) * 1000;
      safeTimeout(() => spawnSegment(i), delay);
    }
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current.clear();
    };
  }, [resolvedLineCount, resolvedMinDelay, resolvedMaxDelay, spawnSegment, safeTimeout, shouldAnimate, containerHeight]);

  const lineIndices = useMemo(() => Array.from({ length: resolvedLineCount }, (_, i) => i), [resolvedLineCount]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
        ...style,
      }}
    >
      {enableGradientMask && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: resolvedGradientMaskHeight,
              background: `linear-gradient(to bottom, ${finalMaskColor} 0%, transparent 100%)`,
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: resolvedGradientMaskHeight,
              background: `linear-gradient(to top, ${finalMaskColor} 0%, transparent 100%)`,
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
        </>
      )}
      <div style={{ display: "flex", justifyContent: "space-evenly", width: "100%", height: "100%", position: "relative" }}>
        {lineIndices.map((index) => {
          const segment = segmentMap.get(index);
          return (
            <div
              key={`line-${index}`}
              style={{
                width: resolvedLineWidth,
                height: "100%",
                backgroundColor: finalLineColor,
                position: "relative",
              }}
            >
              <AnimatePresence>
                {segment && (
                  <TravelingSegment
                    key={segment.id}
                    data={segment}
                    segmentColor={finalSegmentColor}
                    containerHeight={containerHeight}
                    lineWidth={resolvedLineWidth}
                    enablePulse={enablePulse}
                    enableGlow={enableGlow}
                    segmentMaxOpacity={resolvedMaxOpacity}
                    onComplete={() => handleSegmentComplete(index)}
                  />
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      {enableNoise && (
        <>
          <svg style={{ position: "absolute", width: 0, height: 0 }}>
            <filter id={noiseFilterId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves={3} stitchTiles="stitch" />
            </filter>
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              filter: `url(#${noiseFilterId})`,
              opacity: resolvedNoiseOpacity,
              zIndex: 1,
              pointerEvents: "none",
            }}
          />
        </>
      )}
    </div>
  );
}

function TravelingSegment({
  data,
  segmentColor,
  containerHeight,
  lineWidth,
  enablePulse,
  enableGlow,
  segmentMaxOpacity,
  onComplete,
}: {
  data: any;
  segmentColor: string;
  containerHeight: number;
  lineWidth: number;
  enablePulse: boolean;
  enableGlow: boolean;
  segmentMaxOpacity: number;
  onComplete: () => void;
}) {
  const { height, opacity, duration, jitter, direction } = data;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const startY = direction === "down" ? -height - 20 : containerHeight + 20;
  const endY = direction === "down" ? containerHeight + 20 : -height - 20;

  useEffect(() => {
    const timer = setTimeout(() => onCompleteRef.current(), duration * 1000);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <motion.div
      initial={{ y: startY, opacity: 0 }}
      animate={{
        y: endY,
        opacity: enablePulse ? [opacity * 0.7, Math.min(opacity * 1.3, segmentMaxOpacity)] : opacity,
      }}
      exit={{ opacity: 0 }}
      transition={{
        y: { duration, ease: "linear" },
        opacity: enablePulse
          ? { duration: duration * 0.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
          : { duration, ease: "linear" },
      }}
      style={{
        position: "absolute",
        left: jitter,
        width: lineWidth,
        height,
        backgroundColor: segmentColor,
        boxShadow: enableGlow ? `0 0 ${lineWidth * 6}px ${lineWidth * 2}px ${segmentColor}` : undefined,
        willChange: "transform, opacity",
      }}
    />
  );
}
