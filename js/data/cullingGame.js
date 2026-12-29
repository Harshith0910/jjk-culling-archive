window.JJK = window.JJK || {};

window.JJK.COLONIES = [
  {
    id: 'tokyo1',
    name: 'Tokyo Colony No. 1',
    region: 'Tokyo (Shinjuku / Ikebukuro / Chiyoda)',
    x: 416, y: 248,
    spoilerLevel: 's3',
    status: 'COVERED — S3 PART 1',
    keyPlayers: 'Yuji Itadori, Megumi Fushiguro, Hiromi Higuruma, Reggie Star, Iori Hazenoki, Fumihiko Takaba, Remi',
    summary: 'Primary battleground of Culling Game Part 1. Yuji confronts defense-attorney prodigy Hiromi Higuruma inside Deadly Sentencing and secures Rule 10 (point transfers). Meanwhile, Megumi counters Remi’s trap and defeats Reggie Star inside Chimera Shadow Garden with unexpected help from Takaba.',
    outcome: 'Rule 10 enacted (players may transfer points). Angel / Hana Kurusu confirmed nearby as Part 2 approaches.'
  },
  {
    id: 'sendai',
    name: 'Sendai Colony',
    region: 'Miyagi Prefecture',
    x: 482, y: 162,
    spoilerLevel: 's4',
    status: 'LOCKED — SEASON 4 (PART 2)',
    keyPlayers: 'Yuta Okkotsu, Ryu Ishigori, Takako Uro, Kurourushi, Dhruv Lakdawalla',
    summary: 'A brutal four-way deadlock featuring ancient sorcerers and a Special Grade cockroach curse. Yuta Okkotsu enters ahead of schedule to safeguard civilians and claim massive points.',
    outcome: 'Major Season 4 centerpiece battle—keep Spoiler Shield on to experience it unspoiled in anime.'
  },
  {
    id: 'tokyo2',
    name: 'Tokyo Colony No. 2',
    region: 'Tokyo (Bayside / Odaiba Corridor)',
    x: 438, y: 268,
    spoilerLevel: 's4',
    status: 'LOCKED — SEASON 4 (PART 2)',
    keyPlayers: 'Kinji Hakari, Panda, Hajime Kashimo, Charles Bernard',
    summary: 'High-voltage showdown headlined by Edo-era lightning sorcerer Hajime Kashimo (introduced with 100 points in S3) and Kinji Hakari’s full Idle Death Gamble domain debut.',
    outcome: 'Escalates the search for Sukuna and establishes major Season 4 alliances.'
  },
  {
    id: 'sakurajima',
    name: 'Sakurajima Colony',
    region: 'Kagoshima Prefecture',
    x: 160, y: 356,
    spoilerLevel: 's4',
    status: 'LOCKED — SEASON 4 (PART 2)',
    keyPlayers: 'Maki Zenin, Noritoshi Kamo, Vengeful Spirit (Redacted)',
    summary: 'A southern colony barrier where Maki Zenin and Noritoshi Kamo face a terrifying post-mortem curse tied directly to the events of Perfect Preparation.',
    outcome: 'Major Season 4 turning point for Maki’s Heavenly Restriction mastery.'
  },
  {
    id: 'iwate',
    name: 'Iwate Colony',
    region: 'Iwate Prefecture',
    x: 492, y: 120,
    spoilerLevel: 's3',
    status: 'ACTIVE — UNCHARTED',
    keyPlayers: 'Various awakened & reincarnated sorcerers',
    summary: 'One of ten interconnected barrier colonies spanning Japan linked through Master Tengen’s barrier network to channel cursed energy toward Kenjaku’s merger ritual.',
    outcome: 'Peripheral barrier maintaining the national ritual array.'
  },
  {
    id: 'aomori',
    name: 'Aomori Colony',
    region: 'Aomori Prefecture',
    x: 498, y: 82,
    spoilerLevel: 's3',
    status: 'ACTIVE — UNCHARTED',
    keyPlayers: 'Various awakened & reincarnated sorcerers',
    summary: 'Northern Honshu barrier node feeding Kenjaku’s grand ritual boundary lines.',
    outcome: 'Unvisited in anime through Part 1.'
  },
  {
    id: 'shizuoka',
    name: 'Shizuoka Colony',
    region: 'Shizuoka Prefecture',
    x: 374, y: 266,
    spoilerLevel: 's3',
    status: 'ACTIVE — UNCHARTED',
    keyPlayers: 'Various players',
    summary: 'Coastal Honshu colony positioned southwest of Tokyo No. 1 and No. 2.',
    outcome: 'Active barrier maintaining ritual geometry.'
  },
  {
    id: 'osaka',
    name: 'Osaka Colony',
    region: 'Osaka / Kansai Corridor',
    x: 300, y: 274,
    spoilerLevel: 's3',
    status: 'ACTIVE — UNCHARTED',
    keyPlayers: 'Various players',
    summary: 'Major western Honshu colony covering Kansai metropolitan districts.',
    outcome: 'Unvisited on-screen in Part 1.'
  },
  {
    id: 'hiroshima',
    name: 'Hiroshima Colony',
    region: 'Hiroshima Prefecture',
    x: 222, y: 278,
    spoilerLevel: 's3',
    status: 'ACTIVE — UNCHARTED',
    keyPlayers: 'Various players',
    summary: 'Chugoku region colony completing the southern Honshu barrier arc.',
    outcome: 'Active ritual zone.'
  },
  {
    id: 'kagawa',
    name: 'Kagawa Colony',
    region: 'Shikoku Island',
    x: 248, y: 302,
    spoilerLevel: 's3',
    status: 'ACTIVE — UNCHARTED',
    keyPlayers: 'Various players',
    summary: 'Shikoku barrier node linking western Honshu to Kyushu’s Sakurajima barrier.',
    outcome: 'Active ritual zone.'
  }
];

window.JJK.CG_RULES = [
  { num: '01', title: '19-DAY DECLARATION', tag: 'INITIAL', body: 'After awakening a cursed technique, players must declare participation at a colony of their choice within 19 days.' },
  { num: '02', title: 'CT REMOVAL PENALTY', tag: 'INITIAL', body: 'Any player who breaks Rule 1 is subject to cursed technique removal—which is fatal to the human brain.' },
  { num: '03', title: 'AUTO-ENROLLMENT', tag: 'INITIAL', body: 'Non-players who enter a colony automatically become players and are deemed to have declared participation.' },
  { num: '04', title: 'POINTS BY DEATH', tag: 'INITIAL', body: 'Players score points by ending another player’s life. Value is decided by the game master.' },
  { num: '05', title: 'POINT VALUES', tag: 'INITIAL', body: 'Sorcerers are worth 5 points; non-sorcerers are worth 1 point.' },
  { num: '06', title: 'NEW RULE COST', tag: 'INITIAL', body: 'Spending 100 points lets a player negotiate with the game master via Kogane to add one new rule.' },
  { num: '07', title: 'ACCEPTANCE CLAUSE', tag: 'INITIAL', body: 'The game master must accept any proposed rule that does not have a long-lasting detrimental effect on the Culling Game.' },
  { num: '08', title: 'STAGNATION RULE', tag: 'INITIAL', body: 'If a player’s score fails to change for 19 consecutive days, their cursed technique is forcibly removed.' },
  { num: '09', title: 'INFO ACCESS', tag: 'ADDED (S3)', body: 'Players may view any other player’s name, score, added rules, and current colony via Kogane.' },
  { num: '10', title: 'POINT TRANSFER', tag: 'HIGURUMA · S3', body: 'Added by Hiromi Higuruma (100 pts) after fighting Yuji: players are now permitted to transfer points directly to another player.' }
];
