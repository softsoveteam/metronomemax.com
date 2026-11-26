"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { markingFor } from "@/lib/site";

const SIGS = [
  { label: "2/4", beats: 2 }, { label: "3/4", beats: 3 }, { label: "4/4", beats: 4 },
  { label: "5/4", beats: 5 }, { label: "6/8", beats: 6 }, { label: "7/8", beats: 7 },
];
const SUBS = [
  { label: "Quarter", n: 1 }, { label: "Eighths", n: 2 }, { label: "Triplets", n: 3 }, { label: "16ths", n: 4 },
];
const SOUNDS = ["Click", "Wood", "Beep"] as const;

const clamp = (v: number) => Math.min(300, Math.max(20, Math.round(v)));

export default function Metronome({ initialBpm = 120, compact = false }: { initialBpm?: number; compact?: boolean }) {
  const [bpm, setBpm] = useState(initialBpm);
  const [playing, setPlaying] = useState(false);
  const [beats, setBeats] = useState(4);
  const [sub, setSub] = useState(1);
  const [sound, setSound] = useState<(typeof SOUNDS)[number]>("Click");
  const [volume, setVolume] = useState(0.8);
  const [accent, setAccent] = useState(true);
  const [current, setCurrent] = useState(-1);
  const taps = useRef<number[]>([]);

  const ctx = useRef<AudioContext | null>(null);
  const timer = useRef<number | null>(null);
  const next = useRef(0);
  const idx = useRef(0); // sub-tick index within bar
  const live = useRef({ bpm, beats, sub, sound, volume, accent });
  live.current = { bpm, beats, sub, sound, volume, accent };

  const click = useCallback((time: number, kind: "accent" | "beat" | "sub") => {
    const c = ctx.current!;
    const { sound: s, volume: v } = live.current;
    const osc = c.createOscillator();
    const g = c.createGain();
    const base = s === "Wood" ? 800 : s === "Beep" ? 660 : 1000;
    osc.frequency.value = kind === "accent" ? base * 1.5 : kind === "beat" ? base : base * 0.75;
    osc.type = s === "Beep" ? "sine" : s === "Wood" ? "triangle" : "square";
    const level = (kind === "sub" ? 0.4 : 1) * v;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(Math.max(level, 0.0002), time + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, time + (s === "Beep" ? 0.09 : 0.04));
    osc.connect(g).connect(c.destination);
    osc.start(time);
    osc.stop(time + 0.12);
  }, []);

  const scheduler = useCallback(() => {
    const c = ctx.current!;
    while (next.current < c.currentTime + 0.12) {
      const { bpm: b, beats: nb, sub: sb, accent: ac } = live.current;
      const tick = idx.current;
      const beatNo = Math.floor(tick / sb) % nb;
      const isBeat = tick % sb === 0;
      click(next.current, isBeat ? (beatNo === 0 && ac ? "accent" : "beat") : "sub");
      if (isBeat) {
        const delay = Math.max(0, (next.current - c.currentTime) * 1000);
        window.setTimeout(() => setCurrent(beatNo), delay);
      }
      next.current += 60 / b / sb;
      idx.current = (tick + 1) % (nb * sb);
    }
  }, [click]);

  const start = useCallback(async () => {
    if (!ctx.current) ctx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    await ctx.current.resume();
    idx.current = 0;
    next.current = ctx.current.currentTime + 0.06;
    timer.current = window.setInterval(scheduler, 25);
    setPlaying(true);
  }, [scheduler]);

  const stop = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    setPlaying(false);
    setCurrent(-1);
  }, []);

  const toggle = useCallback(() => (timer.current ? stop() : start()), [start, stop]);

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); ctx.current?.close(); }, []);

  const tap = useCallback(() => {
    const now = performance.now();
    const t = taps.current;
    if (t.length && now - t[t.length - 1] > 2000) t.length = 0;
    t.push(now);
    if (t.length > 8) t.shift();
    if (t.length >= 2) {
      const avg = (t[t.length - 1] - t[0]) / (t.length - 1);
      setBpm(clamp(60000 / avg));
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" && (e.target as HTMLInputElement).type === "text") return;
      if (e.code === "Space") { e.preventDefault(); toggle(); }
      else if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); setBpm((b) => clamp(b + (e.shiftKey ? 10 : 1))); }
      else if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); setBpm((b) => clamp(b - (e.shiftKey ? 10 : 1))); }
      else if (e.key === "t" || e.key === "T") tap();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, tap]);

  const m = markingFor(bpm);

  return (
    <section className={`mlab ${compact ? "compact" : ""}`} aria-label="Online metronome">
      <div className="mlab-top">
        <div className="mlab-bpm" aria-live="polite">
          <button className="rnd" aria-label="Decrease BPM" onClick={() => setBpm((b) => clamp(b - 1))}>-</button>
          <div>
            <div className="num">{bpm}</div>
            <div className="unit">BPM &middot; {m.name}</div>
          </div>
          <button className="rnd" aria-label="Increase BPM" onClick={() => setBpm((b) => clamp(b + 1))}>+</button>
        </div>
        <input
          className="slider" type="range" min={20} max={300} value={bpm} aria-label="Tempo in beats per minute"
          onChange={(e) => setBpm(Number(e.target.value))}
        />
      </div>

      <div className="beats" role="img" aria-label={`Beat indicator, ${beats} beats per bar`}>
        {Array.from({ length: beats }, (_, i) => (
          <span key={i} className={`dot ${i === 0 ? "first" : ""} ${current === i ? "on" : ""}`} />
        ))}
      </div>

      <div className="actions">
        <button className="play" onClick={toggle} aria-pressed={playing}>{playing ? "Stop" : "Start"}</button>
        <button className="tap" onClick={tap}>Tap tempo</button>
      </div>

      <div className="opts">
        <fieldset><legend>Time signature</legend>
          {SIGS.map((s) => (
            <button key={s.label} className={beats === s.beats ? "chip sel" : "chip"} onClick={() => setBeats(s.beats)}>{s.label}</button>
          ))}
        </fieldset>
        <fieldset><legend>Subdivision</legend>
          {SUBS.map((s) => (
            <button key={s.n} className={sub === s.n ? "chip sel" : "chip"} onClick={() => setSub(s.n)}>{s.label}</button>
          ))}
        </fieldset>
        <fieldset><legend>Sound</legend>
          {SOUNDS.map((s) => (
            <button key={s} className={sound === s ? "chip sel" : "chip"} onClick={() => setSound(s)}>{s}</button>
          ))}
        </fieldset>
        <fieldset><legend>Volume &amp; accent</legend>
          <input type="range" min={0.1} max={1} step={0.05} value={volume} aria-label="Volume" onChange={(e) => setVolume(Number(e.target.value))} />
          <label className="chk"><input type="checkbox" checked={accent} onChange={(e) => setAccent(e.target.checked)} /> Accent beat 1</label>
        </fieldset>
      </div>
      <p className="hint">Shortcuts: Space start/stop &middot; Arrow keys change BPM (Shift = 10) &middot; T tap tempo</p>
    </section>
  );
}
