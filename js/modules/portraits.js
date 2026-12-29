(function () {
  'use strict';
  window.JJK = window.JJK || {};

  const CACHE_KEY = 'jjk_v3_art_cache_v1';
  const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

  function renderInkPlate(c) {
    const idx = `PLT-${String(c.id).padStart(2, '0')}`;
    const ac = c.accent || '#CC2929';
    let hairSvg = '';

    if (c.hair === 'white_spiky') {
      hairSvg = `<path d="M58 148 L48 112 L72 118 L66 78 L98 98 L118 58 L134 94 L164 74 L158 116 L186 108 L176 150 L166 132 L74 132 Z" fill="#F2EDE4"/>`;
    } else if (c.hair === 'sukuna') {
      hairSvg = `<path d="M62 150 L54 104 L82 108 L92 72 L120 92 L148 70 L158 106 L184 102 L176 150 L162 126 L78 126 Z" fill="${ac}" opacity="0.9"/>`;
    } else if (c.hair === 'spiky') {
      hairSvg = `<path d="M58 156 L46 118 L70 116 L64 80 L94 100 L120 62 L144 98 L174 78 L168 118 L192 124 L178 158 Z" fill="#171113" stroke="#F2EDE4" stroke-opacity="0.24" stroke-width="1"/>`;
    } else if (c.hair === 'pomp') {
      hairSvg = `<path d="M68 150 L62 106 C64 62 134 48 174 68 C196 78 188 118 168 126 L166 152 L154 128 L86 128 Z" fill="#181214" stroke="${ac}" stroke-opacity="0.45" stroke-width="1.2"/><path d="M84 82 C118 68 150 72 168 88" fill="none" stroke="#F2EDE4" stroke-opacity="0.25" stroke-width="1.4"/>`;
    } else if (c.hair === 'kogane') {
      hairSvg = `<ellipse cx="120" cy="148" rx="44" ry="52" fill="#B38E4D" fill-opacity="0.32" stroke="#B38E4D" stroke-width="1.8"/><path d="M76 130 L40 94 M164 130 L200 94 M84 176 L50 206 M156 176 L190 206" stroke="#B38E4D" stroke-width="2"/><circle cx="104" cy="140" r="9" fill="#050405" stroke="#F2EDE4" stroke-width="1.2"/><circle cx="136" cy="140" r="9" fill="#050405" stroke="#F2EDE4" stroke-width="1.2"/><path d="M98 168 Q120 182 142 168" fill="none" stroke="#F2EDE4" stroke-width="1.5"/>`;
    } else if (c.hair === 'geto_stitch' || c.hair === 'geto_clean') {
      hairSvg = `<path d="M120 68 C78 68 62 106 66 164 L82 156 C82 122 96 102 120 100 C144 102 158 122 158 156 L174 164 C178 106 162 68 120 68 Z" fill="#181214" stroke="#F2EDE4" stroke-opacity="0.24"/><circle cx="120" cy="60" r="16" fill="#181214" stroke="#F2EDE4" stroke-opacity="0.24"/><path d="M88 94 C72 128 70 158 84 176" stroke="#181214" stroke-width="12" fill="none"/>`;
    } else if (c.hair === 'volcano') {
      hairSvg = `<path d="M76 152 L82 88 L158 88 L164 152 Z" fill="#281d1c" stroke="#F2EDE4" stroke-opacity="0.25"/><ellipse cx="120" cy="88" rx="38" ry="11" fill="#050405" stroke="${ac}" stroke-width="1.8"/><path d="M108 74 C104 54 134 52 130 74" fill="none" stroke="#B4ABA2" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    } else if (c.hair === 'antlers') {
      hairSvg = `<path d="M84 128 L52 68 M66 94 L44 86 M156 128 L188 68 M174 94 L196 86" stroke="#F2EDE4" stroke-width="5" stroke-linecap="square" opacity="0.88"/><ellipse cx="120" cy="144" rx="44" ry="52" fill="#F2EDE4" opacity="0.16"/>`;
    } else if (c.hair === 'cephalopod') {
      hairSvg = `<path d="M68 148 C68 92 172 92 172 148 C172 192 150 206 120 206 C90 206 68 192 68 148 Z" fill="${ac}" opacity="0.72"/>`;
    } else if (c.hair === 'twin_buns') {
      hairSvg = `<circle cx="72" cy="108" r="18" fill="#171113" stroke="#F2EDE4" stroke-opacity="0.26"/><circle cx="168" cy="108" r="18" fill="#171113" stroke="#F2EDE4" stroke-opacity="0.26"/><path d="M76 132 C76 92 164 92 164 132 L160 156 L80 156 Z" fill="#171113"/>`;
    } else if (c.hair === 'panda') {
      hairSvg = `<circle cx="80" cy="98" r="18" fill="#171113" stroke="#F2EDE4" stroke-opacity="0.35"/><circle cx="160" cy="98" r="18" fill="#171113" stroke="#F2EDE4" stroke-opacity="0.35"/><ellipse cx="120" cy="150" rx="54" ry="48" fill="#F2EDE4"/><ellipse cx="100" cy="148" rx="13" ry="11" fill="#171113"/><ellipse cx="140" cy="148" rx="13" ry="11" fill="#171113"/><ellipse cx="120" cy="168" rx="10" ry="7" fill="#171113"/>`;
    } else if (c.hair === 'twins') {
      hairSvg = `<ellipse cx="86" cy="154" rx="26" ry="34" fill="#F2EDE4" opacity="0.14"/><ellipse cx="154" cy="154" rx="26" ry="34" fill="#F2EDE4" opacity="0.14"/><circle cx="86" cy="148" r="16" fill="none" stroke="${ac}" stroke-width="1.5"/><circle cx="154" cy="148" r="16" fill="none" stroke="#F2EDE4" stroke-width="1.2" opacity="0.6"/>`;
    } else if (c.hair === 'bob' || c.hair === 'bang_cover') {
      hairSvg = `<path d="M68 158 C68 92 172 92 172 158 L168 192 L152 176 L88 176 L72 192 Z" fill="#1e1517" stroke="#F2EDE4" stroke-opacity="0.22"/>`;
    } else if (c.hair === 'ponytail') {
      hairSvg = `<path d="M74 148 C74 96 166 96 166 148 Z" fill="#1a1214"/><path d="M158 108 C184 96 198 134 184 186" stroke="#1a1214" stroke-width="16" fill="none"/>`;
    } else if (c.hair === 'twintails') {
      hairSvg = `<path d="M72 146 C72 96 168 96 168 146 Z" fill="#1b1214"/><path d="M74 128 C44 128 36 186 52 222" stroke="#1b1214" stroke-width="14" fill="none"/><path d="M166 128 C196 128 204 186 188 222" stroke="#1b1214" stroke-width="14" fill="none"/>`;
    } else if (c.hair === 'long_swept' || c.hair === 'long_bang') {
      hairSvg = `<path d="M66 138 C66 84 174 84 174 138 L184 236 L146 218 L94 218 L56 236 Z" fill="#1a1214" stroke="#F2EDE4" stroke-opacity="0.22"/>`;
    } else if (c.hair === 'sidepart') {
      hairSvg = `<path d="M74 142 C72 92 168 88 166 142 L152 114 L86 118 Z" fill="#B38E4D" opacity="0.82"/>`;
    } else if (c.hair === 'bowl_stripe') {
      hairSvg = `<path d="M72 146 C72 96 168 96 168 146 Z" fill="#F2EDE4"/><rect x="112" y="102" width="16" height="44" fill="${ac}" opacity="0.88"/>`;
    } else if (c.hair === 'topknot') {
      hairSvg = `<circle cx="120" cy="72" r="14" fill="#171113" stroke="#F2EDE4" stroke-opacity="0.22"/><path d="M76 144 C76 96 164 96 164 144 Z" fill="#171113"/>`;
    } else if (c.hair === 'messy') {
      hairSvg = `<path d="M68 156 L58 122 L76 108 L92 86 L124 80 L156 92 L176 118 L172 158 L156 128 L86 128 Z" fill="#191214" stroke="#F2EDE4" stroke-opacity="0.22"/>`;
    } else {
      hairSvg = `<path d="M74 146 C72 96 168 96 166 146 L152 126 L88 126 Z" fill="#1e1617" stroke="#F2EDE4" stroke-opacity="0.22"/>`;
    }

    let faceOverlay = '';
    if (c.eyewear === 'blindfold') faceOverlay += `<rect x="74" y="132" width="92" height="22" fill="#050405" stroke="#4B768B" stroke-opacity="0.6"/><line x1="94" y1="143" x2="108" y2="143" stroke="#6BA3BF" stroke-width="2"/><line x1="132" y1="143" x2="146" y2="143" stroke="#6BA3BF" stroke-width="2"/>`;
    if (c.eyewear === 'round_tint') faceOverlay += `<circle cx="102" cy="146" r="11" fill="#4B768B" fill-opacity="0.34" stroke="#F2EDE4" stroke-width="1.4"/><circle cx="138" cy="146" r="11" fill="#4B768B" fill-opacity="0.34" stroke="#F2EDE4" stroke-width="1.4"/><line x1="113" y1="146" x2="127" y2="146" stroke="#F2EDE4" stroke-width="1.2"/>`;
    if (c.eyewear === 'rect') faceOverlay += `<rect x="88" y="138" width="24" height="14" fill="none" stroke="#F2EDE4" stroke-width="1.3"/><rect x="128" y="138" width="24" height="14" fill="none" stroke="#F2EDE4" stroke-width="1.3"/><line x1="112" y1="145" x2="128" y2="145" stroke="#F2EDE4" stroke-width="1.2"/>`;
    if (c.eyewear === 'dark') faceOverlay += `<rect x="86" y="136" width="68" height="17" fill="#050405" stroke="#B38E4D" stroke-width="1"/>`;
    if (c.motif === 'suture') faceOverlay += `<line x1="80" y1="118" x2="160" y2="118" stroke="#F2EDE4" stroke-width="1.6"/><path d="M90 113 V123 M102 113 V123 M114 113 V123 M126 113 V123 M138 113 V123 M150 113 V123" stroke="${ac}" stroke-width="1.6"/>`;
    if (c.motif === 'sukuna_marks') faceOverlay += `<path d="M94 154 L106 158 M146 154 L134 158 M112 122 L128 122 M104 168 L136 168" stroke="#050405" stroke-width="2.5"/><path d="M94 154 L106 158 M146 154 L134 158" stroke="${ac}" stroke-width="1.2"/>`;
    if (c.motif === 'choso_mark') faceOverlay += `<rect x="84" y="152" width="72" height="5" fill="${ac}"/>`;
    if (c.motif === 'stitches') faceOverlay += `<path d="M84 134 L126 184 M156 128 L128 192" stroke="#050405" stroke-width="2.5"/><path d="M84 134 L126 184 M156 128 L128 192" stroke="${ac}" stroke-width="1" stroke-dasharray="2 5"/>`;
    if (c.motif === 'fangs') faceOverlay += `<circle cx="96" cy="166" r="2.2" fill="#F2EDE4"/><circle cx="144" cy="166" r="2.2" fill="#F2EDE4"/>`;
    if (c.motif === 'scar_eye') faceOverlay += `<line x1="94" y1="126" x2="108" y2="174" stroke="${ac}" stroke-width="2"/>`;
    if (c.motif === 'ratio') faceOverlay += `<line x1="50" y1="210" x2="190" y2="210" stroke="#B38E4D" stroke-width="1" stroke-dasharray="3 4"/><circle cx="148" cy="210" r="3" fill="#FF3B30"/>`;
    if (c.motif === 'orbits') faceOverlay += `<circle cx="120" cy="150" r="76" fill="none" stroke="${ac}" stroke-width="0.95" stroke-dasharray="4 6" opacity="0.62"/>`;
    if (c.motif === 'scales') faceOverlay += `<line x1="48" y1="74" x2="192" y2="74" stroke="#B38E4D" stroke-width="1.5"/><path d="M62 74 L52 104 L72 104 Z M178 74 L168 104 L188 104 Z" fill="none" stroke="#B38E4D" stroke-width="1.1"/><circle cx="120" cy="74" r="3.5" fill="${ac}"/>`;
    if (c.motif === 'lightning') faceOverlay += `<path d="M52 96 L74 132 L58 136 L78 182 M188 92 L166 128 L182 132 L160 176" fill="none" stroke="#6BA3BF" stroke-width="2.2" opacity="0.8"/>`;
    if (c.motif === 'stars') faceOverlay += `<circle cx="46" cy="108" r="3" fill="#F2EDE4"/><circle cx="192" cy="96" r="2.5" fill="#6BA3BF"/><circle cx="182" cy="196" r="3" fill="#B38E4D"/><path d="M46 108 L192 96 L182 196" fill="none" stroke="#6BA3BF" stroke-opacity="0.35" stroke-dasharray="3 5"/>`;
    if (c.motif === 'dice') faceOverlay += `<rect x="44" y="198" width="26" height="26" rx="4" fill="none" stroke="${ac}" stroke-width="1.6"/><circle cx="52" cy="206" r="2" fill="${ac}"/><circle cx="62" cy="216" r="2" fill="${ac}"/><text x="172" y="216" fill="#B38E4D" font-family="IBM Plex Mono" font-size="14" font-weight="600">777</text>`;
    if (c.motif === 'ice') faceOverlay += `<path d="M40 240 L72 190 L58 250 Z M200 240 L168 190 L182 250 Z" fill="#4B768B" opacity="0.5"/>`;
    if (c.motif === 'nails') faceOverlay += `<path d="M42 220 L74 220 M42 232 L78 232 M42 244 L72 244" stroke="${ac}" stroke-width="2.2"/>`;
    if (c.motif === 'volcano') faceOverlay += `<circle cx="120" cy="148" r="10" fill="#F2EDE4"/><circle cx="120" cy="148" r="4" fill="#050405"/>`;
    if (c.motif === 'frames') faceOverlay += `<rect x="34" y="206" width="172" height="44" fill="none" stroke="#B38E4D" stroke-opacity="0.45" stroke-dasharray="8 6"/>`;
    if (c.motif === 'halo') faceOverlay += `<ellipse cx="120" cy="70" rx="42" ry="9" fill="none" stroke="#B38E4D" stroke-width="1.5" opacity="0.72"/>`;

    const collarFill = c.collar === 'white' ? '#ECE6DC' : c.collar === 'kesa' ? '#B38E4D' : c.collar === 'suit' ? '#201819' : '#160f11';
    const showHead = c.hair !== 'panda' && c.hair !== 'twins' && c.hair !== 'cephalopod' && c.hair !== 'volcano' && c.hair !== 'kogane';

    return `<svg class="portrait-svg" viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <pattern id="ht-${c.id}" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.65" fill="rgba(242,237,228,0.065)"/>
        </pattern>
        <radialGradient id="rg-${c.id}" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="${ac}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#0f090a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="240" height="320" fill="#10090a"/>
      <rect width="240" height="320" fill="url(#ht-${c.id})"/>
      <rect width="240" height="320" fill="url(#rg-${c.id})"/>
      <path d="M12 24 V12 H24 M228 24 V12 H216 M12 296 V308 H24 M228 296 V308 H216" fill="none" stroke="${ac}" stroke-opacity="0.45" stroke-width="1.2"/>
      ${c.hair !== 'kogane' ? `<path d="M36 320 C42 238 78 212 120 212 C162 212 198 238 204 320 Z" fill="${collarFill}" stroke="rgba(242,237,228,0.18)" stroke-width="1"/>` : ''}
      ${c.collar === 'hood' ? `<path d="M84 218 L120 246 L156 218" fill="none" stroke="${ac}" stroke-width="8"/>` : ''}
      ${showHead ? `<path d="M84 128 C84 180 98 206 120 206 C142 206 156 180 156 128 C156 102 140 94 120 94 C100 94 84 102 84 128 Z" fill="#DDD4C7" opacity="0.92"/>` : ''}
      ${hairSvg}
      ${faceOverlay}
      <text x="16" y="34" fill="#B4ABA2" font-family="IBM Plex Mono" font-size="9" letter-spacing="1.4">${idx}</text>
      <text x="218" y="42" fill="rgba(242,237,228,0.42)" font-family="Shippori Mincho" font-size="14" style="writing-mode:vertical-rl; letter-spacing:0.18em;">${c.jp.slice(0, 6)}</text>
    </svg>`;
  }

  function loadArtCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
      return parsed.map || null;
    } catch (_) {
      return null;
    }
  }

  function saveArtCache(entriesMap) {
    try {
      const obj = {};
      entriesMap.forEach((v, k) => { obj[k] = v; });
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), map: obj }));
    } catch (_) {}
  }

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  async function fetchAniList(query, signal) {
    const res = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      signal,
      body: JSON.stringify({ query })
    });
    if (!res.ok) throw new Error('AniList HTTP ' + res.status);
    return res.json();
  }

  async function hydrateArtworks(characters, artMap, onProgress) {
    // 1. Instant local cache hit
    const cached = loadArtCache();
    if (cached) {
      Object.entries(cached).forEach(([id, entry]) => {
        artMap.set(Number(id), entry);
      });
      if (artMap.size > 0) {
        onProgress(artMap.size, 'cached');
      }
    }

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 9000);
    const byNative = new Map();
    const byFull = new Map();

    const collectEdges = (edges, sourceLabel) => {
      (edges || []).forEach(ed => {
        const n = ed && ed.node;
        if (!n || !n.image || !n.image.large) return;
        const entry = { url: n.image.large, source: sourceLabel };
        if (n.name && n.name.native) {
          const nk = n.name.native.replace(/\s+/g, '');
          if (!byNative.has(nk) || sourceLabel === 'ANIME') byNative.set(nk, entry);
        }
        if (n.name && n.name.full) {
          const fk = normName(n.name.full);
          if (!byFull.has(fk) || sourceLabel === 'ANIME') byFull.set(fk, entry);
        }
        // Reverse "Surname Given" vs "Given Surname" matching
        if (n.name && n.name.full && n.name.full.includes(' ')) {
          const rev = normName(n.name.full.split(' ').reverse().join(' '));
          if (!byFull.has(rev) || sourceLabel === 'ANIME') byFull.set(rev, entry);
        }
      });
    };

    try {
      // Phase A: Fetch JJK Anime Media (S1, Film 0, S2, S3)
      const qMedia = `query {
        Page(perPage: 12) {
          media(search: "Jujutsu Kaisen", type: ANIME, format_in: [TV, MOVIE], sort: START_DATE) {
            id title { romaji } startDate { year }
          }
        }
      }`;
      const j1 = await fetchAniList(qMedia, ctrl.signal);
      const animeIds = ((j1.data && j1.data.Page && j1.data.Page.media) || [])
        .filter(m => m.startDate && m.startDate.year >= 2020 && /jujutsu kaisen/i.test((m.title && m.title.romaji) || ''))
        .map(m => m.id)
        .slice(0, 5);

      const parts = animeIds.map((id, i) => `a${i}: Media(id: ${id}) {
        p1: characters(page: 1, perPage: 25, sort: [ROLE, RELEVANCE]) { edges { node { name { full native } image { large } } } }
        p2: characters(page: 2, perPage: 25, sort: [ROLE, RELEVANCE]) { edges { node { name { full native } image { large } } } }
      }`);

      // Phase B: Also query Manga ID 101517 strictly to fill missing S3/S4 character portraits
      parts.push(`mg: Media(id: 101517, type: MANGA) {
        p1: characters(page: 1, perPage: 25, sort: [ROLE, RELEVANCE]) { edges { node { name { full native } image { large } } } }
        p2: characters(page: 2, perPage: 25, sort: [ROLE, RELEVANCE]) { edges { node { name { full native } image { large } } } }
        p3: characters(page: 3, perPage: 25, sort: [ROLE, RELEVANCE]) { edges { node { name { full native } image { large } } } }
        p4: characters(page: 4, perPage: 25, sort: [ROLE, RELEVANCE]) { edges { node { name { full native } image { large } } } }
      }`);

      const j2 = await fetchAniList(`query { ${parts.join('\n')} }`, ctrl.signal);
      const dataObj = (j2 && j2.data) || {};

      Object.entries(dataObj).forEach(([key, media]) => {
        if (!media) return;
        const src = key === 'mg' ? 'MANGA' : 'ANIME';
        ['p1', 'p2', 'p3', 'p4'].forEach(pk => {
          if (media[pk] && media[pk].edges) collectEdges(media[pk].edges, src);
        });
      });

      let matched = 0;
      characters.forEach(c => {
        if (c.lockInk) return;
        const jpClean = c.jp.replace(/\s+/g, '').replace(/[（(].*?[）)]/g, '');
        const hit =
          byNative.get(jpClean) ||
          byNative.get(jpClean.split('/')[0]) ||
          byFull.get(normName(c.name)) ||
          byFull.get(normName(c.name.split('(')[0]));

        if (hit) {
          artMap.set(c.id, hit);
          matched++;
        }
      });

      if (matched > 0) {
        saveArtCache(artMap);
        onProgress(artMap.size, 'synced');
      }
    } catch (_) {
      // Fallback: Jikan / MyAnimeList public REST API for S1 characters
      if (artMap.size < 10) {
        try {
          const r = await fetch('https://api.jikan.moe/v4/anime/40748/characters', { signal: ctrl.signal });
          if (r.ok) {
            const jj = await r.json();
            const mapMal = new Map();
            (jj.data || []).forEach(item => {
              const nm = item.character && item.character.name;
              const img = item.character && item.character.images && item.character.images.jpg && item.character.images.jpg.image_url;
              if (!nm || !img) return;
              const flipped = nm.includes(',') ? nm.split(',').reverse().join(' ') : nm;
              mapMal.set(normName(flipped), { url: img, source: 'ANIME' });
            });
            characters.forEach(c => {
              if (c.lockInk || artMap.has(c.id)) return;
              const hit = mapMal.get(normName(c.name));
              if (hit) artMap.set(c.id, hit);
            });
            if (artMap.size > 0) {
              saveArtCache(artMap);
              onProgress(artMap.size, 'synced (MAL)');
            }
          }
        } catch (__) {
          onProgress(artMap.size, 'ink');
        }
      }
    } finally {
      clearTimeout(timer);
    }
  }

  window.JJK.Portraits = { renderInkPlate, hydrateArtworks };
})();
