window.JJK = window.JJK || {};

window.JJK.CAUSAL_NODES = [
  { id: 'c1', x: 20,  y: 42,  t: 'Toji Kills Riko', s: '2006', tier: 's2' },
  { id: 'c2', x: 215, y: 42,  t: 'Geto Defection', s: '2007', tier: 's2' },
  { id: 'c3', x: 410, y: 42,  t: 'Body Not Cremated', s: 'DEC 2017', tier: 's2' },
  { id: 'c4', x: 605, y: 42,  t: 'Kenjaku Hijacks Geto', s: '2018', tier: 's2' },
  { id: 'c5', x: 20,  y: 170, t: 'Yuji Eats Finger #1', s: 'JUN 2018', tier: 's2' },
  { id: 'c6', x: 215, y: 170, t: 'Mechamaru Pact', s: 'OCT 2018', tier: 's2' },
  { id: 'c7', x: 410, y: 170, t: 'Gojo Sealed (B5F)', s: '21:15', tier: 's2' },
  { id: 'c8', x: 605, y: 170, t: '10 Fingers Force-Fed', s: '22:50', tier: 's2' },
  { id: 'c9', x: 800, y: 170, t: 'Shrine Unleashed', s: '22:55', tier: 's2' },
  { id: 'c10', x: 800, y: 42, t: 'Mahito Absorbed', s: '23:36', tier: 's2' },
  { id: 'c11', x: 995, y: 42, t: 'Remote Idle Transfig.', s: '23:45', tier: 's2' },
  { id: 'c12', x: 995, y: 170, t: 'Decree 047 & Tsumiki', s: 'POST-S2', tier: 's2' },
  { id: 'c13', x: 215, y: 318, t: 'Tengen Names Kenjaku', s: 'S3 · PREP', tier: 's3' },
  { id: 'c14', x: 455, y: 318, t: 'Maki Awakens (0 CE)', s: 'S3 · ZENIN', tier: 's3' },
  { id: 'c15', x: 695, y: 318, t: 'Hakari Recruited', s: 'S3 · CLUB', tier: 's3' },
  { id: 'c16', x: 935, y: 318, t: 'Rule 10 Point Transfer', s: 'TOKYO #1', w: 230, tier: 's3' }
];

window.JJK.CAUSAL_EDGES = [
  ['c1','c2'], ['c2','c3'], ['c3','c4'], ['c4','c7'], ['c4','c10'],
  ['c6','c7'], ['c5','c8'], ['c7','c8'], ['c8','c9'], ['c9','c10'],
  ['c10','c11'], ['c11','c12'], ['c7','c12'], ['c12','c13'],
  ['c1','c13'], ['c13','c14'], ['c13','c15'], ['c12','c14'],
  ['c15','c16'], ['c13','c16']
];
