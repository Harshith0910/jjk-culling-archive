window.JJK = window.JJK || {};

window.JJK.SHIBUYA_ZONES = {
  veil: { x: 400, y: 66, label: 'VEIL PERIMETER' },
  dogen: { x: 240, y: 185, label: 'DOGENZAKA' },
  meiji: { x: 590, y: 125, label: 'MEIJI-JINGUMAE' },
  b5f: { x: 400, y: 250, label: 'B5F FUKUTOSHIN' },
  b4f: { x: 470, y: 292, label: 'STATION B4F' },
  mark: { x: 220, y: 310, label: 'MARK CITY' },
  cross: { x: 350, y: 210, label: 'CROSSING' },
  bridge: { x: 595, y: 358, label: 'BRIDGE OVERPASS' }
};

window.JJK.SHIBUYA_BEATS = [
  { t: '19:00', ep: 'S2E08', z: 'veil', title: 'Curtain Drops on Halloween', d: 'A 400m veil traps civilians inside Shibuya demanding a single name: Satoru Gojo.', a: 'Kenjaku (Pseudo-Geto), Curses', i: 'District locked', g: 'UNSEALED — STANDBY', f: '4 / 20 CONSUMED', c: '4 / 4 ACTIVE', s: 'INTACT', sh: false },
  { t: '20:31', ep: 'S2E08', z: 'dogen', title: 'Gojo Enters Alone', d: 'To prevent civilian slaughter, Gojo crosses the perimeter solo toward Fukutoshin Line.', a: 'Satoru Gojo', i: 'All eyes on B5F', g: 'ACTIVE — INBOUND', f: '4 / 20 CONSUMED', c: '4 / 4 ACTIVE', s: 'INTACT', sh: false },
  { t: '20:40', ep: 'S2E09', z: 'b5f', title: 'Hanami Crushed at B5F', d: 'Gojo neutralizes Domain Amplification and crushes Hanami against the tunnel wall.', a: 'Gojo, Jogo, Hanami, Choso', i: 'Hanami EXORCISED', g: 'ACTIVE — DOMINATING', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'INTACT', sh: false },
  { t: '21:14', ep: 'S2E09', z: 'meiji', title: 'Locust Curse Falls', d: 'Yuji defeats Ko-Guy as Mahito boards a train packed with 1,000 transfigured humans.', a: 'Yuji, Mei Mei, Mahito', i: 'Ambush unleashed', g: 'ACTIVE — TRAPPED', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'INTACT', sh: false },
  { t: '21:15', ep: 'S2E10', z: 'b5f', title: 'Gojo Sealed (Prison Realm)', d: 'After a 0.2s Unlimited Void and 299s purge, Gojo freezes seeing Geto’s body and is sealed.', a: 'Gojo, Pseudo-Geto', i: 'GOJO SEALED', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '21:22', ep: 'S2E11', z: 'cross', title: 'Ijichi Ambushed', d: 'Haruta Shigemo stabs Kiyotaka Ijichi outside the station perimeter.', a: 'Haruta, Ijichi', i: 'Command broken', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '21:27', ep: 'S2E11', z: 'b5f', title: 'Mechamaru Broadcast', d: 'A Mini-Mechamaru failsafe warns Yuji. Yuji shouts across Shibuya: “Gojo has been sealed!”', a: 'Yuji, Mechamaru', i: 'Mission pivots', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '21:40', ep: 'S2E12', z: 'mark', title: 'Nanami Breaks Haruta', d: 'Enraged over Ijichi, Kento Nanami rescues Nobara and Akari from Haruta.', a: 'Nanami, Nobara, Haruta', i: 'Haruta downed', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '21:58', ep: 'S2E12', z: 'dogen', title: 'Ino Overwhelmed', d: 'Takuma Ino fights to drop the veil before Granny Ogami completes her Séance.', a: 'Ino, Ogami', i: 'Veil falls', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '22:01', ep: 'S2E13', z: 'dogen', title: 'Toji Resurrected', d: 'Toji Fushiguro’s zero-CE body overwrites Ogami’s grandson’s soul, entering Shibuya as a wildcard.', a: 'Toji, Ogami', i: 'Wildcard active', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '22:10', ep: 'S2E13', z: 'b5f', title: 'Yuji vs. Choso', d: 'Choso defeats Yuji in the restroom corridor before collapsing from sudden brotherly memories.', a: 'Yuji, Choso', i: 'Choso stunned', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '3 / 4 ACTIVE', s: 'COMPROMISED', sh: false },
  { t: '22:20', ep: 'S2E14', z: 'b4f', title: 'Dagon’s Domain', d: 'Dagon traps Naobito, Maki, and Nanami until Megumi opens a hole and Toji invades.', a: 'Naobito, Maki, Nanami, Toji', i: 'Dagon EXORCISED', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '2 / 4 ACTIVE', s: 'COLLAPSING', sh: false },
  { t: '22:25', ep: 'S2E15', z: 'b4f', title: 'Jogo Burns the Trio', d: 'Immediately after Dagon falls, Jogo incinerates Naobito, Maki, and Nanami at close range.', a: 'Jogo, Naobito, Maki, Nanami', i: 'Severe burns', g: 'SEALED (PRISON REALM)', f: '4 / 20 CONSUMED', c: '2 / 4 ACTIVE', s: 'COLLAPSING', sh: false },
  { t: '22:50', ep: 'S2E15', z: 'b4f', title: '15F Sukuna Awakens', d: 'Mimiko & Nanako feed 1 finger; Jogo force-feeds 10 stolen fingers. Sukuna executes the twins.', a: 'Sukuna, Jogo, Twins', i: 'SUKUNA 15/20', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '2 / 4 ACTIVE', s: 'COLLAPSING', sh: false },
  { t: '22:51', ep: 'S2E15', z: 'mark', title: 'Toji Recognizes Megumi', d: 'Hearing his son still carries “Fushiguro,” Toji smiles and ends his own resurrection.', a: 'Toji, Megumi', i: 'Toji DECEASED', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '2 / 4 ACTIVE', s: 'COLLAPSING', sh: false },
  { t: '22:55', ep: 'S2E16', z: 'cross', title: 'Malevolent Shrine (140m)', d: 'After burning Jogo (“Stand proud”), Sukuna obliterates a 140m swath of Shibuya to defeat Mahoraga.', a: 'Sukuna, Jogo, Mahoraga', i: '140M CRATER', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '1 / 4 ACTIVE', s: 'SHATTERED', sh: true },
  { t: '23:19', ep: 'S2E18', z: 'b5f', title: 'Death of Kento Nanami', d: '“You’ve got it from here.” Half-burned Nanami is killed by Mahito directly before Yuji.', a: 'Nanami, Mahito, Yuji', i: 'Nanami DECEASED', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '1 / 4 ACTIVE', s: 'SHATTERED', sh: true },
  { t: '23:25', ep: 'S2E19', z: 'bridge', title: 'Nobara Falls; Arata Arrives', d: 'Mahito strikes Nobara’s left eye; Arata Nitta halts worsening wounds. Todo pulls Yuji back.', a: 'Nobara, Arata, Todo', i: 'Nobara CRITICAL', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '1 / 4 ACTIVE', s: 'SHATTERED', sh: true },
  { t: '23:36', ep: 'S2E21', z: 'bridge', title: 'Mahito Broken & Absorbed', d: 'Todo bluffs a swap after losing his hand; Yuji breaks Mahito before Pseudo-Geto absorbs him.', a: 'Yuji, Todo, Mahito, Pseudo-Geto', i: 'Mahito ABSORBED', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '0 / 4 ACTIVE', s: 'SHATTERED', sh: true },
  { t: '23:45', ep: 'S2E23', z: 'bridge', title: 'Gate, Close & Escape', d: 'Kusakabe blocks Uzumaki. Choso defends Yuji. Yuki arrives vs Uraume. Pseudo-Geto escapes with Prison Realm.', a: 'Pseudo-Geto, Kusakabe, Choso, Yuki', i: 'TOKYO OVERRUN', g: 'SEALED (PRISON REALM)', f: '15 / 20 CONSUMED', c: '0 / 4 ACTIVE', s: 'PUBLIC COLLAPSE', sh: true }
];
