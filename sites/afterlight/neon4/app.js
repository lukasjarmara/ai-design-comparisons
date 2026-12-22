(function () {
  'use strict';

  const DAYS = [
    { id: '2027-04-16', short: 'Fri 16 Apr', label: 'Friday 16 April' },
    { id: '2027-04-17', short: 'Sat 17 Apr', label: 'Saturday 17 April' },
    { id: '2027-04-18', short: 'Sun 18 Apr', label: 'Sunday 18 April' }
  ];

  const VENUES = {
    aero: {
      id: 'aero',
      name: 'Kino Aero',
      district: 'Žižkov',
      address: 'Biskupcova 31',
      tram: 'Tram 9, 10, 11 (Biskupcova)',
      dotClass: 'venue-aero'
    },
    oko: {
      id: 'oko',
      name: 'Bio Oko',
      district: 'Letná',
      address: 'Františka Křížka 15',
      tram: 'Tram 1, 8, 25, 26 (Kamenická)',
      dotClass: 'venue-oko'
    },
    svetozor: {
      id: 'svetozor',
      name: 'Kino Světozor',
      district: 'Nové Město',
      address: 'Vodičkova 41',
      tram: 'Tram 3, 5, 6, 9, 14 (Václavské nám.)',
      dotClass: 'venue-svetozor'
    }
  };

  const GENRES = ['All', 'Drama', 'Documentary', 'Sci-Fi', 'Thriller', 'Experimental'];

  const FILMS = [
    {
      id: 'glass-over-vltava',
      title: 'Glass Over Vltava',
      director: 'Klára Novotná',
      country: 'Czechia',
      year: 2026,
      runtime: 108,
      genre: 'Drama',
      language: 'Czech (EN subtitles)',
      poster: './assets/posters/glass-over-vltava.svg',
      logline: 'Two estranged sisters catalogue their grandfather’s Holešovice glass studio before the building is sold.',
      synopsis: 'Over one freezing February weekend, architectural restorer Tereza and her younger sister Eliška unpack forty years of custom blown-glass facades, unbuilt civic models, and taped arguments left behind in a riverside courtyard workshop.',
      note: 'Opening night selection. Director Klára Novotná attends the Friday screening for a post-film conversation.'
    },
    {
      id: 'night-tram-91',
      title: 'Night Tram 91',
      director: 'Marek Dvořák',
      country: 'Czechia, Poland',
      year: 2027,
      runtime: 94,
      genre: 'Thriller',
      language: 'Czech, Polish (EN subtitles)',
      poster: './assets/posters/night-tram-91.svg',
      logline: 'Between 01:00 and dawn, a night-shift dispatcher traces a missing fare box across Prague’s outer tram loops.',
      synopsis: 'Shot on location aboard Prague’s nocturnal routes, Marek Dvořák’s taut procedural follows dispatcher Petr as a routine shift turns into a cat-and-mouse circuit through empty depots, foggy viaducts, and a lone passenger who knows the timetable better than he does.',
      note: 'World premiere. Shot on 35mm night stock.'
    },
    {
      id: 'quiet-frequency',
      title: 'The Quiet Frequency',
      director: 'Sára Lindholm',
      country: 'Sweden, Denmark',
      year: 2026,
      runtime: 116,
      genre: 'Sci-Fi',
      language: 'Swedish, English (EN subtitles)',
      poster: './assets/posters/quiet-frequency.svg',
      logline: 'Engineers at a Baltic listening station begin recording weather broadcasts dated thirty-six hours ahead.',
      synopsis: 'Tasked with decommissioning a coastal maritime radio array, two acoustic technicians isolate an unscheduled shortwave transmission that predicts storms—and shipwrecks—before they register on radar.',
      note: 'Czech premiere. Screened with live 5.1 spatialized mix.'
    },
    {
      id: 'salt-and-concrete',
      title: 'Salt & Concrete',
      director: 'Tomáš Král',
      country: 'Czechia, Slovakia',
      year: 2026,
      runtime: 86,
      genre: 'Documentary',
      language: 'Czech, Slovak (EN subtitles)',
      poster: './assets/posters/salt-and-concrete.svg',
      logline: 'Four seasons on 16mm with the structural engineers keeping postwar Danube bridges standing.',
      synopsis: 'Suspended inside steel box girders and beneath winter river ice, bridge inspectors listen for microscopic fractures with hammers and strain gauges, debating what a city owes to infrastructure built to outlast its politics.',
      note: '16mm print projection at Kino Aero.'
    },
    {
      id: 'kino-morava-closed',
      title: 'Kino Morava, Closed',
      director: 'Hana Březinová',
      country: 'Czechia',
      year: 2027,
      runtime: 78,
      genre: 'Documentary',
      language: 'Czech (EN subtitles)',
      poster: './assets/posters/kino-morava-closed.svg',
      logline: 'Former projectionists unlock three shuttered Moravian cinemas one last time to splice and screen their favorite reels.',
      synopsis: 'A warm, unsentimental portrait of small-town projection booths, carbon-arc lamps, and the mechanics who kept neighborhood moviegoing alive long after the multiplexes arrived.',
      note: 'Q&A with director Hana Březinová after the Saturday screening.'
    },
    {
      id: 'second-meridian',
      title: 'Second Meridian',
      director: 'Kenji Takahashi',
      country: 'Japan, Germany',
      year: 2026,
      runtime: 102,
      genre: 'Sci-Fi',
      language: 'Japanese, German (EN subtitles)',
      poster: './assets/posters/second-meridian.svg',
      logline: 'A cartographer mapping a reclaimed island notices the tidal charts shift slightly every time the ferry docks.',
      synopsis: 'Hired to reconcile decades of conflicting harbor surveys, surveyor Haruka discovers that the island’s concrete seawalls are moving—not from erosion, but on a quiet municipal schedule nobody will sign.',
      note: 'Central European premiere.'
    },
    {
      id: 'velvet-static',
      title: 'Velvet Static',
      director: 'Camille Laurent',
      country: 'France, Belgium',
      year: 2026,
      runtime: 68,
      genre: 'Experimental',
      language: 'French, No dialogue (EN subtitles)',
      poster: './assets/posters/velvet-static.svg',
      logline: 'Hand-processed Super 8 footage of empty concert halls paired with a magnetic tape-loop score.',
      synopsis: 'Filmed across fourteen European auditoriums between rehearsals, Camille Laurent’s kinetic structural study turns acoustic architecture, velvet seating rows, and projector flicker into a tactile instrument.',
      note: 'Live tape-loop accompaniment on Saturday night at Bio Oko.'
    },
    {
      id: 'three-winters-in-brno',
      title: 'Three Winters in Brno',
      director: 'Ondřej Malý',
      country: 'Czechia',
      year: 2026,
      runtime: 124,
      genre: 'Drama',
      language: 'Czech (EN subtitles)',
      poster: './assets/posters/three-winters-in-brno.svg',
      logline: 'A cellist, a typesetter, and a municipal archivist cross paths over three Decembers as their square is rebuilt.',
      synopsis: 'Structured in three winter chapters, Ondřej Malý’s ensemble drama traces quiet friendships forged in coffee bars, rehearsal basements, and public hearings while the neighborhood outside their windows changes brick by brick.',
      note: 'Audience Award winner at Trieste.'
    },
    {
      id: 'the-cold-room',
      title: 'The Cold Room',
      director: 'Elena Kovaleva',
      country: 'Estonia, Finland',
      year: 2027,
      runtime: 98,
      genre: 'Thriller',
      language: 'Estonian, Finnish (EN subtitles)',
      poster: './assets/posters/the-cold-room.svg',
      logline: 'A food-safety inspector at a Tallinn port warehouse uncovers a ledger of shipments that never cleared customs.',
      synopsis: 'What begins as a routine temperature audit inside a refrigerated container terminal escalates into a tense nocturnal standoff when inspector Kaisa refuses to backdate a clearance stamp.',
      note: 'International premiere.'
    },
    {
      id: 'paper-satellite',
      title: 'Paper Satellite',
      director: 'Mateo Roldán',
      country: 'Argentina, Spain',
      year: 2026,
      runtime: 72,
      genre: 'Experimental',
      language: 'Spanish (EN subtitles)',
      poster: './assets/posters/paper-satellite.svg',
      logline: 'Origami radio reflectors launched on weather balloons over Patagonia transmit fragmented voice memos back to Buenos Aires.',
      synopsis: 'Part amateur aerospace log, part epistolary essay film, Mateo Roldán follows a collective of students and retired radio operators sending folded foil transmitters into the southern stratosphere.',
      note: 'Followed by a short sound installation preview in the Světozor foyer.'
    },
    {
      id: 'after-the-last-ferry',
      title: 'After the Last Ferry',
      director: 'Niamh Gallagher',
      country: 'Ireland, UK',
      year: 2026,
      runtime: 112,
      genre: 'Drama',
      language: 'English, Irish (EN subtitles)',
      poster: './assets/posters/after-the-last-ferry.svg',
      logline: 'When a gale cancels the evening crossing to an Aran island, four stranded passengers share the harbourmaster’s kitchen.',
      synopsis: 'With the Atlantic cutting off the pier until first light, a land surveyor, a returning nurse, a wedding florist, and an aging ferryman trade stories, tea, and unguarded confessions around a coal stove.',
      note: 'Closing weekend centerpiece.'
    },
    {
      id: 'signal-to-noise',
      title: 'Signal to Noise',
      director: 'Lukas Weber',
      country: 'Austria, Switzerland',
      year: 2027,
      runtime: 92,
      genre: 'Documentary',
      language: 'German, English (EN subtitles)',
      poster: './assets/posters/signal-to-noise.svg',
      logline: 'Inside Europe’s last independent analog synthesizer workshops, builders debate why musicians crave imperfect hardware.',
      synopsis: 'From soldering benches in Vienna to modular basements in Zurich, engineers and performers unpack the physical pleasure of patch cables, voltage drift, and instruments that refuse to save a preset.',
      note: 'Includes post-screening modular demo at Kino Aero.'
    },
    {
      id: 'zero-hour-gardens',
      title: 'Zero-Hour Gardens',
      director: 'Amina Diallo',
      country: 'France, Senegal',
      year: 2027,
      runtime: 105,
      genre: 'Sci-Fi',
      language: 'French, Wolof (EN subtitles)',
      poster: './assets/posters/zero-hour-gardens.svg',
      logline: 'Botanists cultivating orchards inside abandoned metro tunnels negotiate with the transit authority over skylight rights.',
      synopsis: 'Set in a near-future coastal metropolis facing permanent summer heatwaves, an urban agronomy team fights to keep their subterranean citrus groves lit as city planners move to reclaim the tunnels for express freight.',
      note: 'Winner, Best Screenplay at Rotterdam.'
    },
    {
      id: 'a-room-facing-north',
      title: 'A Room Facing North',
      director: 'Piotr Zieliński',
      country: 'Poland',
      year: 2026,
      runtime: 89,
      genre: 'Thriller',
      language: 'Polish (EN subtitles)',
      poster: './assets/posters/a-room-facing-north.svg',
      logline: 'A photojournalist subletting a Warsaw attic notices the same condemned courtyard window lit at 03:14 every night.',
      synopsis: 'Developing contact sheets in his bathroom darkroom, insomniac photographer Dawid realizes the silhouettes across the courtyard are reenacting a ten-year-old neighborhood disappearance.',
      note: 'Late-night programme selection.'
    }
  ];

  /* 24 screenings across 3 nights and 3 Prague cinemas, with deliberate overlapping slots */
  const SCREENINGS = [
    // Friday 16 April 2027
    { id: 's-fri-01', filmId: 'glass-over-vltava', day: '2027-04-16', start: '18:00', venue: 'svetozor', format: 'DCP + Q&A' },
    { id: 's-fri-02', filmId: 'salt-and-concrete', day: '2027-04-16', start: '18:15', venue: 'aero', format: '16mm' },
    { id: 's-fri-03', filmId: 'paper-satellite', day: '2027-04-16', start: '18:30', venue: 'oko', format: 'DCP' },
    { id: 's-fri-04', filmId: 'quiet-frequency', day: '2027-04-16', start: '20:00', venue: 'oko', format: 'DCP 5.1' },
    { id: 's-fri-05', filmId: 'night-tram-91', day: '2027-04-16', start: '20:15', venue: 'aero', format: '35mm' },
    { id: 's-fri-06', filmId: 'the-cold-room', day: '2027-04-16', start: '20:30', venue: 'svetozor', format: 'DCP' },
    { id: 's-fri-07', filmId: 'a-room-facing-north', day: '2027-04-16', start: '22:15', venue: 'aero', format: 'DCP' },
    { id: 's-fri-08', filmId: 'velvet-static', day: '2027-04-16', start: '22:30', venue: 'svetozor', format: 'Super 8 / DCP' },

    // Saturday 17 April 2027
    { id: 's-sat-01', filmId: 'kino-morava-closed', day: '2027-04-17', start: '17:30', venue: 'oko', format: 'DCP + Q&A' },
    { id: 's-sat-02', filmId: 'three-winters-in-brno', day: '2027-04-17', start: '17:45', venue: 'svetozor', format: 'DCP' },
    { id: 's-sat-03', filmId: 'signal-to-noise', day: '2027-04-17', start: '18:00', venue: 'aero', format: 'DCP + Demo' },
    { id: 's-sat-04', filmId: 'second-meridian', day: '2027-04-17', start: '19:45', venue: 'aero', format: 'DCP' },
    { id: 's-sat-05', filmId: 'zero-hour-gardens', day: '2027-04-17', start: '20:00', venue: 'oko', format: 'DCP' },
    { id: 's-sat-06', filmId: 'after-the-last-ferry', day: '2027-04-17', start: '20:15', venue: 'svetozor', format: 'DCP' },
    { id: 's-sat-07', filmId: 'velvet-static', day: '2027-04-17', start: '22:15', venue: 'oko', format: 'Live Tape Score' },
    { id: 's-sat-08', filmId: 'night-tram-91', day: '2027-04-17', start: '22:30', venue: 'svetozor', format: '35mm' },

    // Sunday 18 April 2027
    { id: 's-sun-01', filmId: 'salt-and-concrete', day: '2027-04-18', start: '17:30', venue: 'svetozor', format: '16mm' },
    { id: 's-sun-02', filmId: 'glass-over-vltava', day: '2027-04-18', start: '17:45', venue: 'oko', format: 'DCP' },
    { id: 's-sun-03', filmId: 'the-cold-room', day: '2027-04-18', start: '18:00', venue: 'aero', format: 'DCP' },
    { id: 's-sun-04', filmId: 'after-the-last-ferry', day: '2027-04-18', start: '19:45', venue: 'oko', format: 'DCP' },
    { id: 's-sun-05', filmId: 'quiet-frequency', day: '2027-04-18', start: '20:00', venue: 'svetozor', format: 'DCP 5.1' },
    { id: 's-sun-06', filmId: 'zero-hour-gardens', day: '2027-04-18', start: '20:15', venue: 'aero', format: 'DCP' },
    { id: 's-sun-07', filmId: 'second-meridian', day: '2027-04-18', start: '22:15', venue: 'svetozor', format: 'DCP' },
    { id: 's-sun-08', filmId: 'a-room-facing-north', day: '2027-04-18', start: '22:15', venue: 'oko', format: 'DCP' }
  ];

  const filmById = Object.fromEntries(FILMS.map((f) => [f.id, f]));
  const screeningById = Object.fromEntries(SCREENINGS.map((s) => [s.id, s]));

  /* Directory-namespaced storage with safe in-memory fallback for file:// and sandboxed iframes */
  const STORAGE_KEY = 'afterlight_2027_saved::' + (window.location.pathname || 'default');
  let memoryFallback = null;

  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((id) => Boolean(screeningById[id])));
      }
    } catch (_) {
      if (memoryFallback) return new Set(memoryFallback);
    }
    return new Set();
  }

  function persistSavedIds(set) {
    const arr = Array.from(set);
    memoryFallback = arr;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (_) {
      /* In-memory fallback already updated */
    }
  }

  /* Time helpers */
  function toMinutes(hhmm) {
    const parts = hhmm.split(':').map(Number);
    return parts[0] * 60 + parts[1];
  }

  function fromMinutes(total) {
    const wrapped = total % (24 * 60);
    const h = String(Math.floor(wrapped / 60)).padStart(2, '0');
    const m = String(wrapped % 60).padStart(2, '0');
    return `${h}:${m}`;
  }

  function getScreeningRange(screening) {
    const film = filmById[screening.filmId];
    const startMin = toMinutes(screening.start);
    const endMin = startMin + film.runtime;
    return { startMin, endMin, endStr: fromMinutes(endMin) };
  }

  function getOverlapMinutes(a, b) {
    if (a.day !== b.day || a.id === b.id) return 0;
    const ra = getScreeningRange(a);
    const rb = getScreeningRange(b);
    const start = Math.max(ra.startMin, rb.startMin);
    const end = Math.min(ra.endMin, rb.endMin);
    return Math.max(0, end - start);
  }

  /* State */
  const state = {
    day: '2027-04-16',
    genre: 'All',
    venue: 'all',
    query: '',
    view: 'grid',
    saved: loadSavedIds(),
    activeFilmId: null,
    scheduleOpen: false,
    lastCleared: null
  };

  /* DOM refs */
  const el = {
    dayTabs: Array.from(document.querySelectorAll('.day-tab')),
    viewBtns: Array.from(document.querySelectorAll('.view-btn')),
    genreFilters: document.getElementById('genre-filters'),
    cinemaFilter: document.getElementById('cinema-filter'),
    searchInput: document.getElementById('search-input'),
    resultsSummary: document.getElementById('results-summary'),
    gridView: document.getElementById('grid-view'),
    timetableView: document.getElementById('timetable-view'),
    emptyState: document.getElementById('empty-state'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    openScheduleBtn: document.getElementById('open-schedule-btn'),
    scheduleCount: document.getElementById('schedule-count'),
    scheduleConflictPill: document.getElementById('schedule-conflict-pill'),
    filmBackdrop: document.getElementById('film-backdrop'),
    filmDrawer: document.getElementById('film-drawer'),
    filmDrawerTitle: document.getElementById('film-drawer-title'),
    filmDrawerBody: document.getElementById('film-drawer-body'),
    closeFilmBtn: document.getElementById('close-film-btn'),
    scheduleBackdrop: document.getElementById('schedule-backdrop'),
    scheduleDrawer: document.getElementById('schedule-drawer'),
    scheduleDrawerSummary: document.getElementById('schedule-drawer-summary'),
    scheduleDrawerBody: document.getElementById('schedule-drawer-body'),
    closeScheduleBtn: document.getElementById('close-schedule-btn'),
    copyPlanBtn: document.getElementById('copy-plan-btn'),
    clearScheduleBtn: document.getElementById('clear-schedule-btn'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message'),
    toastAction: document.getElementById('toast-action')
  };

  /* Conflict & transit analysis */
  function getConflictsForScreening(screening, savedSet) {
    const conflicts = [];
    savedSet.forEach((savedId) => {
      if (savedId === screening.id) return;
      const other = screeningById[savedId];
      if (!other) return;
      const overlap = getOverlapMinutes(screening, other);
      if (overlap > 0) {
        conflicts.push({ other, overlap });
      }
    });
    return conflicts;
  }

  function countTotalSavedConflicts() {
    const savedList = Array.from(state.saved).map((id) => screeningById[id]).filter(Boolean);
    let pairs = 0;
    for (let i = 0; i < savedList.length; i += 1) {
      for (let j = i + 1; j < savedList.length; j += 1) {
        if (getOverlapMinutes(savedList[i], savedList[j]) > 0) {
          pairs += 1;
        }
      }
    }
    return pairs;
  }

  function findConflictFreeAlternative(screening) {
    const alternatives = SCREENINGS.filter((s) => s.filmId === screening.filmId && s.id !== screening.id);
    return alternatives.find((alt) => getConflictsForScreening(alt, state.saved).length === 0) || null;
  }

  /* Filtering */
  function getFilteredScreenings() {
    const q = state.query.trim().toLowerCase();
    return SCREENINGS.filter((s) => {
      if (state.day !== 'all' && s.day !== state.day) return false;
      if (state.venue !== 'all' && s.venue !== state.venue) return false;
      const film = filmById[s.filmId];
      if (state.genre !== 'All' && film.genre !== state.genre) return false;
      if (q) {
        const hay = `${film.title} ${film.director} ${film.country} ${film.genre}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (a.day !== b.day) return a.day.localeCompare(b.day);
      return toMinutes(a.start) - toMinutes(b.start);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Toast */
  let toastTimer = null;
  function showToast(message, actionLabel, actionFn) {
    clearTimeout(toastTimer);
    el.toastMessage.textContent = message;
    if (actionLabel && actionFn) {
      el.toastAction.textContent = actionLabel;
      el.toastAction.hidden = false;
      el.toastAction.onclick = () => {
        actionFn();
        el.toast.hidden = true;
      };
    } else {
      el.toastAction.hidden = true;
      el.toastAction.onclick = null;
    }
    el.toast.hidden = false;
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 4200);
  }

  /* Toggle Save */
  function toggleScreening(screeningId) {
    const screening = screeningById[screeningId];
    if (!screening) return;
    const film = filmById[screening.filmId];
    if (state.saved.has(screeningId)) {
      state.saved.delete(screeningId);
      persistSavedIds(state.saved);
      showToast(`Removed ${film.title} (${screening.start})`);
    } else {
      state.saved.add(screeningId);
      persistSavedIds(state.saved);
      const conflicts = getConflictsForScreening(screening, state.saved);
      if (conflicts.length > 0) {
        const otherFilm = filmById[conflicts[0].other.filmId];
        showToast(`Saved ${film.title} — overlaps ${otherFilm.title}`, 'Review schedule', openScheduleDrawer);
      } else {
        showToast(`Saved ${film.title} (${screening.start})`);
      }
    }
    renderAll();
  }

  function swapScreening(oldId, newId) {
    state.saved.delete(oldId);
    state.saved.add(newId);
    persistSavedIds(state.saved);
    const next = screeningById[newId];
    const film = filmById[next.filmId];
    const dayObj = DAYS.find((d) => d.id === next.day);
    showToast(`Switched ${film.title} to ${dayObj.short} ${next.start}`);
    renderAll();
  }

  /* Renderers */
  function renderGenreChips() {
    el.genreFilters.innerHTML = GENRES.map((genre) => {
      const pressed = state.genre === genre ? 'true' : 'false';
      return `<button type="button" class="genre-chip" data-genre="${escapeHtml(genre)}" aria-pressed="${pressed}">${escapeHtml(genre)}</button>`;
    }).join('');
  }

  function renderScheduleTrigger() {
    const count = state.saved.size;
    const conflicts = countTotalSavedConflicts();
    el.scheduleCount.textContent = String(count);
    el.scheduleCount.classList.toggle('is-empty', count === 0);
    el.openScheduleBtn.classList.toggle('has-saved', count > 0);
    el.scheduleConflictPill.hidden = conflicts === 0;
    if (conflicts > 0) {
      el.scheduleConflictPill.textContent = conflicts === 1 ? '1 overlap' : `${conflicts} overlaps`;
    }
  }

  function renderGridView(screenings) {
    const grouped = new Map();
    screenings.forEach((s) => {
      if (!grouped.has(s.filmId)) grouped.set(s.filmId, []);
      grouped.get(s.filmId).push(s);
    });

    const cardsHtml = Array.from(grouped.entries()).map(([filmId, filmScreenings]) => {
      const film = filmById[filmId];
      const anySaved = filmScreenings.some((s) => state.saved.has(s.id));

      const slotsHtml = filmScreenings.map((s) => {
        const venue = VENUES[s.venue];
        const range = getScreeningRange(s);
        const dayObj = DAYS.find((d) => d.id === s.day);
        const isSaved = state.saved.has(s.id);
        const conflicts = getConflictsForScreening(s, state.saved);
        const hasConflict = conflicts.length > 0;

        const rowClass = [
          'screening-row',
          isSaved ? 'is-saved' : '',
          hasConflict ? 'has-conflict' : ''
        ].filter(Boolean).join(' ');

        const btnClass = [
          'save-slot-btn',
          isSaved ? 'is-saved' : '',
          isSaved && hasConflict ? 'has-conflict' : ''
        ].filter(Boolean).join(' ');

        const timePrefix = state.day === 'all' ? `${dayObj.short}, ` : '';
        const conflictNote = hasConflict
          ? `<div class="screening-conflict-note">Overlaps ${escapeHtml(filmById[conflicts[0].other.filmId].title)} (${conflicts[0].overlap} min)</div>`
          : '';

        const btnLabel = isSaved ? (hasConflict ? 'Overlap' : 'Saved') : 'Save';

        return `
          <div class="${rowClass}">
            <div class="screening-info">
              <div class="screening-time-line">${escapeHtml(timePrefix)}${s.start}–${range.endStr}</div>
              <div class="screening-venue-line">
                <span class="venue-dot ${venue.dotClass}"></span>
                <span>${escapeHtml(venue.name)}, ${escapeHtml(venue.district)}</span>
              </div>
              ${conflictNote}
            </div>
            <button type="button" class="${btnClass}" data-toggle-screening="${s.id}" aria-pressed="${isSaved ? 'true' : 'false'}" aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(film.title)} at ${s.start} at ${escapeHtml(venue.name)}">
              ${btnLabel}
            </button>
          </div>
        `;
      }).join('');

      return `
        <article class="film-cell">
          <button type="button" class="poster-btn" data-open-film="${film.id}" aria-label="Open details for ${escapeHtml(film.title)}">
            <img class="poster-img" src="${film.poster}" alt="Poster for ${escapeHtml(film.title)}" loading="lazy">
            <span class="poster-genre-badge">${escapeHtml(film.genre)}</span>
            ${anySaved ? '<span class="poster-saved-badge">In schedule</span>' : ''}
          </button>
          <div class="film-body">
            <button type="button" class="film-heading-btn" data-open-film="${film.id}">
              <h2 class="film-title">${escapeHtml(film.title)}</h2>
              <p class="film-byline">${escapeHtml(film.director)}, ${film.runtime} min</p>
            </button>
            <p class="film-logline">${escapeHtml(film.logline)}</p>
            <div class="screening-list">${slotsHtml}</div>
          </div>
        </article>
      `;
    }).join('');

    el.gridView.innerHTML = cardsHtml;
  }

  function renderTimetableView(screenings) {
    const startOrigin = 17 * 60; // 17:00
    const endOrigin = 24 * 60 + 30; // 00:30
    const span = endOrigin - startOrigin;
    const hours = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'];

    const daysToShow = state.day === 'all' ? DAYS : DAYS.filter((d) => d.id === state.day);
    const venueList = state.venue === 'all' ? Object.values(VENUES) : [VENUES[state.venue]];

    const html = daysToShow.map((dayObj) => {
      const dayScreenings = screenings.filter((s) => s.day === dayObj.id);
      if (dayScreenings.length === 0) return '';

      const lanesHtml = venueList.map((venue) => {
        const laneScreenings = dayScreenings.filter((s) => s.venue === venue.id);
        const blocksHtml = laneScreenings.map((s) => {
          const film = filmById[s.filmId];
          const range = getScreeningRange(s);
          const leftPct = ((range.startMin - startOrigin) / span) * 100;
          const widthPct = ((range.endMin - range.startMin) / span) * 100;
          const isSaved = state.saved.has(s.id);
          const conflicts = getConflictsForScreening(s, state.saved);
          const hasConflict = conflicts.length > 0;

          const cls = [
            'tt-block',
            isSaved ? 'is-saved' : '',
            hasConflict ? 'has-conflict' : ''
          ].filter(Boolean).join(' ');

          const statusText = isSaved
            ? (hasConflict ? 'Overlap' : 'Saved')
            : (hasConflict ? 'Clashes' : `${film.runtime}m`);

          return `
            <button type="button" class="${cls}" style="left:${leftPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%;" data-open-film="${film.id}" title="${escapeHtml(film.title)} (${s.start}–${range.endStr})">
              <div class="tt-block-top">
                <span class="tt-block-time">${s.start}–${range.endStr}</span>
              </div>
              <div class="tt-block-title">${escapeHtml(film.title)}</div>
              <div class="tt-block-foot">
                <span>${escapeHtml(film.genre)}</span>
                <span class="tt-block-status">${statusText}</span>
              </div>
            </button>
          `;
        }).join('');

        return `
          <div class="timetable-lane">
            <div class="timetable-venue-cell">
              <span class="timetable-venue-name"><span class="venue-dot ${venue.dotClass}"></span>${escapeHtml(venue.name)}</span>
              <span class="timetable-venue-district">${escapeHtml(venue.district)}</span>
            </div>
            <div class="timetable-track">${blocksHtml}</div>
          </div>
        `;
      }).join('');

      return `
        <section class="timetable-day-block">
          <div class="timetable-day-header">
            <h2 class="timetable-day-title">${escapeHtml(dayObj.label)}</h2>
            <span class="timetable-day-count">${dayScreenings.length} screenings</span>
          </div>
          <div class="timetable-scroll">
            <div class="timetable-grid">
              <div class="timetable-axis">
                <div class="timetable-axis-label">Cinema</div>
                ${hours.map((h) => `<div class="timetable-hour">${h}</div>`).join('')}
              </div>
              ${lanesHtml}
            </div>
          </div>
        </section>
      `;
    }).join('');

    el.timetableView.innerHTML = html;
  }

  function renderFilmDrawer() {
    if (!state.activeFilmId) return;
    const film = filmById[state.activeFilmId];
    if (!film) return;

    el.filmDrawerTitle.textContent = film.title;

    const filmScreenings = SCREENINGS
      .filter((s) => s.filmId === film.id)
      .sort((a, b) => a.day.localeCompare(b.day) || toMinutes(a.start) - toMinutes(b.start));

    const screeningsHtml = filmScreenings.map((s) => {
      const dayObj = DAYS.find((d) => d.id === s.day);
      const venue = VENUES[s.venue];
      const range = getScreeningRange(s);
      const isSaved = state.saved.has(s.id);
      const conflicts = getConflictsForScreening(s, state.saved);
      const hasConflict = conflicts.length > 0;

      // Check tight transfer (< 20 min) with saved screenings on same day at a different venue
      let tightTransitMsg = '';
      if (!hasConflict) {
        state.saved.forEach((savedId) => {
          if (savedId === s.id) return;
          const other = screeningById[savedId];
          if (!other || other.day !== s.day || other.venue === s.venue) return;
          const otherRange = getScreeningRange(other);
          const gapAfter = range.startMin - otherRange.endMin;
          const gapBefore = otherRange.startMin - range.endMin;
          if (gapAfter >= 0 && gapAfter < 20) {
            tightTransitMsg = `${gapAfter} min after ${filmById[other.filmId].title} (${VENUES[other.venue].name}) — tight tram transfer`;
          } else if (gapBefore >= 0 && gapBefore < 20) {
            tightTransitMsg = `${gapBefore} min before ${filmById[other.filmId].title} (${VENUES[other.venue].name}) — tight tram transfer`;
          }
        });
      }

      const cardCls = [
        'detail-screening-card',
        isSaved ? 'is-saved' : '',
        hasConflict ? 'has-conflict' : ''
      ].filter(Boolean).join(' ');

      const btnCls = [
        'save-slot-btn',
        isSaved ? 'is-saved' : '',
        isSaved && hasConflict ? 'has-conflict' : ''
      ].filter(Boolean).join(' ');

      return `
        <div class="${cardCls}">
          <div class="detail-screening-meta">
            <div class="detail-screening-day">${escapeHtml(dayObj.label)}, ${s.start}–${range.endStr}</div>
            <div class="detail-screening-venue">
              <span class="venue-dot ${venue.dotClass}"></span>
              <span>${escapeHtml(venue.name)}, ${escapeHtml(venue.district)} — ${escapeHtml(s.format)}</span>
            </div>
            ${hasConflict ? `<div class="detail-screening-warning">Overlaps ${escapeHtml(filmById[conflicts[0].other.filmId].title)} by ${conflicts[0].overlap} min</div>` : ''}
            ${tightTransitMsg ? `<div class="detail-screening-transit">${escapeHtml(tightTransitMsg)}</div>` : ''}
          </div>
          <button type="button" class="${btnCls}" data-toggle-screening="${s.id}" aria-pressed="${isSaved ? 'true' : 'false'}">
            ${isSaved ? 'Remove' : 'Save'}
          </button>
        </div>
      `;
    }).join('');

    el.filmDrawerBody.innerHTML = `
      <div class="detail-hero">
        <img class="detail-poster" src="${film.poster}" alt="Poster for ${escapeHtml(film.title)}">
        <div class="detail-facts">
          <span class="detail-genre">${escapeHtml(film.genre)}</span>
          <p class="detail-director">${escapeHtml(film.director)}</p>
          <dl class="detail-specs">
            <dt>Country</dt><dd>${escapeHtml(film.country)}</dd>
            <dt>Year</dt><dd>${film.year}</dd>
            <dt>Runtime</dt><dd>${film.runtime} min</dd>
            <dt>Language</dt><dd>${escapeHtml(film.language)}</dd>
          </dl>
        </div>
      </div>
      <p class="detail-synopsis">${escapeHtml(film.synopsis)}</p>
      <p class="detail-note">${escapeHtml(film.note)}</p>
      <h3 class="detail-section-heading">Screenings</h3>
      <div class="detail-screenings">${screeningsHtml}</div>
    `;
  }

  function renderScheduleDrawer() {
    const savedList = Array.from(state.saved)
      .map((id) => screeningById[id])
      .filter(Boolean)
      .sort((a, b) => a.day.localeCompare(b.day) || toMinutes(a.start) - toMinutes(b.start));

    const totalConflicts = countTotalSavedConflicts();
    el.copyPlanBtn.disabled = savedList.length === 0;
    el.clearScheduleBtn.disabled = savedList.length === 0;

    if (savedList.length === 0) {
      el.scheduleDrawerSummary.textContent = 'No screenings saved yet';
      el.scheduleDrawerBody.innerHTML = `
        <div class="schedule-empty">
          <h3 class="schedule-empty-title">Your festival night is open.</h3>
          <p class="schedule-empty-text">Save screenings from Friday, Saturday, or Sunday to compare start times, spot cinema overlaps, and copy your plan for friends.</p>
          <button type="button" class="btn-saffron" id="browse-friday-btn">Browse Friday 16 April</button>
        </div>
      `;
      const browseBtn = document.getElementById('browse-friday-btn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          state.day = '2027-04-16';
          closeAllDrawers();
          renderAll();
        });
      }
      return;
    }

    el.scheduleDrawerSummary.textContent = totalConflicts > 0
      ? `${savedList.length} saved — ${totalConflicts} ${totalConflicts === 1 ? 'overlap' : 'overlaps'} to resolve`
      : `${savedList.length} ${savedList.length === 1 ? 'screening' : 'screenings'} saved — no overlaps`;

    const groupsHtml = DAYS.map((dayObj) => {
      const items = savedList.filter((s) => s.day === dayObj.id);
      if (items.length === 0) return '';

      let dayConflictCount = 0;
      for (let i = 0; i < items.length; i += 1) {
        for (let j = i + 1; j < items.length; j += 1) {
          if (getOverlapMinutes(items[i], items[j]) > 0) dayConflictCount += 1;
        }
      }

      const itemsHtml = items.map((s, idx) => {
        const film = filmById[s.filmId];
        const venue = VENUES[s.venue];
        const range = getScreeningRange(s);
        const conflicts = getConflictsForScreening(s, state.saved);
        const hasConflict = conflicts.length > 0;
        const alt = hasConflict ? findConflictFreeAlternative(s) : null;

        let transitBanner = '';
        if (idx > 0) {
          const prev = items[idx - 1];
          const prevRange = getScreeningRange(prev);
          const gap = range.startMin - prevRange.endMin;
          if (gap >= 0 && gap < 20 && prev.venue !== s.venue) {
            transitBanner = `
              <div class="transit-gap-note">
                ${gap} min between ${escapeHtml(VENUES[prev.venue].name)} and ${escapeHtml(venue.name)} — tight tram transfer
              </div>
            `;
          }
        }

        const altButton = alt
          ? `<button type="button" class="swap-btn" data-swap-old="${s.id}" data-swap-new="${alt.id}">Switch to ${escapeHtml(DAYS.find((d) => d.id === alt.day).short)} ${alt.start} (${escapeHtml(VENUES[alt.venue].name)})</button>`
          : '';

        const conflictHtml = hasConflict
          ? `
            <div class="schedule-conflict-alert">
              <span>Overlaps ${escapeHtml(filmById[conflicts[0].other.filmId].title)} by ${conflicts[0].overlap} min</span>
              ${altButton}
            </div>
          `
          : '';

        return `
          ${transitBanner}
          <div class="schedule-item ${hasConflict ? 'has-conflict' : ''}">
            <div class="schedule-item-top">
              <div>
                <div class="schedule-item-time">${s.start}–${range.endStr}</div>
                <button type="button" class="schedule-item-title-btn" data-open-film="${film.id}">${escapeHtml(film.title)}</button>
                <div class="schedule-item-venue">
                  <span class="venue-dot ${venue.dotClass}"></span>
                  <span>${escapeHtml(venue.name)}, ${escapeHtml(venue.district)}</span>
                </div>
              </div>
              <button type="button" class="remove-btn" data-toggle-screening="${s.id}">Remove</button>
            </div>
            ${conflictHtml}
          </div>
        `;
      }).join('');

      return `
        <section class="schedule-day-group">
          <div class="schedule-day-head">
            <h3 class="schedule-day-name">${escapeHtml(dayObj.label)}</h3>
            <span class="schedule-day-status ${dayConflictCount > 0 ? 'is-conflict' : ''}">
              ${dayConflictCount > 0 ? `${dayConflictCount} ${dayConflictCount === 1 ? 'overlap' : 'overlaps'}` : 'Clear'}
            </span>
          </div>
          <div class="schedule-items">${itemsHtml}</div>
        </section>
      `;
    }).join('');

    el.scheduleDrawerBody.innerHTML = groupsHtml;
  }

  function renderAll() {
    el.dayTabs.forEach((tab) => {
      tab.setAttribute('aria-selected', tab.dataset.day === state.day ? 'true' : 'false');
    });
    el.viewBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.view === state.view ? 'true' : 'false');
    });

    renderGenreChips();
    renderScheduleTrigger();

    const filtered = getFilteredScreenings();
    const uniqueFilms = new Set(filtered.map((s) => s.filmId)).size;
    const dayLabel = state.day === 'all' ? 'all three nights' : DAYS.find((d) => d.id === state.day).label;
    el.resultsSummary.textContent = `Showing ${uniqueFilms} ${uniqueFilms === 1 ? 'film' : 'films'} (${filtered.length} ${filtered.length === 1 ? 'screening' : 'screenings'}) for ${dayLabel}`;

    const isEmpty = filtered.length === 0;
    el.emptyState.hidden = !isEmpty;

    if (isEmpty) {
      el.gridView.hidden = true;
      el.timetableView.hidden = true;
    } else if (state.view === 'grid') {
      el.gridView.hidden = false;
      el.timetableView.hidden = true;
      renderGridView(filtered);
    } else {
      el.gridView.hidden = true;
      el.timetableView.hidden = false;
      renderTimetableView(filtered);
    }

    if (state.activeFilmId) renderFilmDrawer();
    if (state.scheduleOpen) renderScheduleDrawer();
  }

  /* Drawer Controls */
  function openFilmDrawer(filmId) {
    closeScheduleDrawer();
    state.activeFilmId = filmId;
    renderFilmDrawer();
    el.filmBackdrop.hidden = false;
    el.filmDrawer.hidden = false;
    requestAnimationFrame(() => {
      el.filmBackdrop.classList.add('is-open');
      el.filmDrawer.classList.add('is-open');
      el.closeFilmBtn.focus();
    });
  }

  function closeFilmDrawer() {
    state.activeFilmId = null;
    el.filmBackdrop.classList.remove('is-open');
    el.filmDrawer.classList.remove('is-open');
    setTimeout(() => {
      if (!state.activeFilmId) {
        el.filmBackdrop.hidden = true;
        el.filmDrawer.hidden = true;
      }
    }, 220);
  }

  function openScheduleDrawer() {
    closeFilmDrawer();
    state.scheduleOpen = true;
    renderScheduleDrawer();
    el.scheduleBackdrop.hidden = false;
    el.scheduleDrawer.hidden = false;
    requestAnimationFrame(() => {
      el.scheduleBackdrop.classList.add('is-open');
      el.scheduleDrawer.classList.add('is-open');
      el.closeScheduleBtn.focus();
    });
  }

  function closeScheduleDrawer() {
    state.scheduleOpen = false;
    el.scheduleBackdrop.classList.remove('is-open');
    el.scheduleDrawer.classList.remove('is-open');
    setTimeout(() => {
      if (!state.scheduleOpen) {
        el.scheduleBackdrop.hidden = true;
        el.scheduleDrawer.hidden = true;
      }
    }, 220);
  }

  function closeAllDrawers() {
    closeFilmDrawer();
    closeScheduleDrawer();
  }

  function buildShareText() {
    const savedList = Array.from(state.saved)
      .map((id) => screeningById[id])
      .filter(Boolean)
      .sort((a, b) => a.day.localeCompare(b.day) || toMinutes(a.start) - toMinutes(b.start));

    const lines = ['Afterlight Prague (16–18 April 2027) — My Plan'];
    DAYS.forEach((dayObj) => {
      const items = savedList.filter((s) => s.day === dayObj.id);
      if (items.length === 0) return;
      lines.push('');
      lines.push(dayObj.label);
      items.forEach((s) => {
        const film = filmById[s.filmId];
        const venue = VENUES[s.venue];
        const range = getScreeningRange(s);
        lines.push(`- ${s.start}–${range.endStr}  ${film.title} (${venue.name}, ${venue.district})`);
      });
    });
    return lines.join('\n');
  }

  function copyPlanToClipboard() {
    const text = buildShareText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('Plan copied to clipboard'),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Plan copied to clipboard');
    } catch (_) {
      showToast('Could not access clipboard in this browser');
    }
    document.body.removeChild(ta);
  }

  /* Event Wiring */
  el.dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.day = tab.dataset.day;
      renderAll();
    });
  });

  el.viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      renderAll();
    });
  });

  el.genreFilters.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-genre]');
    if (!chip) return;
    state.genre = chip.dataset.genre;
    renderAll();
  });

  el.cinemaFilter.addEventListener('change', () => {
    state.venue = el.cinemaFilter.value;
    renderAll();
  });

  el.searchInput.addEventListener('input', () => {
    state.query = el.searchInput.value;
    renderAll();
  });

  el.resetFiltersBtn.addEventListener('click', () => {
    state.genre = 'All';
    state.venue = 'all';
    state.query = '';
    el.cinemaFilter.value = 'all';
    el.searchInput.value = '';
    renderAll();
  });

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-screening]');
    if (toggleBtn) {
      e.stopPropagation();
      toggleScreening(toggleBtn.dataset.toggleScreening);
      return;
    }

    const swapBtn = e.target.closest('[data-swap-old]');
    if (swapBtn) {
      swapScreening(swapBtn.dataset.swapOld, swapBtn.dataset.swapNew);
      return;
    }

    const filmBtn = e.target.closest('[data-open-film]');
    if (filmBtn) {
      openFilmDrawer(filmBtn.dataset.openFilm);
    }
  });

  el.openScheduleBtn.addEventListener('click', openScheduleDrawer);
  el.closeFilmBtn.addEventListener('click', closeFilmDrawer);
  el.filmBackdrop.addEventListener('click', closeFilmDrawer);
  el.closeScheduleBtn.addEventListener('click', closeScheduleDrawer);
  el.scheduleBackdrop.addEventListener('click', closeScheduleDrawer);

  el.copyPlanBtn.addEventListener('click', copyPlanToClipboard);

  el.clearScheduleBtn.addEventListener('click', () => {
    if (state.saved.size === 0) return;
    const backup = Array.from(state.saved);
    state.saved.clear();
    persistSavedIds(state.saved);
    renderAll();
    showToast('Cleared personal schedule', 'Undo', () => {
      backup.forEach((id) => state.saved.add(id));
      persistSavedIds(state.saved);
      renderAll();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDrawers();
    }
  });

  /* Initial render */
  renderAll();
})();
