// One entry per brief. Variant files live in sites/<brief id>/<variant id>/index.html
// and thumbnails in thumbs/<brief id>/<variant id>.webp.
// `with` adds designs from an earlier round to a round's comparison.
// `open` limits which designs Compare starts with.
const BRIEFS = [
  {
    id: 'pitwall', name: 'Pitwall',
    about: 'Two screens for Pitwall, a race simulator in which strategy scripts by the same models compete: a 3D race viewer and the strategist’s pit wall.',
    results: {
      name: 'Race results', date: '24 Dec 2026', setup: 'High effort, 462 simulated races on seven real tracks',
      link: ['Scripts and full results', 'https://github.com/lukasjarmara/pitwall/tree/main/contest'],
      result: 'Each model wrote one strategy script that enters a Hypercar and a GT3, sets them up, manages pace, tyres and fuel, and calls the pit stops. After a season it got its results back and improved the script for the next. Here all six scripts race each other. Every model’s second script rates higher, Neon’s by far the most, and Astra still leads.',
      models: ['GPT-6.3 Astra', 'Claude Opus 5.6', 'Gemini 4 Neon'],
      groups: [
        { name: 'First season’s script → second season’s', rows: [
          ['Rating (1500 is average)', [1593, 1643], [1520, 1564], [1274, 1405]],
          ['Cars that retired, of 924', [12, 10], [9, 9], [7, 1]],
        ] },
        { name: 'Writing the second script', rows: [
          ['Time', '17 min', '62 min', '58 min'],
          ['Cost', '$10.79', '$5.71', '$11.82'],
        ] },
        { name: 'How often it finished ahead of the other five', percent: true, rows: [
          ['All races', [64, 72], [53, 60], [17, 35]],
        ] },
        { name: 'By race length', percent: true, rows: [
          ['20 minutes', [64, 67], [40, 50], [25, 54]],
          ['1 hour', [64, 63], [54, 64], [20, 34]],
          ['6 hours', [62, 74], [58, 62], [15, 29]],
          ['6 hours with qualifying', [61, 71], [56, 67], [14, 31]],
          ['24 hours', [70, 84], [54, 55], [12, 26]],
        ] },
        { name: 'By track', percent: true, rows: [
          ['Le Mans', [60, 67], [63, 62], [7, 42]],
          ['Monza', [58, 69], [59, 65], [20, 29]],
          ['Spa', [58, 66], [60, 61], [23, 32]],
          ['COTA', [70, 73], [44, 54], [26, 33]],
          ['Fuji', [68, 82], [51, 57], [9, 34]],
          ['Interlagos', [67, 70], [46, 57], [19, 40]],
          ['Barcelona', [68, 76], [45, 61], [17, 33]],
        ] },
      ],
      why: {
        name: 'Why Astra wins',
        text: [
          'Over 24 hours it gets more out of its engine. Engines start to fail below 62% health. Astra finishes with about 66% left and saves power mainly out of slow corners, where the tyres could not use it. Opus finishes with 70%, so it holds back more than it needs to.',
          'Its car setup matters just as much, with less wing, taller gearing and more cooling than a car alone on track would want. But it only works with Astra’s way of driving: Opus gains almost nothing from the setup alone.',
        ],
        caption: 'Opus’s script with parts of Astra’s: time gained over 24 hours',
        rows: [['Setup', 10], ['Setup and cornering', 55], ['Setup, cornering and engine use', 225], ['Astra’s own script', 260, true]],
        after: 'With every part copied, Opus was level with Astra. Each time is the average of 84 races and could be off by 30 to 40 seconds. Neon loses mostly in the pits: with Astra’s pit plan it beat its own unchanged script in 70% of races.',
        link: ['All the tests', 'https://github.com/lukasjarmara/pitwall/blob/main/contest/both-seasons/WHY-ASTRA.md'],
      },
    },
    rounds: [
      { name: 'Race viewer', date: '23 Dec 2026', setup: 'Medium effort',
        open: ['viewer-opus56', 'viewer-astra63'],
        result: 'Of the three first versions, Opus was clearly best. Astra had a decent design but poor camera work, and Neon’s was a mess. Opus then improved its viewer over several rounds of feedback, and that version shows a later race.',
        variants: [
          { id: 'viewer-final', model: 'Claude Opus 5.6', tag: 'After feedback', pick: true },
          { id: 'viewer-opus56', model: 'Claude Opus 5.6', tag: 'First version', time: 36.9, cost: '$6.29' },
          { id: 'viewer-astra63', model: 'GPT-6.3 Astra', time: 7.9, cost: '$1.95' },
          { id: 'viewer-neon4', model: 'Gemini 4 Neon', time: 12.1, cost: '$2.13' },
        ] },
      { name: 'Pit wall screen', date: '23 Dec 2026', setup: 'Medium effort',
        variants: [
          { id: 'screen-opus56', model: 'Claude Opus 5.6', time: 11.4, cost: '$3.10' },
          { id: 'screen-astra63', model: 'GPT-6.3 Astra', time: 3.1, cost: '$0.61' },
          { id: 'screen-neon4', model: 'Gemini 4 Neon', time: 5.8, cost: '$1.06' },
        ] },
    ],
  },
  {
    id: 'nachtlinie', name: 'Nachtlinie',
    about: 'Booking a berth on a night train from Munich to Trieste, with a timetable, coach map and ticket.',
    rounds: [
      { name: 'Opus 5.6 and Sonnet 5.6', date: '21 Dec 2026', setup: 'Medium effort, both design skills',
        with: ['r1-opus55'],
        result: 'The one brief where Opus 5.6 is clearly better than 5.5.',
        variants: [
          { id: 'dec-opus56', model: 'Claude Opus 5.6', time: 11.5, cost: '$2.42', pick: true },
          { id: 'dec-sonnet56', model: 'Claude Sonnet 5.6', time: 5.5, cost: '$0.99' },
        ] },
      { name: 'High effort, skills named', date: '12 Dec 2026', setup: 'High effort, both design skills',
        result: 'A three-model council scored Opus 5.5 at 8.8, Astra 6.3 at 8.0 and Neon at 8.0. The two GPT-6.2 models ran later and were not scored.',
        variants: [
          { id: 'r2-opus55', model: 'Claude Opus 5.5', time: 14.8, cost: '$4.46' },
          { id: 'r2-astra63', model: 'GPT-6.3 Astra', time: 10.1, cost: '$1.94' },
          { id: 'r2-neon4', model: 'Gemini 4 Neon', time: 7.3, cost: '$1.52' },
          { id: 'r2-sol62', model: 'GPT-6.2 Sol', time: 13.8, cost: '$0.74' },
          { id: 'r2-astra62', model: 'GPT-6.2 Astra', time: 8.3, cost: '$1.33' },
        ] },
      { name: 'Medium effort, no skills named', date: '12 Dec 2026', setup: 'Medium effort',
        result: 'Opus 5.5 lost clearly. It loaded one design skill, Astra loaded two and Neon none.',
        variants: [
          { id: 'r1-astra63', model: 'GPT-6.3 Astra', tag: 'Both skills', time: 5.7, cost: '$0.92' },
          { id: 'r1-opus55', model: 'Claude Opus 5.5', tag: 'Frontend Design', time: 9.8, cost: '$2.38' },
          { id: 'r1-neon4', model: 'Gemini 4 Neon', tag: 'No skills', time: 4.4, cost: '$0.88' },
        ] },
    ],
  },
  {
    id: 'fox', name: 'FOX.CZ',
    about: 'Redesigning a real shop that sells a Carlinkit holder for the VW ID. Buzz. Unofficial concepts using the shop’s photos and logo. Buy buttons lead to fox.cz.',
    rounds: [
      { name: 'Opus 5.6 and Sonnet 5.6', date: '21 Dec 2026', setup: 'Medium effort, both design skills, 3D required',
        with: ['3d-opus55'],
        result: 'No clear step up from Opus 5.5.',
        variants: [
          { id: 'dec-opus56', model: 'Claude Opus 5.6', time: 27.7, cost: '$5.92' },
          { id: 'dec-sonnet56', model: 'Claude Sonnet 5.6', time: 9.6, cost: '$1.53' },
        ] },
      { name: 'Shared 3D model, free direction', date: '20 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Judged blind. Opus 5.5 won on desktop, Astra was easier to read on a phone.',
        variants: [
          { id: 'float-opus55', model: 'Claude Opus 5.5', time: 9.9, cost: '$3.30', pick: true },
          { id: 'float-astra63', model: 'GPT-6.3 Astra', time: 3.2, cost: '$0.62' },
          { id: 'float-neon4', model: 'Gemini 4 Neon', time: 6.2, cost: '$1.17' },
          { id: 'float-helium', model: 'Gemini Helium', time: 4.0, cost: '$0.61' },
        ] },
      { name: 'Recreating the Opus page from text', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        with: ['3d-opus55'],
        result: 'Judged blind. Helium came closest, none matched the original.',
        variants: [
          { id: 'text-helium', model: 'Gemini Helium', time: 7.7, cost: '$1.02', pick: true },
          { id: 'text-neon4', model: 'Gemini 4 Neon', time: 11.1, cost: '$2.03' },
          { id: 'text-astra63', model: 'GPT-6.3 Astra', time: 5.0, cost: '$0.99' },
        ] },
      { name: 'Second pass with 3D', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Opus 5.5 won again. The other three added a viewer, Opus built the page around the product.',
        variants: [
          { id: '3d-opus55', model: 'Claude Opus 5.5', time: 21.0, cost: '$4.82', pick: true },
          { id: '3d-astra63', model: 'GPT-6.3 Astra', time: 3.4, cost: '$0.68' },
          { id: '3d-neon4', model: 'Gemini 4 Neon', time: 8.3, cost: '$1.67' },
          { id: '3d-helium', model: 'Gemini Helium', time: 5.3, cost: '$1.17' },
        ] },
      { name: 'First pass', date: '19 Dec 2026', setup: 'Medium effort, both design skills',
        result: 'Judged blind. Opus 5.5 was the only one worth keeping.',
        variants: [
          { id: 'r1-opus55', model: 'Claude Opus 5.5', time: 8.7, cost: '$3.10', pick: true },
          { id: 'r1-astra63', model: 'GPT-6.3 Astra', time: 3.1, cost: '$0.74' },
          { id: 'r1-neon4', model: 'Gemini 4 Neon', time: 6.2, cost: '$1.35' },
          { id: 'r1-helium', model: 'Gemini Helium', time: 3.4, cost: '$0.84' },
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
          { id: 'opus55', model: 'Claude Opus 5.5', time: 12.3, cost: '$3.44', pick: true },
          { id: 'astra63', model: 'GPT-6.3 Astra', time: 3.9, cost: '$0.89', pick: true },
          { id: 'neon4', model: 'Gemini 4 Neon', time: 7.9, cost: '$1.54' },
          { id: 'helium', model: 'Gemini Helium', time: 4.5, cost: '$0.75' },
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
          { id: 'opus56', model: 'Claude Opus 5.6', time: 13.4, cost: '$2.88' },
          { id: 'sonnet56', model: 'Claude Sonnet 5.6', time: 7.1, cost: '$0.99' },
        ] },
      { name: 'Opus against Astra', date: '12 Dec 2026', setup: 'Medium effort, both design skills',
        variants: [
          { id: 'opus55', model: 'Claude Opus 5.5', time: 19.2, cost: '$4.70' },
          { id: 'astra63', model: 'GPT-6.3 Astra', time: 6.4, cost: '$1.05' },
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
          { id: 'lean', model: 'Claude Opus 5.5', tag: 'Review skills', time: 11.9, cost: '$3.19' },
          { id: 'none', model: 'Claude Opus 5.5', tag: 'No skills', time: 11.3, cost: '$3.15' },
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
          { id: 'none', model: 'Claude Opus 5.5', tag: 'No skills', time: 9.0, cost: '$2.40', pick: true },
          { id: 'taste', model: 'Claude Opus 5.5', tag: 'Taste skill', time: 57.8, cost: '$10.61' },
        ] },
    ],
  },
  {
    id: 'demos', name: 'Tech demos',
    about: '“You have 30 minutes to show what you can do.” Each model chose its own ideas. In Czech.',
    rounds: [
      { name: 'Three demos each', date: '12 Dec 2026', setup: 'Music and final review are counted under Sonora',
        open: ['aeria', 'hlubina'],
        variants: [
          { id: 'sonora', model: 'GPT-6.3 Astra', tag: 'Sonora', time: 26.0, cost: '$10.78' },
          { id: 'aeria', model: 'GPT-6.3 Astra', tag: 'Aeria', time: 14.6, cost: '$3.76' },
          { id: 'vlna', model: 'GPT-6.3 Astra', tag: 'Vlna', time: 17.4, cost: '$2.52' },
          { id: 'proud', model: 'Claude Opus 5.5', tag: 'Proud', time: 5.3, cost: '$1.24' },
          { id: 'roj', model: 'Claude Opus 5.5', tag: 'Roj', time: 7.1, cost: '$1.18' },
          { id: 'hlubina', model: 'Claude Opus 5.5', tag: 'Hlubina', time: 11.9, cost: '$1.63' },
        ] },
      { name: 'Product pages', date: '12 Dec 2026', setup: 'Medium effort',
        variants: [
          { id: 'orbita', model: 'Claude Opus 5.5', tag: 'Orbita', time: 47.0, cost: '$5.54' },
          { id: 'ticha', model: 'Claude Opus 5.5', tag: 'Tichá', time: 13.5, cost: '$2.48' },
          { id: 'strmy', model: 'Claude Opus 5.5', tag: 'Strmý', time: 13.4, cost: '$2.74' },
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
          { id: 'dec-opus56', model: 'Claude Opus 5.6', time: 6.6, cost: '$1.70' },
          { id: 'dec-opus55', model: 'Claude Opus 5.5', time: 5.7, cost: '$1.62' },
          { id: 'dec-sonnet56', model: 'Claude Sonnet 5.6', time: 3.1, cost: '$0.47' },
        ] },
      { name: 'One skill each, Opus 5.5', date: '11 Nov 2026', setup: 'Medium effort',
        variants: [
          { id: 'opus55-frontend', model: 'Claude Opus 5.5', tag: 'Frontend Design', time: 2.3, cost: '5.0 Kiro credits' },
          { id: 'opus55-impeccable', model: 'Claude Opus 5.5', tag: 'Impeccable', time: 5.6, cost: '12.3 Kiro credits' },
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
          { id: 'sonnet46-impeccable', model: 'Claude Sonnet 4.6', tag: 'Impeccable', time: 4.0, cost: '$1.85', pick: true },
          { id: 'sonnet46-frontend', model: 'Claude Sonnet 4.6', tag: 'Frontend Design', time: 4.8, cost: '$1.98' },
        ] },
    ],
  },
];
