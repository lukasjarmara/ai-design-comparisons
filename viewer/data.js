// One entry per brief. Variant files live in sites/<brief id>/<variant id>/index.html
// and thumbnails in thumbs/<brief id>/<variant id>.webp.
// `with` adds designs from an earlier round to a round's comparison.
const BRIEFS = [
  {
    id: 'nachtlinie', name: 'Nachtlinie',
    about: 'Booking a berth on a night train from Munich to Trieste, with a timetable, coach map and ticket.',
    rounds: [
      { name: 'Opus 5.6 and Sonnet 5.6', date: '21 Dec 2026', setup: 'Medium effort, both design skills',
        with: ['r1-opus55'],
        result: 'The one brief where Opus 5.6 is clearly better than 5.5.',
        variants: [
          { id: 'dec-opus56', model: 'Claude Opus 5.6', time: 11.5, pick: true },
          { id: 'dec-sonnet56', model: 'Claude Sonnet 5.6', time: 5.5 },
        ] },
      { name: 'High effort, skills named', date: '12 Dec 2026', setup: 'High effort, both design skills',
        result: 'A three-model council scored Opus 5.5 at 8.8, Astra 6.3 at 8.0 and Neon at 8.0. The two GPT-6.2 models ran later and were not scored.',
        variants: [
          { id: 'r2-opus55', model: 'Claude Opus 5.5', time: 14.8, cost: '$4.46' },
          { id: 'r2-astra63', model: 'GPT-6.3 Astra', time: 10.1, cost: '$1.94' },
          { id: 'r2-neon4', model: 'Gemini 4 Neon', time: 7.3 },
          { id: 'r2-sol62', model: 'GPT-6.2 Sol', time: 13.8, cost: '$0.74' },
          { id: 'r2-astra62', model: 'GPT-6.2 Astra', time: 8.3, cost: '$1.33' },
        ] },
      { name: 'Medium effort, no skills named', date: '12 Dec 2026', setup: 'Medium effort',
        result: 'Opus 5.5 lost clearly. It loaded one design skill, Astra loaded two and Neon none.',
        variants: [
          { id: 'r1-astra63', model: 'GPT-6.3 Astra', tag: 'Both skills', time: 5.7 },
          { id: 'r1-opus55', model: 'Claude Opus 5.5', tag: 'Frontend Design', time: 9.8 },
          { id: 'r1-neon4', model: 'Gemini 4 Neon', tag: 'No skills', time: 4.4 },
        ] },
    ],
  },
  {
    id: 'fox', name: 'FOX.CZ',
    about: 'Redesigning a real shop that sells a Carlinkit holder for the VW ID. Buzz. Unofficial, and shown as scroll-through screenshots because the pages use the shop’s own photos and logo.',
    rounds: [
      { name: 'Opus 5.6 and Sonnet 5.6', date: '21 Dec 2026', setup: 'Medium effort, both design skills, 3D required',
        with: ['3d-opus55'],
        result: 'No clear step up from Opus 5.5.',
        variants: [
          { id: 'dec-opus56', model: 'Claude Opus 5.6', time: 27.7 },
          { id: 'dec-sonnet56', model: 'Claude Sonnet 5.6', time: 9.6 },
        ] },
      { name: 'Shared 3D model, free direction', date: '20 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Judged blind. Opus 5.5 won on desktop, Astra was easier to read on a phone.',
        variants: [
          { id: 'float-opus55', model: 'Claude Opus 5.5', time: 9.9, pick: true },
          { id: 'float-astra63', model: 'GPT-6.3 Astra', time: 3.2 },
          { id: 'float-neon4', model: 'Gemini 4 Neon', time: 6.2 },
          { id: 'float-helium', model: 'Gemini Helium', time: 4.0 },
        ] },
      { name: 'Recreating the Opus page from text', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        with: ['3d-opus55'],
        result: 'Judged blind. Helium came closest, none matched the original.',
        variants: [
          { id: 'text-helium', model: 'Gemini Helium', time: 7.7, pick: true },
          { id: 'text-neon4', model: 'Gemini 4 Neon', time: 11.1 },
          { id: 'text-astra63', model: 'GPT-6.3 Astra', time: 5.0 },
        ] },
      { name: 'Second pass with 3D', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Opus 5.5 won again. The other three added a viewer, Opus built the page around the product.',
        variants: [
          { id: '3d-opus55', model: 'Claude Opus 5.5', time: 21.0, pick: true },
          { id: '3d-astra63', model: 'GPT-6.3 Astra', time: 3.4 },
          { id: '3d-neon4', model: 'Gemini 4 Neon', time: 8.3 },
          { id: '3d-helium', model: 'Gemini Helium', time: 5.3 },
        ] },
      { name: 'First pass', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Judged blind. Opus 5.5 was the only one worth keeping.',
        variants: [
          { id: 'r1-opus55', model: 'Claude Opus 5.5', time: 8.7, pick: true },
          { id: 'r1-astra63', model: 'GPT-6.3 Astra', time: 3.1 },
          { id: 'r1-neon4', model: 'Gemini 4 Neon', time: 6.2 },
          { id: 'r1-helium', model: 'Gemini Helium', time: 3.4 },
        ] },
    ],
  },
  {
    id: 'afterlight', name: 'Afterlight',
    about: 'Planning three nights at a Prague film festival without booking two films at once.',
    rounds: [
      { name: 'Four models', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Judged blind. Astra looked the most professional, Opus the most playful, both Geminis average.',
        variants: [
          { id: 'opus55', model: 'Claude Opus 5.5', time: 12.3, pick: true },
          { id: 'astra63', model: 'GPT-6.3 Astra', time: 3.9, pick: true },
          { id: 'neon4', model: 'Gemini 4 Neon', time: 7.9 },
          { id: 'helium', model: 'Gemini Helium', time: 4.5 },
        ] },
    ],
  },
  {
    id: 'bogen', name: 'Bogen',
    about: 'A risograph studio for composing a poster, separating its inks and pulling a print.',
    rounds: [
      { name: 'Opus 5.6 and Sonnet 5.6', date: '21 Dec 2026', setup: 'Medium effort, both design skills',
        with: ['opus55'],
        result: 'No clear step up from Opus 5.5.',
        variants: [
          { id: 'opus56', model: 'Claude Opus 5.6', time: 13.4 },
          { id: 'sonnet56', model: 'Claude Sonnet 5.6', time: 7.1 },
        ] },
      { name: 'Opus against Astra', date: '12 Dec 2026', setup: 'Medium effort, both design skills',
        variants: [
          { id: 'opus55', model: 'Claude Opus 5.5', time: 19.2 },
          { id: 'astra63', model: 'GPT-6.3 Astra', time: 6.4 },
        ] },
    ],
  },
  {
    id: 'alpinum', name: 'Alpinum 2140m',
    about: 'A seed bank and weather station in the Swiss Alps, with a herbarium and seed requests.',
    rounds: [
      { name: 'Review skills against none', date: '5 Dec 2026',
        result: 'The review skills cost no extra tokens.',
        variants: [
          { id: 'lean', model: 'Claude Opus 5.5', tag: 'Review skills', time: 11.9 },
          { id: 'none', model: 'Claude Opus 5.5', tag: 'No skills', time: 11.3 },
        ] },
    ],
  },
  {
    id: 'schnitt-raum', name: 'Schnitt & Raum',
    about: 'A vinyl-cutting studio in Leipzig, with a price estimator, record archive and listening nights.',
    rounds: [
      { name: 'Taste skill against none', date: '5 Dec 2026',
        result: 'The taste skill made it worse, took six times longer and used 16 times the tokens.',
        variants: [
          { id: 'none', model: 'Claude Opus 5.5', tag: 'No skills', time: 9.0, pick: true },
          { id: 'taste', model: 'Claude Opus 5.5', tag: 'Taste skill', time: 57.8 },
        ] },
    ],
  },
  {
    id: 'marea', name: 'Marea House',
    about: 'A landing page for a small hotel in Mallorca, from three supplied photos.',
    rounds: [
      { name: 'Opus 5.6 and Sonnet 5.6', date: '21 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'No clear step up from Opus 5.5.',
        variants: [
          { id: 'dec-opus56', model: 'Claude Opus 5.6', time: 6.6 },
          { id: 'dec-opus55', model: 'Claude Opus 5.5', time: 5.7 },
          { id: 'dec-sonnet56', model: 'Claude Sonnet 5.6', time: 3.1 },
        ] },
      { name: 'One skill each, Opus 5.5', date: '11 Nov 2026', setup: 'Medium effort',
        variants: [
          { id: 'opus55-frontend', model: 'Claude Opus 5.5', tag: 'Frontend Design', time: 2.3 },
          { id: 'opus55-impeccable', model: 'Claude Opus 5.5', tag: 'Impeccable', time: 5.6 },
        ] },
      { name: 'One skill each, GPT-6.1 Sol', date: '11 Nov 2026', setup: 'Medium effort',
        result: 'Frontend Design, narrowly.',
        variants: [
          { id: 'sol61-frontend', model: 'GPT-6.1 Sol', tag: 'Frontend Design', time: 2.8, cost: '$0.13', pick: true },
          { id: 'sol61-impeccable', model: 'GPT-6.1 Sol', tag: 'Impeccable', time: 3.8, cost: '$0.23' },
        ] },
      { name: 'One skill each, Sonnet 4.6', date: '11 Nov 2026',
        result: 'Impeccable, though neither was good.',
        variants: [
          { id: 'sonnet46-impeccable', model: 'Claude Sonnet 4.6', tag: 'Impeccable', time: 4.0, pick: true },
          { id: 'sonnet46-frontend', model: 'Claude Sonnet 4.6', tag: 'Frontend Design', time: 4.8 },
        ] },
    ],
  },
];
