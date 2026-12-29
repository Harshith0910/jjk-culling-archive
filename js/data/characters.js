window.JJK = window.JJK || {};

/**
 * spoilerLevel:
 *   's2' -> Safe in Pre-S3 (Ep 47), S3 Part 1, and Reveal All modes
 *   's3' -> Blurred Reddit-style in Pre-S3 mode; crisp in S3 Part 1 & Reveal All
 *   's4' -> Blurred Reddit-style in Pre-S3 AND S3 Part 1 modes; crisp in Reveal All
 *
 * s2Summary / s3Summary / s4Tease allow returning characters to evolve cleanly
 * without spoiling future seasons for visitors on lower Spoiler Shield levels!
 */
window.JJK.CHARACTERS = [
  // ================= TOKYO HIGH (15) =================
  {
    id: 1, name: 'Yuji Itadori', jp: '虎杖悠仁', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'First-Year / Sukuna’s Vessel', roleS3: 'First-Year / Tokyo Colony #1 Player',
    grade: 'Unassigned (Exec. Reinstated)', gradeS3: 'Grade 1 Nom. / Colony #1',
    status: 'Alive / Fugitive', statusS3: 'Alive (Rule 10 Secured)',
    tech: 'Divergent Fist · Black Flash',
    summary: 'Swallowed Sukuna’s first finger at Sugisawa Third High to save his friends. Survived Shibuya’s losses and defeated Mahito with Todo. Decree 047 reinstated his execution.',
    s3Summary: 'Revived via RCT by Yuta after his staged execution, Yuji recruited Kinji Hakari and faced Hiromi Higuruma in Tokyo Colony No. 1—winning Rule 10 (point transfers) through sheer honesty.',
    motif: 'scar', hair: 'undercut', accent: '#CC2929', collar: 'hood'
  },
  {
    id: 2, name: 'Megumi Fushiguro', jp: '伏黒恵', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'First-Year / Ten Shadows', roleS3: 'First-Year / 27th Zenin Head (Refused)',
    grade: 'Grade 2', status: 'Alive (Injured)', statusS3: 'Alive (Tokyo Colony #1)',
    tech: 'Ten Shadows · Chimera Shadow Garden',
    summary: 'Raised under Gojo after Toji’s 2006 death. Unlocked an incomplete Domain Expansion at Yasohachi Bridge and summoned Mahoraga while cornered in Shibuya.',
    s3Summary: 'Named 27th Head of the Zenin Clan by Naobito’s will, Megumi passed leadership concerns aside to save his marked sister Tsumiki. Crushed Reggie Star inside Chimera Shadow Garden in Tokyo No. 1.',
    s4Tease: 'His sister Tsumiki and the Ten Shadows carry a catastrophic twist in Season 4 / Culling Game Part 2.',
    motif: 'wolf', hair: 'spiky', accent: '#4B768B', collar: 'high'
  },
  {
    id: 3, name: 'Nobara Kugisaki', jp: '釘崎野薔薇', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'First-Year / Straw Doll', grade: 'Grade 3',
    status: 'Critical / Unknown (Stasis)', statusS3: 'Unknown (Not Zero Chance)',
    tech: 'Straw Doll Technique · Resonance',
    summary: 'Struck Mahito’s clone with Resonance before taking a direct blow to her left eye. Arata Nitta suspended worsening injuries—status remains Critical / Unknown as of Ep. 47.',
    s3Summary: 'Megumi’s silent reaction when Yuji asks about Nobara confirms no recovery update has been announced yet through Culling Game Part 1.',
    motif: 'nails', hair: 'bob', accent: '#CC2929', collar: 'high'
  },
  {
    id: 4, name: 'Yuta Okkotsu', jp: '乙骨憂太', faction: 'TOKYO', debut: 'FILM 0', spoilerLevel: 's2',
    role: 'Second-Year / Appointed Executioner', roleS3: 'Second-Year / Sendai-Bound Ally',
    grade: 'Special Grade', status: 'Alive (Returned)', statusS3: 'Alive (In Sendai Colony)',
    tech: 'Copy · Rika Manifestation · RCT Output',
    summary: 'Protagonist of the 2017 Night Parade who defeated Suguru Geto. Returned in S2E23 appointed by Headquarters to execute Yuji Itadori.',
    s3Summary: 'Staged Yuji’s death using RCT to bypass his Binding Vow to the higher-ups, sworn to protect Yuji per Gojo’s request. Headed alone into Sendai Colony to protect civilians and rack up points.',
    s4Tease: 'Sendai Colony erupts into a four-way Special Grade clash in Season 4 (Part 2).',
    motif: 'katana', hair: 'messy', accent: '#4B768B', collar: 'white'
  },
  {
    id: 5, name: 'Maki Zenin', jp: '禪院真希', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Second-Year / Weapon Master', roleS3: 'Second-Year / Zero-CE Awakened',
    grade: 'Grade 4 (Nom. 1)', gradeS3: 'Unranked (Toji-Level HR)',
    status: 'Alive (Burned)', statusS3: 'Alive (Zenin Clan Destroyer)',
    tech: 'Low CE Heavenly Restriction · Cursed Tools',
    techS3: 'Zero-CE Heavenly Restriction · Split Soul Katana',
    summary: 'Held at Grade 4 solely by Zenin clan prejudice. Fought inside Dagon’s domain before Jogo’s ambush inflicted severe burns.',
    s3Summary: 'After Mai sacrificed herself in Perfect Preparation to craft the Split Soul Katana and erase Maki’s remaining CE, Maki awakened full zero-CE Heavenly Restriction—single-handedly destroying the Zenin Clan’s Hei and Kukuru units.',
    s4Tease: 'Returns in Sakurajima Colony (Season 4) to confront a vengeful spirit from her past.',
    motif: 'polearm', hair: 'ponytail', eyewear: 'rect', accent: '#CC2929', collar: 'high'
  },
  {
    id: 6, name: 'Toge Inumaki', jp: '狗巻棘', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Second-Year / Cursed Speech', grade: 'Semi-Grade 1', status: 'Alive (Lost Left Arm)',
    tech: 'Cursed Speech',
    summary: 'Protected Shibuya civilians during the outbreak. Caught on the outer edge of Sukuna’s Malevolent Shrine devastation, losing his left arm.',
    s3Summary: 'Recovering outside the colonies under Jujutsu High protection; Yuta explicitly blames Sukuna’s rampage inside Yuji for Toge’s arm before learning the truth.',
    motif: 'fangs', hair: 'short', accent: '#4B768B', collar: 'zip'
  },
  {
    id: 7, name: 'Panda', jp: 'パンダ', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Second-Year / Mutated Cursed Corpse', grade: 'Semi-Grade 2', status: 'Alive',
    tech: 'Three Cores (Panda / Gorilla / Triceratops?)',
    summary: 'Principal Yaga’s greatest abrupt-mutated cursed corpse. Assisted Atsuya Kusakabe during the Shibuya finale.',
    s3Summary: 'Grieved Principal Yaga’s execution in Perfect Preparation, then helped Yuji and Megumi infiltrate Kinji Hakari’s underground fight club before entering Tokyo Colony No. 2.',
    motif: 'panda', hair: 'panda', accent: '#B38E4D', collar: 'none'
  },
  {
    id: 8, name: 'Yu Haibara', jp: '灰原雄', faction: 'TOKYO', debut: 'S2', spoilerLevel: 's2',
    role: 'Alumni (2006–2007)', grade: 'Unconfirmed', status: 'Deceased (2007)',
    tech: 'Close-Quarters Sorcery',
    summary: 'Bright, earnest classmate of Kento Nanami. His death on a misclassified mission in 2007 deepened Suguru Geto’s disillusionment.',
    motif: 'sun', hair: 'short', accent: '#B38E4D', collar: 'high'
  },
  {
    id: 9, name: 'Satoru Gojo', jp: '五条悟', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Faculty / Limitless & Six Eyes', grade: 'Special Grade', status: 'Sealed (Prison Realm)',
    tech: 'Limitless · Six Eyes · Unlimited Void',
    summary: 'Awakened in 2006 as the strongest modern sorcerer. Crushed Hanami and eliminated 1,000 transfigured humans in 299 seconds before being sealed inside Prison Realm.',
    s3Summary: 'Still sealed inside Prison Realm. Decree 047 exiled him and outlawed unsealing him; allies need Angel (Hana Kurusu) to open Tengen’s Back Gate.',
    motif: 'orbits', hair: 'white_spiky', eyewear: 'blindfold', accent: '#4B768B', collar: 'high'
  },
  {
    id: 10, name: 'Masamichi Yaga', jp: '夜蛾正道', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Principal / Cursed Corpses', grade: 'Grade 1',
    status: 'Alive (Death Sentence)', statusS3: 'Deceased (Executed by Gakuganji)',
    tech: 'Cursed Corpse Creation',
    summary: 'Former teacher of Gojo, Geto, and Shoko. Sentenced to death under Decree 047 for allegedly inciting Geto and Gojo.',
    s3Summary: 'Refused to surrender the secret of self-sustaining cursed corpses to the higher-ups, dying in a duel with Yoshinobu Gakuganji while passing the soul-replication truth to him as a curse.',
    motif: 'doll', hair: 'bald_shades', eyewear: 'dark', accent: '#B38E4D', collar: 'high'
  },
  {
    id: 11, name: 'Shoko Ieiri', jp: '家入硝子', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Physician / Reverse Cursed Technique', grade: 'Unassigned', status: 'Alive',
    tech: 'RCT Healing Output',
    summary: 'Former classmate of Gojo and Geto and the rare physician able to heal others via Reverse Cursed Technique. Ran emergency triage outside Shibuya.',
    motif: 'cross', hair: 'bob', accent: '#4B768B', collar: 'coat'
  },
  {
    id: 12, name: 'Kiyotaka Ijichi', jp: '伊地知潔高', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Assistant Director', grade: 'Non-Combatant', status: 'Alive (Wounded)',
    tech: 'Curtain Barriers',
    summary: 'Dedicated Jujutsu High manager stabbed by Haruta Shigemo at Shibuya Exit 13 and rescued by Nanami.',
    motif: 'grid', hair: 'neat', eyewear: 'rect', accent: '#6B625B', collar: 'suit'
  },
  {
    id: 13, name: 'Akari Nitta', jp: '新田明', faction: 'TOKYO', debut: 'S1', spoilerLevel: 's2',
    role: 'Auxiliary Manager', grade: 'Non-Combatant', status: 'Alive',
    tech: 'Curtain Barriers / Support',
    summary: 'Oversaw Yasohachi Bridge and sheltered Nobara in Shibuya until Kento Nanami intervened against Haruta.',
    motif: 'grid', hair: 'bob', accent: '#6B625B', collar: 'suit'
  },
  {
    id: 51, name: 'Kinji Hakari', jp: '秤金次', faction: 'TOKYO', debut: 'S3', spoilerLevel: 's3',
    role: 'Suspended Third-Year / Fight Club Boss', grade: 'Unassigned (Gojo-Praised)',
    status: 'Alive (Allied — Entering Tokyo #2)',
    tech: 'Private Pure Love Train · Idle Death Gamble',
    summary: 'Expelled/suspended Tokyo High powerhouse running the underground Gachinko Fight Club. After Yuji took his unguarded blows, Hakari agreed to join the Culling Game in exchange for legitimizing his club.',
    s4Tease: 'His full Domain Expansion jackpot vs. Hajime Kashimo headlines Season 4’s Tokyo Colony No. 2.',
    motif: 'dice', hair: 'pomp', accent: '#CC2929', collar: 'open'
  },
  {
    id: 52, name: 'Kirara Hoshi', jp: '星綺羅羅', faction: 'TOKYO', debut: 'S3', spoilerLevel: 's3',
    role: 'Suspended Third-Year / Hakari’s Partner', grade: 'Unassigned',
    status: 'Alive (Support Outside Barriers)',
    tech: 'Love Rendezvous (Southern Cross Stars)',
    summary: 'Razor-sharp partner to Kinji Hakari whose complex star-order technique immobilized Megumi, Yuji, and Panda until Megumi decoded the constellation sequence.',
    motif: 'stars', hair: 'twintails', accent: '#4B768B', collar: 'open'
  },

  // ================= KYOTO HIGH (9) =================
  {
    id: 14, name: 'Aoi Todo', jp: '東堂葵', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Third-Year / Boogie Woogie', grade: 'Grade 1', status: 'Alive (Lost Left Hand)',
    tech: 'Boogie Woogie (Clap-Swap)',
    summary: 'Self-proclaimed brother of Yuji Itadori who taught him Black Flash. Lost his left hand fighting Mahito and bluffed a final swap to secure victory.',
    motif: 'scar_eye', hair: 'topknot', accent: '#B38E4D', collar: 'open'
  },
  {
    id: 15, name: 'Mai Zenin', jp: '禪院真依', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Second-Year / Construction', grade: 'Grade 3',
    status: 'Alive', statusS3: 'Deceased (Perfect Preparation)',
    tech: 'Construction (1 Bullet / Day)',
    summary: 'Maki’s twin sister drawn into sorcery reluctantly. Survived the Shibuya finale.',
    s3Summary: 'Mortally wounded by Ogi Zenin, Mai sacrificed her life to construct the Split Soul Katana and sever the shared twin CE link—leaving behind one promise: “Destroy everything.”',
    motif: 'bullet', hair: 'bob', accent: '#B38E4D', collar: 'high'
  },
  {
    id: 16, name: 'Kasumi Miwa', jp: '三輪霞', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Second-Year / New Shadow Style', grade: 'Grade 3', status: 'Alive',
    tech: 'New Shadow Style: Simple Domain',
    summary: 'Kindhearted Kyoto student saved from Pseudo-Geto’s Maximum: Uzumaki by Atsuya Kusakabe at the close of Shibuya.',
    motif: 'katana', hair: 'long_bang', accent: '#4B768B', collar: 'suit'
  },
  {
    id: 17, name: 'Noritoshi Kamo', jp: '加茂憲倫', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Third-Year / Kamo Clan Heir', grade: 'Semi-Grade 1', status: 'Alive',
    tech: 'Blood Manipulation',
    summary: 'Student heir to the Kamo Clan (distinct from the ancient Kenjaku host sharing the name). Fought at the Goodwill Event and Shibuya.',
    s4Tease: 'Fights beside awakened Maki in Sakurajima Colony (Season 4).',
    motif: 'blood', hair: 'neat', accent: '#CC2929', collar: 'high'
  },
  {
    id: 18, name: 'Momo Nishimiya', jp: '西宮桃', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Third-Year / Tool Manipulation', grade: 'Semi-Grade 2', status: 'Alive',
    tech: 'Tool Manipulation (Wind / Broom)',
    summary: 'Airborne scout of Kyoto High who engaged Nobara at the Goodwill Event and backed Kyoto forces in Shibuya.',
    motif: 'wind', hair: 'twintails', accent: '#B38E4D', collar: 'high'
  },
  {
    id: 19, name: 'Kokichi Muta', jp: '与幸吉', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Second-Year / Mechamaru', grade: 'Semi-Grade 1', status: 'Deceased (Oct 19, 2018)',
    tech: 'Puppet Manipulation · Ultimate Mechamaru',
    summary: 'Kyoto mole who traded intel with Mahito to heal his Heavenly Restriction body, then fought to warn Gojo before leaving Mini-Mechamaru failsafes.',
    motif: 'gear', hair: 'bandaged', accent: '#4B768B', collar: 'none'
  },
  {
    id: 20, name: 'Arata Nitta', jp: '新田新', faction: 'KYOTO', debut: 'S2', spoilerLevel: 's2',
    role: 'First-Year / Pain-Halting Stasis', grade: 'Unassigned', status: 'Alive',
    tech: 'Wound-Stasis Technique',
    summary: 'Akari’s younger brother who arrived with Todo in Shibuya and halted the worsening of Nobara’s and Yuji’s injuries.',
    motif: 'cross', hair: 'short', accent: '#4B768B', collar: 'high'
  },
  {
    id: 21, name: 'Utahime Iori', jp: '庵歌姫', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Instructor', grade: 'Semi-Grade 1', status: 'Alive',
    tech: 'Support Sorcery',
    summary: 'Rescued by Gojo and Geto in 2006. Now leads Kyoto High’s students and fought beside them at the Shibuya surface finale.',
    motif: 'scar_face', hair: 'long_bang', accent: '#CC2929', collar: 'miko'
  },
  {
    id: 22, name: 'Yoshinobu Gakuganji', jp: '楽巌寺嘉伸', faction: 'KYOTO', debut: 'S1', spoilerLevel: 's2',
    role: 'Principal / Traditionalist', grade: 'Unassigned', status: 'Alive',
    tech: 'Sound Amplification (Guitar)',
    summary: 'Conservative Kyoto principal who ordered Yuji’s assassination during the Goodwill Event.',
    s3Summary: 'Carried out Headquarters’ execution order against Masamichi Yaga—left shaken and burdened with Yaga’s final revelation about self-sustaining cursed corpses.',
    motif: 'sound', hair: 'bald_beard', accent: '#B38E4D', collar: 'robe'
  },

  // ================= INDEPENDENT & CLANS (13) =================
  {
    id: 23, name: 'Kento Nanami', jp: '七海建人', faction: 'INDEP', debut: 'S1', spoilerLevel: 's2',
    role: 'Ratio Technique (7:3)', grade: 'Grade 1', status: 'Deceased (Oct 31, 2018)',
    tech: 'Ratio Technique (7:3) · Overtime',
    summary: 'Yuji’s mentor and pillar of Tokyo sorcerers. Survived Dagon and Jogo before Mahito killed him at 23:19 in Shibuya.',
    motif: 'ratio', hair: 'sidepart', eyewear: 'round_tint', accent: '#B38E4D', collar: 'suit'
  },
  {
    id: 24, name: 'Atsuya Kusakabe', jp: '日下部篤也', faction: 'INDEP', debut: 'S2', spoilerLevel: 's2',
    role: 'First-Year Faculty / Simple Domain', grade: 'Grade 1', status: 'Alive',
    tech: 'New Shadow Style: Batto',
    summary: 'Pragmatic master swordsman with no innate technique. Blocked Pseudo-Geto’s Maximum: Uzumaki to save Miwa during S2E23.',
    motif: 'katana', hair: 'scruff', accent: '#6B625B', collar: 'coat'
  },
  {
    id: 25, name: 'Takuma Ino', jp: '猪野琢真', faction: 'INDEP', debut: 'S1', spoilerLevel: 's2',
    role: 'Auspicious Beasts Summon', grade: 'Grade 2', status: 'Alive (Wounded)',
    tech: 'Auspicious Beasts Summon',
    summary: 'Loyal protégé of Kento Nanami who fought to drop the Shibuya veil until resurrected Toji Fushiguro overwhelmed him.',
    motif: 'mask', hair: 'masked', accent: '#4B768B', collar: 'high'
  },
  {
    id: 26, name: 'Mei Mei', jp: '冥冥', faction: 'INDEP', debut: 'S1', spoilerLevel: 's2',
    role: 'Black Bird Manipulation', grade: 'Grade 1', status: 'Alive (Malaysia)',
    tech: 'Black Bird Manipulation · Bird Strike',
    summary: 'Mercenary sorcerer who defeated a Special Grade curse in Shibuya before relocating to Malaysia.',
    motif: 'axe', hair: 'braid_face', accent: '#6B625B', collar: 'high'
  },
  {
    id: 27, name: 'Ui Ui', jp: '憂憂', faction: 'INDEP', debut: 'S2', spoilerLevel: 's2',
    role: 'Mei Mei’s Attendant', grade: 'Unassigned', status: 'Alive',
    tech: 'Support / Spatial Technique',
    summary: 'Devoted younger brother and partner of Mei Mei who accompanied her out of Shibuya to Malaysia.',
    motif: 'bird', hair: 'short', accent: '#6B625B', collar: 'suit'
  },
  {
    id: 28, name: 'Yuki Tsukumo', jp: '九十九由基', faction: 'INDEP', debut: 'S1', spoilerLevel: 's2',
    role: 'Independent Sorcerer', roleS3: 'Tengen Bodyguard / Special Grade',
    grade: 'Special Grade', status: 'Alive',
    tech: 'Unrevealed (Anime S1–S3 Pt.1)',
    summary: 'Wanderer who challenged Geto’s worldview in 2007 and mentored Todo. Saved sorcerers from Uraume at the close of Shibuya.',
    s3Summary: 'Remained inside the Tombs of the Star Corridor alongside Choso to guard Master Tengen against Kenjaku while Yuji and Megumi entered the colonies.',
    motif: 'ring', hair: 'long_swept', accent: '#B38E4D', collar: 'open'
  },
  {
    id: 29, name: 'Naobito Zenin', jp: '禪院直毘人', faction: 'INDEP', debut: 'S2', spoilerLevel: 's2',
    role: '26th Head, Zenin Clan', grade: 'Special Grade 1',
    status: 'Critical (Unconfirmed)', statusS3: 'Deceased (Succumbed to Burns)',
    tech: 'Projection Sorcery (24 fps)',
    summary: 'Blindingly fast head of the Zenin Clan who fought Dagon before sustaining severe burns from Jogo.',
    s3Summary: 'Confirmed deceased post-Shibuya. His will named Megumi Fushiguro as 27th Head if Gojo became incapacitated—triggering Naoya’s hunt.',
    motif: 'frames', hair: 'slick_beard', accent: '#B38E4D', collar: 'robe'
  },
  {
    id: 30, name: 'Riko Amanai', jp: '天内理子', faction: 'INDEP', debut: 'S2', spoilerLevel: 's2',
    role: 'Star Plasma Vessel (2006)', grade: 'Civilian', status: 'Deceased (Aug 2006)',
    tech: 'None',
    summary: 'Escorted by Gojo and Geto to merge with Master Tengen. Shot by Toji Fushiguro moments after choosing to keep living.',
    motif: 'halo', hair: 'braid_bow', accent: '#4B768B', collar: 'sailor'
  },
  {
    id: 31, name: 'Misato Kuroi', jp: '黒井美里', faction: 'INDEP', debut: 'S2', spoilerLevel: 's2',
    role: 'Attendant to Star Plasma Vessel', grade: 'Sorcerer-Aide', status: 'Deceased (Aug 2006)',
    tech: 'Support Sorcery',
    summary: 'Devoted caretaker of Riko Amanai killed by Toji Fushiguro inside the Tombs of the Star Corridor.',
    motif: 'halo', hair: 'bun', accent: '#6B625B', collar: 'suit'
  },
  {
    id: 32, name: 'Master Tengen', jp: '天元', faction: 'INDEP', debut: 'S2', spoilerLevel: 's2',
    role: 'Immortal Barrier Sorcerer', grade: 'Special-Class', status: 'Active (Tombs of the Star)',
    tech: 'Immortality · Barrier Foundations',
    summary: 'Anchor of Japan’s protective jujutsu barriers whose 2006 merger failed after Riko’s assassination.',
    s3Summary: 'Revealed Kenjaku’s true name and millennium-old merger plan, holding the Prison Realm’s Back Gate while guarded by Choso and Yuki Tsukumo.',
    motif: 'orbits', hair: 'robe_hood', accent: '#B38E4D', collar: 'robe'
  },
  {
    id: 53, name: 'Tsumiki Fushiguro', jp: '伏黒津美紀', faction: 'INDEP', debut: 'S1', spoilerLevel: 's3',
    role: 'Megumi’s Older Sister / Marked Player', grade: 'Civilian (Marked)',
    status: 'Awakened — 19-Day Countdown',
    tech: 'Unrevealed (Idle Transfiguration Mark)',
    summary: 'Megumi’s kindhearted moral compass, finally awoken from her Yasohachi coma with Kenjaku’s mark—forcing Megumi into the Culling Game to transfer 100 points and substitute her out.',
    s4Tease: 'Her true Culling Game status triggers one of the darkest turns in Season 4 / Part 2.',
    motif: 'halo', hair: 'long_bang', accent: '#4B768B', collar: 'coat'
  },
  {
    id: 54, name: 'Naoya Zenin', jp: '禪院直哉', faction: 'INDEP', debut: 'S3', spoilerLevel: 's3',
    role: 'Hei Leader / 27th Head Aspirant', grade: 'Special Grade 1',
    status: 'Deceased (Perfect Preparation)',
    tech: 'Projection Sorcery (24 fps)',
    summary: 'Arrogant, razor-fast son of Naobito who tried to assassinate Megumi and Yuji to seize clan headship. Overpowered by Choso, knocked out by Yuta, and fatally broken by awakened Maki—killed by Maki’s mother without cursed energy.',
    s4Tease: 'Death without cursed energy leaves dangerous unresolved consequences for Sakurajima Colony (Season 4).',
    motif: 'frames', hair: 'sidepart', accent: '#B38E4D', collar: 'robe'
  },
  {
    id: 55, name: 'Ogi Zenin', jp: '禪院扇', faction: 'INDEP', debut: 'S3', spoilerLevel: 's3',
    role: 'Hei Member / Father of Maki & Mai', grade: 'Special Grade 1',
    status: 'Deceased (Perfect Preparation)',
    tech: 'Falling Blossom Emotion · Blazing Courage',
    summary: 'Bitter younger brother of Naobito who blamed his twin daughters for his low standing. Ambushed Maki and Mai at the cursed-spirit pit before awakened Maki split him in two.',
    motif: 'blade', hair: 'slick_beard', accent: '#CC2929', collar: 'robe'
  },

  // ================= CURSE USERS (10) =================
  {
    id: 33, name: 'Toji Fushiguro', jp: '伏黒甚爾', faction: 'CURSE_USERS', debut: 'S2', spoilerLevel: 's2',
    role: '“Sorcerer Killer” (Zero CE)', grade: 'Unranked', status: 'Deceased (2006 / Oct 31, 2018)',
    tech: 'Zero-CE Heavenly Restriction · Inverted Spear',
    summary: 'Megumi’s estranged father who shattered Gojo and Geto’s world in 2006. Resurrected in Shibuya, exorcised Dagon, recognized Megumi’s name, and ended his own life.',
    s3Summary: 'Cemented as the exact physical benchmark achieved by awakened Maki Zenin during Perfect Preparation.',
    motif: 'spear', hair: 'cropped', accent: '#CC2929', collar: 'tee'
  },
  {
    id: 34, name: 'Suguru Geto', jp: '夏油傑', faction: 'CURSE_USERS', debut: 'FILM 0', spoilerLevel: 's2',
    role: 'Former Special Grade (2006–2017)', grade: 'Special Grade', status: 'Deceased (Dec 24, 2017)',
    tech: 'Cursed Spirit Manipulation · Maximum: Uzumaki',
    summary: 'Gojo’s former best friend who defected in 2007 and waged the 2017 Night Parade. Executed by Gojo—leaving his uncremated body open to Kenjaku.',
    motif: 'orb_ring', hair: 'geto_clean', accent: '#B38E4D', collar: 'kesa'
  },
  {
    id: 35, name: 'Kenjaku', jp: '羂索 (偽夏油)', faction: 'CURSE_USERS', debut: 'S1', spoilerLevel: 's2',
    role: 'Impostor in Geto’s Body', roleS3: 'Game Master / Ancient Body-Hopper',
    grade: 'Unclassified', status: 'Active / At Large',
    tech: 'Brain Transplant · Cursed Spirit Manipulation',
    summary: 'Ancient sorcerer occupying Suguru Geto’s corpse, marked by the forehead suture. Sealed Gojo, absorbed Mahito, and escaped Shibuya with Prison Realm.',
    s3Summary: 'Formally named “Kenjaku” by Master Tengen—orchestrator of the Culling Game across ten colonies to force humanity in Japan into a forced merger with Tengen.',
    motif: 'suture', hair: 'geto_stitch', accent: '#CC2929', collar: 'kesa', lockInk: true
  },
  {
    id: 36, name: 'Uraume', jp: '裏梅', faction: 'CURSE_USERS', debut: 'S2', spoilerLevel: 's2',
    role: 'Ancient Servant of Sukuna', grade: 'Unclassified', status: 'Active / At Large',
    tech: 'Ice Formation',
    summary: 'Loyal attendant of Ryomen Sukuna. Froze the surviving sorcerers in S2E23 until Yuki Tsukumo arrived, then escaped alongside Kenjaku.',
    motif: 'ice', hair: 'bowl_stripe', accent: '#4B768B', collar: 'robe'
  },
  {
    id: 37, name: 'Haruta Shigemo', jp: '重面春太', faction: 'CURSE_USERS', debut: 'S1', spoilerLevel: 's2',
    role: 'Shibuya Sub-Unit / Miracles', grade: 'Unranked', status: 'Deceased (Oct 31, 2018)',
    tech: 'Miracles Storage',
    summary: 'Curse user who stabbed Ijichi and pushed Megumi into summoning Mahoraga before being cleaved in half by Sukuna.',
    motif: 'blade', hair: 'pony_short', accent: '#CC2929', collar: 'open'
  },
  {
    id: 38, name: 'Jiro Awasaka', jp: '粟坂二良', faction: 'CURSE_USERS', debut: 'S2', spoilerLevel: 's2',
    role: 'Veil Guard / Inverse', grade: 'Unranked', status: 'Captured',
    tech: 'Inverse Technique',
    summary: 'Elder curse user who guarded the Shibuya veil until Yuji and Megumi cracked his strength-inversion trick.',
    motif: 'arrows', hair: 'balding', accent: '#6B625B', collar: 'coat'
  },
  {
    id: 39, name: 'Granny Ogami', jp: 'オガミ婆', faction: 'CURSE_USERS', debut: 'S2', spoilerLevel: 's2',
    role: 'Veil Guard / Séance', grade: 'Unranked', status: 'Deceased (Oct 31, 2018)',
    tech: 'Séance Technique',
    summary: 'Summoned Toji Fushiguro’s physical data—only for Toji’s zero-CE body to overwrite her grandson’s soul and kill her.',
    motif: 'talisman', hair: 'bun', accent: '#6B625B', collar: 'robe'
  },
  {
    id: 40, name: 'Miguel', jp: 'ミゲル', faction: 'CURSE_USERS', debut: 'FILM 0', spoilerLevel: 's2',
    role: 'Former Geto Ally / Black Rope', grade: 'Unranked', status: 'Alive (Overseas)',
    tech: 'Black Rope',
    summary: 'Foreign sorcerer allied with Suguru Geto in 2017 who impressively stalled Satoru Gojo in Shinjuku.',
    motif: 'rope', hair: 'short', accent: '#B38E4D', collar: 'open'
  },
  {
    id: 41, name: 'Mimiko & Nanako Hasaba', jp: '菜々子・美々子', faction: 'CURSE_USERS', debut: 'S2', spoilerLevel: 's2',
    role: 'Twin Curse Users (Geto’s Daughters)', grade: 'Unranked', status: 'Deceased (Oct 31, 2018)',
    tech: 'Camera Phone / Hanging Doll',
    summary: 'Adopted by Geto in 2007. Fed Finger #5 to Yuji hoping Sukuna would kill Kenjaku, only to be executed by Sukuna.',
    motif: 'twins', hair: 'twins', accent: '#CC2929', collar: 'sailor', lockInk: true
  },
  {
    id: 50, name: 'Junpei Yoshino', jp: '吉野順平', faction: 'CURSE_USERS', debut: 'S1', spoilerLevel: 's2',
    role: 'Manipulated Student / Moon Dregs', grade: 'Unranked', status: 'Deceased (Sep 2018)',
    tech: 'Moon Dregs (Poison Jellyfish)',
    summary: 'Lonely student befriended by Yuji before Mahito twisted his grief and cruelly transfigured him before Yuji’s eyes.',
    motif: 'jelly', hair: 'bang_cover', accent: '#4B768B', collar: 'high'
  },

  // ================= CURSED SPIRITS & DEATH PAINTINGS (9) =================
  {
    id: 42, name: 'Ryomen Sukuna', jp: '両面宿儺', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'King of Curses (15 / 20 Fingers)', grade: 'Special Grade', status: 'Active (Inside Yuji)',
    tech: 'Dismantle · Cleave · Malevolent Shrine',
    summary: 'At 75% power in Shibuya (15/20 fingers). Defeated Jogo with a flame arrow and carved a 140m crater to defeat Mahoraga.',
    s3Summary: 'Still watching from inside Yuji as the Culling Game unfolds, awaiting the payoff of his secret Enchain Binding Vow with Yuji.',
    motif: 'sukuna_marks', hair: 'sukuna', accent: '#CC2929', collar: 'open'
  },
  {
    id: 43, name: 'Rika Orimoto', jp: '祈本里香', faction: 'CURSES', debut: 'FILM 0', spoilerLevel: 's2',
    role: 'Queen of Curses (JJK 0)', grade: 'Special Grade', status: 'Released (Dec 24, 2017)',
    tech: 'Boundless Cursed Energy',
    summary: 'Vengeful spirit bound to Yuta Okkotsu out of grief. Released peacefully after the decisive 2017 battle against Suguru Geto.',
    s3Summary: 'A lingering shikigami-like husk named “Rika” continues fighting beside Yuta during the Extermination arc.',
    motif: 'jaws', hair: 'curse_jaws', accent: '#4B768B', collar: 'none'
  },
  {
    id: 44, name: 'Mahito', jp: '真人', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'Disaster Curse / Idle Transfiguration', grade: 'Special Grade', status: 'Absorbed (by Kenjaku)',
    tech: 'Idle Transfiguration · Soul Multiplicity',
    summary: 'Born of human hatred toward one another. Killed Junpei, Mechamaru, and Nanami before being broken by Yuji and absorbed by Kenjaku.',
    motif: 'stitches', hair: 'long_swept', accent: '#4B768B', collar: 'none'
  },
  {
    id: 45, name: 'Jogo', jp: '漏瑚', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'Disaster Flames', grade: 'Special Grade', status: 'Deceased (Oct 31, 2018)',
    tech: 'Disaster Flames · Maximum: Meteor',
    summary: 'Force-fed 10 stolen fingers to Yuji to awaken Sukuna. Incinerated after earning Sukuna’s acknowledgement: “Stand proud. You are strong.”',
    motif: 'volcano', hair: 'volcano', accent: '#CC2929', collar: 'robe'
  },
  {
    id: 46, name: 'Hanami', jp: '花御', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'Disaster Plants', grade: 'Special Grade', status: 'Deceased (Oct 31, 2018)',
    tech: 'Disaster Plants · Domain Amplification',
    summary: 'Survived Hollow Purple at the Goodwill Event before Satoru Gojo crushed it against the Fukutoshin B5F tunnel wall.',
    motif: 'antlers', hair: 'antlers', accent: '#6B625B', collar: 'none'
  },
  {
    id: 47, name: 'Dagon', jp: '陀艮', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'Disaster Tides', grade: 'Special Grade', status: 'Deceased (Oct 31, 2018)',
    tech: 'Horizon of the Captivating Skandha',
    summary: 'Evolved in Shibuya Station and overwhelmed Naobito, Maki, and Nanami until Toji Fushiguro invaded its domain and exorcised it.',
    motif: 'wave', hair: 'cephalopod', accent: '#CC2929', collar: 'none'
  },
  {
    id: 48, name: 'Choso', jp: '脹相', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'Death Painting Womb #1', roleS3: 'Yuji’s Older Brother / Tengen Guard',
    grade: 'Special Grade', status: 'Alive (Allied w/ Yuji)',
    tech: 'Blood Manipulation · Piercing Blood · Supernova',
    summary: 'Defeated Yuji in Shibuya before collapsing from sudden brotherly memories and exposing Kenjaku.',
    s3Summary: 'Overwhelmed Naoya Zenin with Supernova to protect Yuji, then volunteered to guard Master Tengen beside Yuki Tsukumo.',
    motif: 'choso_mark', hair: 'twin_buns', accent: '#CC2929', collar: 'robe'
  },
  {
    id: 49, name: 'Eso & Kechizu', jp: '壊相・血塗', faction: 'CURSES', debut: 'S1', spoilerLevel: 's2',
    role: 'Death Painting Wombs #2 & #3', grade: 'Special Grade', status: 'Deceased (Oct 2018)',
    tech: 'Rot Technique (Decay / Wing King)',
    summary: 'Younger brothers of Choso exorcised by Yuji and Nobara’s dual Black Flash at Yasohachi Bridge.',
    motif: 'twins', hair: 'twins', accent: '#CC2929', collar: 'none', lockInk: true
  },
  {
    id: 66, name: 'Kurourushi', jp: '黒沐死', faction: 'CURSES', debut: 'S4 / MANGA', spoilerLevel: 's4',
    role: 'Sendai Colony Special Grade Curse', grade: 'Special Grade', status: 'Season 4 Spoiler',
    tech: 'Festering Life Blade · Cockroach Swarms',
    summary: 'A terrifying registered Special Grade cursed spirit released into Sendai Colony, wielding the Festering Life Blade in Season 4’s Yuta Okkotsu clash.',
    spoilerReason: 'Sendai Colony — Season 4 (Culling Game Pt. 2)',
    motif: 'antlers', hair: 'cephalopod', accent: '#CC2929', collar: 'none', isMangaArt: true
  },

  // ================= CULLING GAME PLAYERS (S3 + S4) (12) =================
  {
    id: 56, name: 'Hiromi Higuruma', jp: '日車寛見', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: 'Defense Attorney / 100-Pt Prodigy', grade: 'Awakened (Grade 1+)',
    status: 'Alive (Added Rule 10)',
    tech: 'Deadly Sentencing · Judgeman · Executioner’s Sword',
    summary: 'Disillusioned modern lawyer who unlocked jujutsu genius within weeks. Trapped Yuji in Judgeman’s courtroom, spared him after hearing his honest Shibuya confession, and spent 100 points to add Rule 10 (point transfers).',
    motif: 'scales', hair: 'messy', accent: '#CC2929', collar: 'suit'
  },
  {
    id: 57, name: 'Reggie Star', jp: 'レジィ・スター', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: 'Ancient Sorcerer / Tokyo #1 Leader', grade: 'Ancient Sorcerer',
    status: 'Deceased (Tokyo Colony #1)',
    tech: 'Contractual Re-creation (Receipts)',
    summary: 'Cunning reincarnated sorcerer who manifests houses, knives, and trucks by burning receipts. Cornered and defeated by Megumi inside Chimera Shadow Garden—dying with a chilling curse against Megumi’s fate.',
    motif: 'talisman', hair: 'sidepart', accent: '#B38E4D', collar: 'open'
  },
  {
    id: 58, name: 'Iori Hazenoki', jp: '黄櫨折', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: 'Reggie’s Ally / Tokyo #1', grade: 'Ancient Sorcerer',
    status: 'Alive (Subdued by Takaba)',
    tech: 'Explosive Body Parts · Reverse Cursed Technique',
    summary: 'Carefree reincarnated sorcerer who detaches and detonates teeth and eyes while regenerating instantly via RCT. Held off by Fumihiko Takaba’s absurd technique.',
    motif: 'volcano', hair: 'spiky', accent: '#B38E4D', collar: 'tee'
  },
  {
    id: 59, name: 'Remi', jp: '麗美', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: 'Tokyo #1 Lure / Scorpion Hair', grade: 'Awakened Player',
    status: 'Alive (Captured / Left)',
    tech: 'Scorpion Tail Hair',
    summary: 'Manipulative modern player who pretended to guide Megumi to Higuruma before springing Reggie Star’s ambush.',
    motif: 'fangs', hair: 'ponytail', accent: '#CC2929', collar: 'open'
  },
  {
    id: 60, name: 'Fumihiko Takaba', jp: '髙羽史彦', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: 'Struggling Comedian / Wildcard', grade: 'Awakened Player',
    status: 'Alive (Tokyo Colony #1)',
    tech: 'Comedian (Anything He Finds Funny Becomes Real)',
    summary: 'Unaware of his own reality-warping genius, failed stand-up comic Takaba wanders straight into Tokyo No. 1 and shrugs off Hazenoki’s explosions unscathed.',
    motif: 'sun', hair: 'undercut', accent: '#B38E4D', collar: 'tee'
  },
  {
    id: 61, name: 'Hajime Kashimo', jp: '鹿紫雲一', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: '400-Year-Old Lightning Master (100+ Pts)', grade: 'Ancient Sorcerer',
    status: 'Alive (Seeking Sukuna · Tokyo #2)',
    tech: 'Electrified Cursed Energy Trait',
    summary: 'Top-scoring ancient player revealed on Kogane’s leaderboard with 100 points, hunting Ryomen Sukuna to test his ultimate strength.',
    s4Tease: 'His explosive showdown against Kinji Hakari inside Tokyo Colony No. 2 is a centerpiece of Season 4.',
    motif: 'lightning', hair: 'twin_buns', accent: '#4B768B', collar: 'open'
  },
  {
    id: 62, name: 'Kogane', jp: 'コガネ', faction: 'CULLING', debut: 'S3', spoilerLevel: 's3',
    role: 'Culling Game Shikigami Admin', grade: 'System Entity',
    status: 'Active (All Players)',
    tech: 'Rule Announcement · Point Tracking',
    summary: 'Insectoid hovering shikigami bound to every Culling Game player—announcing rule additions, updating point balances, and relaying requests to Kenjaku.',
    motif: 'orbits', hair: 'kogane', accent: '#B38E4D', collar: 'none'
  },
  {
    id: 63, name: 'Hana Kurusu (Angel)', jp: '来栖華 / 天使', faction: 'CULLING', debut: 'S4 / MANGA', spoilerLevel: 's4',
    role: 'Ancient Host / Technique Extinguisher', grade: 'Ancient / Awakened',
    status: 'Season 4 Spoiler',
    tech: 'Technique Extinguishment · Jacob’s Ladder',
    summary: 'Ancient player briefly named by Tengen as the key to opening Prison Realm’s Back Gate. Full debut, dynamic with Megumi, and heavenly light attack belong to Season 4.',
    spoilerReason: 'Full debut & role — Season 4 (Culling Game Pt. 2)',
    motif: 'halo', hair: 'long_bang', accent: '#B38E4D', collar: 'white', isMangaArt: true
  },
  {
    id: 64, name: 'Ryu Ishigori', jp: '石流龍', faction: 'CULLING', debut: 'S4 / MANGA', spoilerLevel: 's4',
    role: 'Sendai Colony / Highest CE Output', grade: 'Ancient Sorcerer',
    status: 'Season 4 Spoiler',
    tech: 'Cursed Energy Discharge (Granite Blast)',
    summary: 'Edo-era powerhouse with a cannon-like pompadour and the highest cursed energy output in recorded history. Key antagonist in Yuta’s Sendai Colony clash.',
    spoilerReason: 'Sendai Colony — Season 4 (Culling Game Pt. 2)',
    motif: 'volcano', hair: 'pomp', accent: '#CC2929', collar: 'coat', isMangaArt: true
  },
  {
    id: 65, name: 'Takako Uro', jp: '烏鷺亨子', faction: 'CULLING', debut: 'S4 / MANGA', spoilerLevel: 's4',
    role: 'Sendai Colony / Former Assassin', grade: 'Ancient Sorcerer',
    status: 'Season 4 Spoiler',
    tech: 'Sky Manipulation · Thin Ice Breaker',
    summary: 'Former captain of the Sun, Moon, and Stars Squad who bends space like fabric. Faces Yuta Okkotsu and Ryu Ishigori in Sendai Colony.',
    spoilerReason: 'Sendai Colony — Season 4 (Culling Game Pt. 2)',
    motif: 'orbits', hair: 'long_swept', accent: '#4B768B', collar: 'none', isMangaArt: true
  },
  {
    id: 67, name: 'Charles Bernard', jp: 'シャルル・ベルナール', faction: 'CULLING', debut: 'S4 / MANGA', spoilerLevel: 's4',
    role: 'Aspiring Mangaka / Tokyo #2', grade: 'Awakened Player',
    status: 'Season 4 Spoiler',
    tech: 'G Warstaff (Foresight Ink Pen)',
    summary: 'French-born aspiring manga artist in Tokyo Colony No. 2 whose G Warstaff draws future-sight panels directly from an opponent’s blood.',
    spoilerReason: 'Tokyo Colony No. 2 — Season 4 (Culling Game Pt. 2)',
    motif: 'katana', hair: 'messy', accent: '#4B768B', collar: 'coat', isMangaArt: true
  },
  {
    id: 68, name: 'Yorozu', jp: '万', faction: 'CULLING', debut: 'S4 / MANGA', spoilerLevel: 's4',
    role: 'Heian-Era Sorcerer / Construction', grade: 'Special / Ancient',
    status: 'Major Manga / S4+ Spoiler',
    tech: 'Construction · Liquid Metal · Perfect Sphere',
    summary: 'Heian-era sorcerer obsessed with Ryomen Sukuna. Her vessel identity and abilities constitute one of the biggest post-Pt.1 twists in the series.',
    spoilerReason: 'Major Plot Twist — Season 4+ / Manga',
    motif: 'ring', hair: 'twin_buns', accent: '#CC2929', collar: 'robe', isMangaArt: true
  }
].sort((a, b) => a.id - b.id);
