export type Guide = { slug: string; title: string; h1: string; desc: string; intro: string; sections: { h: string; p: string[] }[]; faq: { q: string; a: string }[] };
export const GUIDES: Guide[] = [
  {
    slug: "how-to-use-a-metronome", title: "How to Use a Metronome: Beginner's Guide to Practice", h1: "How to Use a Metronome",
    desc: "Learn how to use a metronome step by step: set the BPM, pick a time signature, start slow and build speed. Includes practice routines and common mistakes.",
    intro: "A metronome gives you a steady beat to play against. Used well, it fixes rushing and dragging and makes new music easier to learn. Here is a simple way to start.",
    sections: [
      { h: "Step by step", p: ["Pick a slow tempo where you can play the passage without mistakes. For most beginners that is 60 to 80 BPM.", "Choose the time signature of your piece, such as 4/4, and keep the first beat accented so you always know where the bar starts.", "Start the click, listen for two bars, then join in. Aim to land exactly on the click, not slightly before or after it."] },
      { h: "Build speed the right way", p: ["Play the passage three times in a row without errors. Then raise the tempo by 4 to 5 BPM. If you make mistakes, drop back 10 BPM.", "Keep sessions short. Ten focused minutes with a metronome beat an hour of unfocused playing."] },
      { h: "Common mistakes", p: ["Starting too fast, ignoring the accent, and turning the click off the moment things get hard. Stay at the speed you can control.", "Another mistake is playing along without listening. Notice whether you are early (rushing) or late (dragging) and adjust."] },
    ],
    faq: [{ q: "What BPM should a beginner start at?", a: "Start between 60 and 80 BPM, or slower if you cannot play the passage cleanly." }, { q: "How long should I practice with a metronome?", a: "Ten to fifteen minutes per passage is enough. Focus on accuracy, then speed." }],
  },
  {
    slug: "what-is-bpm", title: "What Is BPM? Beats Per Minute Explained", h1: "What Is BPM?",
    desc: "BPM means beats per minute, the standard measure of musical tempo. Learn how BPM works, common BPM ranges by genre and how to find a song's BPM.",
    intro: "BPM stands for beats per minute. It counts how many beats occur in sixty seconds, so 60 BPM is one beat per second and 120 BPM is two beats per second.",
    sections: [
      { h: "How BPM works", p: ["Divide 60,000 by the BPM to get the length of one beat in milliseconds. At 120 BPM that is 500 ms. At 60 BPM it is 1000 ms.", "A higher BPM means a faster song. Most pop songs sit between 90 and 130 BPM."] },
      { h: "Typical BPM by style", p: ["Ballads often sit around 60 to 80 BPM. Hip-hop is commonly 80 to 100. Pop and rock live around 100 to 130. House and techno run about 120 to 140. Drum and bass is usually 160 to 180.", "These are rough ranges, not rules. Always check the actual song."] },
      { h: "How to find a song's BPM", p: ["Play the song and tap along using our tap tempo tool. After several taps the BPM settles. Then start the metronome to confirm the click matches the track."] },
    ],
    faq: [{ q: "What does 120 BPM mean?", a: "It means 120 beats every minute, or one beat every half second." }, { q: "Is BPM the same as tempo?", a: "BPM is the way tempo is measured. Tempo is the speed of the music, BPM is the number." }],
  },
  {
    slug: "metronome-for-guitar", title: "Metronome for Guitar: Practice Routines and Best BPM", h1: "Metronome for Guitar",
    desc: "Use an online metronome for guitar practice: strumming, scales, chord changes and picking speed. Includes BPM targets and a simple weekly routine.",
    intro: "Guitar timing improves fastest when you practice with a click. This guide shows where to start and how to build speed on scales, chords and riffs.",
    sections: [
      { h: "Chord changes", p: ["Set 60 BPM. Change chords on beat 1 of every bar and use the other three beats to prepare. When it is clean, change every two beats, then every beat."] },
      { h: "Scales and picking", p: ["Play scales as eighth notes with alternate picking. Start at 70 BPM and add 4 BPM only after three clean runs. Use the eighths or sixteenths subdivision to keep your picking hand even."] },
      { h: "Strumming patterns", p: ["Count 'one and two and three and four and' with the click. Down strokes land on the numbers, up strokes on the 'and'. Slow it to 70 BPM until the pattern is automatic."] },
      { h: "A simple 15 minute routine", p: ["Five minutes of chord changes, five of a scale or exercise, five on a song section. Log your best clean BPM and beat it slowly next time."] },
    ],
    faq: [{ q: "What BPM should I practice guitar at?", a: "Start at a speed where every note is clean, commonly 60 to 80 BPM, and increase gradually." }, { q: "Should I practice with a metronome every day?", a: "Using it for part of each session is enough. Pair it with playing along to songs." }],
  },
  {
    slug: "metronome-for-drums", title: "Metronome for Drums: Practice Tips, Rudiments and BPM Goals", h1: "Metronome for Drums",
    desc: "Drummer's guide to metronome practice: rudiments, grooves, fills and tempo goals. Use subdivisions and accents to build rock-solid time.",
    intro: "Time is a drummer's main job. Practicing with a metronome trains your internal clock so you hold steady with a band or a click track.",
    sections: [
      { h: "Rudiments", p: ["Play single strokes, doubles and paradiddles on a pad at 60 BPM using sixteenth notes. Raise the tempo in small steps once your sticking is even."] },
      { h: "Grooves and fills", p: ["Loop a basic rock groove at 80 BPM, then add a fill every four bars. Land the first beat after the fill exactly on the click."] },
      { h: "Click on 2 and 4", p: ["Set a tempo and imagine the click only on beats 2 and 4, where the snare lives. Try mentally muting the other beats and check you still line up."] },
      { h: "Tempo goals", p: ["Aim to hold 60, 90 and 120 BPM perfectly before pushing to 160 and above. Consistency beats top speed."] },
    ],
    faq: [{ q: "What is a good BPM for drum practice?", a: "Start around 60 to 80 BPM for new patterns and build up. Many players practice grooves between 80 and 120 BPM." }],
  },
  {
    slug: "metronome-for-piano", title: "Metronome for Piano: How to Practice Scales and Pieces", h1: "Metronome for Piano",
    desc: "How pianists use a metronome: hands separate, scales, difficult passages and tempo markings. Simple routines with BPM targets.",
    intro: "A metronome helps pianists keep an even pulse and avoid speeding up in easy parts and slowing down in hard ones.",
    sections: [
      { h: "Hands separate, then together", p: ["Learn each hand alone at a slow tempo with the click. Put hands together only when each hand is steady. Start at 50 to 60 BPM."] },
      { h: "Scales", p: ["Play scales in eighth notes at 60 BPM, then sixteenths. Increase by 4 BPM when two octaves are even in tone and timing."] },
      { h: "Difficult passages", p: ["Loop just the hard bars at a tempo you can manage. Keep the pulse steady through the awkward spots."] },
      { h: "Matching tempo markings", p: ["Use our tempo markings chart to turn Adagio, Andante or Allegro into a BPM and set the click accordingly."] },
    ],
    faq: [{ q: "Should pianists always use a metronome?", a: "Use it for technical work and passage building. Also practice without it to develop expressive timing." }],
  },
  {
    slug: "time-signatures-explained", title: "Time Signatures Explained: 4/4, 3/4, 6/8 and More", h1: "Time Signatures Explained",
    desc: "Understand time signatures with simple examples: 4/4, 3/4, 2/4, 6/8, 5/4 and 7/8. Hear each one on the metronome.",
    intro: "A time signature tells you how many beats are in each bar and which note value gets the beat. The metronome accents beat one so you can hear the bar.",
    sections: [
      { h: "4/4", p: ["Four beats per bar. The most common signature in pop, rock and hip-hop. Count 1 2 3 4."] },
      { h: "3/4", p: ["Three beats per bar. Used in waltzes and many ballads. Count 1 2 3 with a strong first beat."] },
      { h: "2/4", p: ["Two beats per bar. Common in marches and polkas. Count 1 2."] },
      { h: "6/8", p: ["Six eighth notes per bar, usually felt as two groups of three. Count 1 2 3 4 5 6 with stress on 1 and 4."] },
      { h: "5/4 and 7/8", p: ["Odd meters. 5/4 is often felt as 3+2 or 2+3. 7/8 is commonly 2+2+3. Practice slowly with the accent on beat one."] },
    ],
    faq: [{ q: "What is the most common time signature?", a: "4/4, also called common time." }],
  },
];
