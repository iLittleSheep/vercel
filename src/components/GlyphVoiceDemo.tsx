"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import s from "./GlyphVoiceDemo.module.css";

type Beat = {
  id: "idle" | "summon" | "scan" | "lock" | "speak" | "fuse" | "rewrite";
  xray: boolean;
  title: string;
  sub: string;
  ane: string;
  gpu: string;
  dur: number;
};

const BEATS: Beat[] = [
  { id: "idle", xray: false, title: "Always on standby.", sub: "As quiet as a built-in part of the system.", ane: "Standby", gpu: "Standby", dur: 1900 },
  { id: "summon", xray: false, title: "One press to start.", sub: "No switching windows. Just start talking.", ane: "Ready", gpu: "Ready", dur: 1600 },
  { id: "scan", xray: true, title: "It reads what you are looking at.", sub: "The local GPU pulls the key details off the page in milliseconds.", ane: "Standby", gpu: "Reading Page", dur: 2600 },
  { id: "lock", xray: true, title: "Technical terms, locked in.", sub: "The proper nouns on the page are ready before you speak.", ane: "Standby", gpu: "Context Ready", dur: 2000 },
  { id: "speak", xray: true, title: "Say it, see it.", sub: "The Neural Engine does nothing but speech recognition, so it never stutters.", ane: "Decoding", gpu: "Standby", dur: 3300 },
  { id: "fuse", xray: true, title: "Voice meets context.", sub: "The Neural Engine and GPU hand off in real time to match what is on screen.", ane: "Syncing", gpu: "Matching", dur: 2300 },
  { id: "rewrite", xray: false, title: "Wrong words, gone.", sub: "The right spelling lands on screen, and nothing leaves your Mac.", ane: "Standby", gpu: "Refined", dur: 3300 },
];

// What the recognizer hears on its own, and what the page context turns it into.
const HEARD = ["Benchmark ", "co here", " and ", "em el ex", " on device"];
const FIXED = ["Benchmark ", "Cohere", " and ", "MLX", " on device"];
const RAW = HEARD.join("");
const TYPE_INTERVAL = 52;
const REDUCED_MOTION_BEAT = BEATS.length - 1;

function Transcript({ parts, className }: { parts: string[]; className: string }) {
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={className}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function GlyphVoiceDemo() {
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [typed, setTyped] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const curRef = useRef(0);
  const playingRef = useRef(true);
  const visibleRef = useRef(true);
  const elapsedRef = useRef(0);

  const goTo = useCallback((idx: number) => {
    curRef.current = idx;
    elapsedRef.current = 0;
    setCur(idx);
  }, []);

  // Respect reduced motion: hold on the final, corrected frame instead of autoplaying.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      playingRef.current = false;
      setPlaying(false);
      goTo(REDUCED_MOTION_BEAT);
    }
  }, [goTo]);

  // Only advance while the demo is actually on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      if (playingRef.current && visibleRef.current) {
        elapsedRef.current += dt;
        const dur = BEATS[curRef.current].dur;
        const fill = fillRefs.current[curRef.current];
        if (fill) {
          fill.style.width = `${Math.min(100, (elapsedRef.current / dur) * 100)}%`;
        }
        if (elapsedRef.current >= dur) {
          goTo((curRef.current + 1) % BEATS.length);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [goTo]);

  // The active dot's fill is driven by the frame loop; reset it on every step change.
  useLayoutEffect(() => {
    const fill = fillRefs.current[cur];
    if (fill) fill.style.width = playingRef.current ? "0%" : "100%";
  }, [cur]);

  // Type the raw transcript out during the "speak" step.
  useEffect(() => {
    if (BEATS[cur].id !== "speak") return;
    setTyped(0);
    const timer = window.setInterval(() => {
      setTyped((n) => {
        if (n + 1 >= RAW.length) window.clearInterval(timer);
        return n + 1;
      });
    }, TYPE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [cur]);

  const togglePlay = () => {
    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);
  };

  const onDotsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (cur + 1) % BEATS.length;
    else if (event.key === "ArrowLeft") next = (cur - 1 + BEATS.length) % BEATS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = BEATS.length - 1;
    if (next < 0) return;
    event.preventDefault();
    goTo(next);
    dotRefs.current[next]?.focus();
  };

  const beat = BEATS[cur];

  let hud;
  if (beat.id === "speak") {
    hud = typed >= RAW.length ? <Transcript parts={HEARD} className={s.err} /> : RAW.slice(0, typed);
  } else if (beat.id === "fuse") {
    hud = <Transcript parts={HEARD} className={s.err} />;
  } else if (beat.id === "rewrite") {
    hud = <Transcript parts={FIXED} className={s.fixed} />;
  } else {
    hud = <span className={s.hudIdle}>Listening…</span>;
  }

  return (
    <div
      ref={rootRef}
      className={s.studio}
      data-beat={beat.id}
      data-xray={beat.xray}
      data-playing={playing}
      role="group"
      aria-label="GlyphVoice demo: seven steps from standby to corrected text"
    >
      <div className={s.studioGlow} aria-hidden="true" />

      {/* Announce step changes only when the visitor is stepping through by hand. */}
      <div className={s.caption} aria-live={playing ? "off" : "polite"}>
        <div key={beat.id} className={s.captionInner}>
          <p className={s.captionTitle}>{beat.title}</p>
          <p className={s.captionSub}>{beat.sub}</p>
        </div>
      </div>

      <div className={s.stage} aria-hidden="true">
        <div className={s.aura} />
        <div className={s.bezel}>
          <div className={s.viewport}>
            <div className={s.chamber}>
              <div className={s.spotAne} />
              <div className={s.spotGpu} />

              <svg className={s.wafer} viewBox="0 0 940 500" fill="none" preserveAspectRatio="none">
                <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
                  <line x1="0" y1="150" x2="940" y2="150" />
                  <line x1="0" y1="290" x2="940" y2="290" />
                  <line x1="0" y1="430" x2="940" y2="430" />
                  <line x1="280" y1="40" x2="280" y2="500" />
                  <line x1="470" y1="40" x2="470" y2="500" />
                  <line x1="660" y1="40" x2="660" y2="500" />
                </g>
              </svg>

              <div className={s.dies}>
                <div className={`${s.die} ${s.dieAne}`}>
                  <div className={s.orbit} />
                  <div className={s.face}>
                    <div className={s.sheen} />
                    <div className={s.dieGlyph}>ANE</div>
                    <div className={s.dieSub}>Neural Engine</div>
                    <div className={s.dieTag}>{beat.ane}</div>
                  </div>
                </div>

                <div className={s.bridge}>
                  <svg viewBox="0 0 260 20">
                    <defs>
                      {/* userSpaceOnUse: a horizontal line has a zero-height bounding box. */}
                      <filter id="gv-bridge-glow" filterUnits="userSpaceOnUse" x="-10" y="-10" width="280" height="40">
                        <feGaussianBlur stdDeviation="3" result="b" />
                        <feMerge>
                          <feMergeNode in="b" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <line x1="6" y1="10" x2="254" y2="10" stroke="#63e6be" strokeWidth="2" filter="url(#gv-bridge-glow)" />
                    <circle className={s.bridgePulse} r="3.6" fill="#ffffff" filter="url(#gv-bridge-glow)">
                      <animateMotion dur="0.7s" repeatCount="indefinite" path="M 6 10 L 254 10" />
                    </circle>
                  </svg>
                  <div className={s.bridgeLabel}>Unified Memory</div>
                </div>

                <div className={`${s.die} ${s.dieGpu}`}>
                  <div className={s.orbit} />
                  <div className={s.face}>
                    <div className={s.sheen} />
                    <div className={s.dieGlyph}>GPU</div>
                    <div className={s.dieSub}>Metal · LLM</div>
                    <div className={s.dieTag}>{beat.gpu}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={s.glass}>
              <div className={s.innerGlow} />
              <div className={s.curtain} />

              <div className={s.chrome}>
                <div className={s.chromeDots}>
                  <i />
                  <i />
                  <i />
                </div>
                <div className={s.chromeDomain}>docs.glyph.dev / apple-silicon</div>
                <div className={s.chromeSpacer} />
              </div>

              <div className={s.pageBody}>
                <div className={s.pageNav}>
                  <div className={s.pageBrand}>Glyph Docs</div>
                  <div className={s.pageLinks}>
                    <span>Overview</span>
                    <span>Models</span>
                    <span>Apple Silicon</span>
                  </div>
                </div>
                <p className={s.pageTitle}>
                  Run <span className={s.kw}>Cohere</span> and <span className={s.kw}>MLX</span> natively on Mac.
                </p>
                <p className={s.pageText}>
                  Combine <span className={s.kw}>Cohere</span> acoustic models on the Neural Engine with local{" "}
                  <span className={s.kw}>MLX</span> language models on Metal GPU. Private, instant, and effortlessly
                  aware of your screen.
                </p>
              </div>
            </div>

            <div className={s.hudWrap}>
              <div className={s.hudBox}>
                <svg className={s.hudSvg} viewBox="0 0 540 126" fill="none">
                  <defs>
                    <linearGradient id="gv-hud-bg" x1="270" y1="2" x2="270" y2="122" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#353539" stopOpacity="0.96" />
                      <stop offset="55%" stopColor="#27272b" stopOpacity="0.97" />
                      <stop offset="100%" stopColor="#1e1e21" stopOpacity="0.98" />
                    </linearGradient>
                    <linearGradient id="gv-hud-stroke" x1="270" y1="2" x2="270" y2="122" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
                      <stop offset="50%" stopColor="#ffffff" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 38 4 H 502 C 521 4, 536 19, 536 38 C 536 57, 521 72, 502 72 H 424 C 406 72, 396 81, 396 96 C 396 111.5, 383.5 122, 368 122 H 172 C 156.5 122, 144 111.5, 144 96 C 144 81, 134 72, 116 72 H 38 C 19 72, 4 57, 4 38 C 4 19, 19 4, 38 4 Z"
                    fill="url(#gv-hud-bg)"
                    stroke="url(#gv-hud-stroke)"
                    strokeWidth="1.25"
                  />
                </svg>

                <div className={s.hudText}>{hud}</div>

                <div className={s.hudBar}>
                  <div className={s.hudX}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </div>
                  <div className={s.hudWave}>
                    {Array.from({ length: 15 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </div>
                  <div className={s.hudOk}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={s.controls}>
        <div className={s.pill} role="group" aria-label="Demo steps" onKeyDown={onDotsKeyDown}>
          {BEATS.map((b, i) => (
            <button
              key={b.id}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              type="button"
              className={s.dotBtn}
              aria-label={`Step ${i + 1} of ${BEATS.length}: ${b.title.replace(/\.$/, "")}`}
              aria-current={i === cur ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              <span className={s.dotTrack}>
                <span
                  ref={(el) => {
                    fillRefs.current[i] = el;
                  }}
                  className={s.dotFill}
                  style={i === cur ? undefined : { width: i < cur ? "100%" : "0%" }}
                />
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={s.playBtn}
          onClick={togglePlay}
          aria-label={playing ? "Pause demo" : "Play demo"}
        >
          {playing ? (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" rx="1.5" />
              <rect x="14" y="4" width="4" height="16" rx="1.5" />
            </svg>
          ) : (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: 1.5 }} aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
