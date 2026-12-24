# AI design comparisons

**[Open the comparison page](https://lukasjarmara.github.io/ai-design-comparisons/)**

The same design briefs given to different AI models, and to the same model with different design skills. Pick any designs of a brief and use them side by side, at desktop or phone size, scrolling together, with the names hidden if you want to judge blind.

| Brief | Designs | Models |
| --- | --- | --- |
| [Pitwall](briefs/pitwall.txt), race viewer and pit wall screen for [a race simulator](https://github.com/lukasjarmara/pitwall) | 7 | Opus 5.6, GPT-6.3 Astra, Gemini 4 Neon |
| [Nachtlinie](briefs/nachtlinie.txt), night train booking | 10 | Opus 5.6, Sonnet 5.6, Opus 5.5, GPT-6.3 Astra, GPT-6.2 Astra, GPT-6.2 Sol, Gemini 4 Neon |
| [FOX.CZ](briefs/fox.txt), product shop redesign | 17 | Opus 5.6, Sonnet 5.6, Opus 5.5, GPT-6.3 Astra, Gemini 4 Neon, Gemini Helium |
| [Afterlight](briefs/afterlight.txt), film festival planner | 4 | Opus 5.5, GPT-6.3 Astra, Gemini 4 Neon, Gemini Helium |
| [Bogen](briefs/bogen.txt), risograph poster studio | 4 | Opus 5.6, Sonnet 5.6, Opus 5.5, GPT-6.3 Astra |
| [Alpinum 2140m](briefs/alpinum.txt), alpine seed bank | 2 | Opus 5.5 with and without review skills |
| [Schnitt & Raum](briefs/schnitt-raum.txt), vinyl-cutting studio | 2 | Opus 5.5 with and without the taste skill |
| [Tech demos](briefs/demos.txt), interactive 3D | 9 | Opus 5.5, GPT-6.3 Astra |
| [Marea House](briefs/marea.txt), small hotel | 9 | Opus 5.6, Sonnet 5.6, Opus 5.5, Sonnet 4.6, GPT-6.1 Sol |

Results are one person's judgement of one run per model, so treat them as opinions, not a benchmark.

Costs are the tokens each run used at the provider's API list price in December 2026. The runs themselves were on subscriptions, so nobody paid these amounts. Two Marea House designs ran in Kiro, which only reports credits. The Marea House cost for Sonnet 5.6 is an estimate, because that session also drafted two other pages.

## Add a design

1. Put the page in `sites/<brief>/<design>/index.html`, using relative paths only.
2. Save a 16:10 desktop screenshot as `thumbs/<brief>/<design>.webp`.
3. Add it to a round in [`viewer/data.js`](viewer/data.js).
4. Run `python3 version.py`, so browsers load the new version instead of a cached one.

There is no build step. Preview with `python3 -m http.server`.

## Third-party material

- FOX.CZ is a real shop. The redesigns are unofficial concepts that use its photos and logo. Their buy buttons lead to fox.cz instead of a checkout, and the pages are hidden from search engines.
- Photos in the Schnitt & Raum taste version are from Wikimedia Commons, credited in [its credits page](sites/schnitt-raum/taste/credits.html).
- The Pitwall pages show Spa-Francorchamps with a photo and ground heights by Service public de Wallonie (CC BY 4.0) and the route from © OpenStreetMap contributors (ODbL 1.0). The race viewers use Three.js (MIT).
- The viewer uses Familjen Grotesk under the [SIL Open Font License](viewer/familjen-grotesk-LICENSE.txt).
