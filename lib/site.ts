export const SITE = {
  name: "MetronomeMax",
  url: "https://metronomemax.com",
  title: "Metronome Online - Free, Accurate Metronome with Tap Tempo | MetronomeMax",
  description:
    "Free online metronome with adjustable BPM (20-300), time signatures, subdivisions, accents and tap tempo. Accurate Web Audio timing, no download or sign-up.",
};

export const TEMPO_MARKINGS = [
  { name: "Grave", min: 20, max: 40, note: "Very slow, solemn" },
  { name: "Largo", min: 40, max: 60, note: "Broad and slow" },
  { name: "Larghetto", min: 60, max: 66, note: "Rather broad" },
  { name: "Adagio", min: 66, max: 76, note: "Slow and stately" },
  { name: "Andante", min: 76, max: 108, note: "Walking pace" },
  { name: "Moderato", min: 108, max: 120, note: "Moderate" },
  { name: "Allegro", min: 120, max: 156, note: "Fast and bright" },
  { name: "Vivace", min: 156, max: 176, note: "Lively" },
  { name: "Presto", min: 168, max: 200, note: "Very fast" },
  { name: "Prestissimo", min: 200, max: 300, note: "As fast as possible" },
];

export function markingFor(bpm: number) {
  return TEMPO_MARKINGS.find((m) => bpm >= m.min && bpm < m.max) ?? TEMPO_MARKINGS[TEMPO_MARKINGS.length - 1];
}

export const COMMON_BPMS = [40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 200];
export const ALL_BPMS = Array.from({ length: 261 }, (_, i) => i + 40); // 40..300

export const FAQ = [
  { q: "What is an online metronome?", a: "An online metronome is a browser-based tool that plays a steady click at a tempo you choose, measured in beats per minute (BPM). It helps musicians practice timing, build speed and stay in time without installing an app." },
  { q: "How do I use the MetronomeMax metronome?", a: "Set the BPM with the slider, the plus and minus buttons or by tapping the tempo. Pick a time signature, choose a subdivision if you want, then press Start or the space bar. Use accents to hear beat one stand out." },
  { q: "What BPM should I practice at?", a: "Start at a tempo where you can play the passage cleanly, often 60 to 80 BPM. Raise it by 4 to 5 BPM only when you can play it three times in a row without mistakes." },
  { q: "How accurate is this metronome?", a: "It uses the Web Audio API clock with a look-ahead scheduler, so beats are scheduled on the audio hardware timeline instead of relying on JavaScript timers. That keeps the tempo steady even when the tab is busy." },
  { q: "What is tap tempo?", a: "Tap tempo lets you tap a button or the T key in time with a song. The tool averages your last taps and sets the BPM to match, which is handy for finding the tempo of a track." },
  { q: "Does the metronome work on mobile and offline?", a: "Yes. It works in modern mobile and desktop browsers. Once the page has loaded the click engine runs locally, so it needs no account and sends no audio data anywhere." },
  { q: "What do Allegro, Andante and Adagio mean?", a: "They are Italian tempo markings. Adagio is slow (about 66-76 BPM), Andante is walking pace (76-108 BPM) and Allegro is fast and bright (120-156 BPM). See our tempo markings chart for the full list." },
  { q: "Is MetronomeMax free?", a: "Yes. The metronome and all tools on MetronomeMax are free to use, with no sign-up." },
];
