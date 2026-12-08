/* ============================================================
   MONSTER CLIMATE — runtime question generators
   type: mc | text | number | multi | open
   ============================================================ */
/* ---------- generic: glossary, true/false, ordering ---------- */
function genGlossary(topic) {
  const pool = GLOSSARY.filter(x => !topic || x.topic === topic);
  const item = pick(pool);
  let fam = GLOSSARY.filter(x => x.g === item.g && x !== item);
  if (fam.length < 3) fam = fam.concat(sample(GLOSSARY.filter(x => x.g !== item.g), 3 - fam.length));
  const wrong = sample(fam, 3);
  if (Math.random() < 0.5)
    return mcq({ cat: 'K', topic: item.topic, q: `What does <b>${item.t}</b> mean?`, right: item.d, wrong: wrong.map(x => x.d),
      why: `<b>${item.t}</b>: ${item.d}.`, hint: 'Cross out the ones that describe a different word you know.' });
  return mcq({ cat: 'K', topic: item.topic, q: `Which term matches?<br><i>"${item.d}"</i>`, right: item.t, wrong: wrong.map(x => x.t),
    why: `That is <b>${item.t}</b>.`, hint: 'Find the key word in the description.' });
}
const glossFor = t => () => genGlossary(t);
function genTypeTerm(topic) {
  const item = pick(GLOSSARY.filter(x => x.topic === topic));
  const base = item.t.replace(/\s*\(.*\)/, '');
  return { cat: 'K', type: 'text', topic, q: `Type the term:<br><i>"${item.d}"</i>`, a: [base, item.t], placeholder: 'term',
    why: `<b>${item.t}</b>.`, hint: `It starts with "${base[0]}" and has ${base.length} letters.` };
}
const typeFor = t => () => genTypeTerm(t);
function genTF(topic) {
  const s = pick(TF.filter(x => !topic || x[3] === topic));
  return { cat: 'K', type: 'mc', topic: s[3], q: `True or false?<br><b>${s[0]}</b>`, choices: ['True', 'False'], a: s[1] ? 0 : 1,
    why: s[2], hint: 'Words like "all", "never" and "always" are often traps.' };
}
const tfFor = t => () => genTF(t);
function genMatch(topic) {
  const items = sample(GLOSSARY.filter(x => x.topic === topic), 4), defs = shuffle(items), L = ['A', 'B', 'C', 'D'];
  return { cat: 'K', type: 'multi', topic,
    q: '<b>Match each term</b> to its description.<div class="deflist">' + defs.map((d, i) => `<div><b>${L[i]}.</b> ${d.d}</div>`).join('') + '</div>',
    parts: items.map(it => ({ label: `<b>${it.t}</b>`, choices: L.slice(), a: defs.indexOf(it) })),
    why: items.map(it => `&bull; <b>${it.t}</b> &rarr; ${L[defs.indexOf(it)]}. ${it.d}`).join('<br>'),
    hint: 'Do the one you are surest about first, then eliminate.' };
}
const matchFor = t => () => genMatch(t);
/* put 4 of a sequence in order */
function genOrder(steps, title, why, n) {
  n = n || 4;
  const idx = sample(steps.map((_, i) => i), n).sort((a, b) => a - b);
  const chosen = idx.map(i => steps[i]), shown = shuffle(chosen), L = 'ABCDEF'.split('').slice(0, n);
  return { cat: 'T', type: 'multi',
    q: `${title}<div class="deflist">` + shown.map((s, i) => `<div><b>${L[i]}.</b> ${s}</div>`).join('') + '</div>',
    parts: ['1st', '2nd', '3rd', '4th', '5th', '6th'].slice(0, n).map((lab, k) => ({ label: lab, choices: L.slice(), a: shown.indexOf(chosen[k]) })),
    why: 'The correct order:<br>' + chosen.map((s, k) => `${k + 1}. ${s}`).join('<br>') + (why ? '<br><br>' + why : ''),
    hint: 'Find the very first and very last step first.' };
}
function genNext(steps, what, why, loop) {
  const i = rnd(loop ? steps.length : steps.length - 1), nx = steps[(i + 1) % steps.length];
  return mcq({ cat: 'T', q: `${what}<br>What comes <b>right after</b> <b>${steps[i]}</b>?`, right: nx,
    wrong: sample(steps.filter(s => s !== nx && s !== steps[i]), 3),
    why: 'The order: ' + steps.map(s => s === nx ? `<b>${s}</b>` : s).join(' &rarr; ') + (loop ? ' &rarr; (back to the start)' : '') + (why ? '<br><br>' + why : ''),
    hint: 'Say the whole sequence out loud from the start.' });
}

/* two-bucket sorter: "which category?" */
function bucket(list, cats, qfn, why, hint, cat) {
  const it = pick(list);
  return mcq({ cat: cat || 'K', q: qfn(it[0]), right: it[1], wrong: cats.filter(c => c !== it[1]), why: (it[2] ? it[2] + '<br><br>' : '') + why, hint });
}
/* sort 4 items into two buckets at once */
function bucketMulti(list, cats, title, why) {
  const items = sample(list, 4);
  return { cat: 'T', type: 'multi', q: title,
    parts: items.map(it => ({ label: it[0], choices: cats.slice(), a: cats.indexOf(it[1]) })),
    why: items.map(it => `&bull; ${it[0]} &rarr; <b>${it[1]}</b>`).join('<br>') + (why ? '<br><br>' + why : ''),
    hint: 'Do the easy ones first.' };
}

/* ============================================================ L1 CLIMATE & WEATHER */
const CW_WHY = '<b>Weather</b> = a specific place at a specific time (today, tonight, this week). <b>Climate</b> = the pattern over a long time (years) and a large area ("usually", "average", "every year").';
const genCW = () => bucket(CW_STATEMENTS, ['Weather', 'Climate'], s => `Is this <b>weather</b> or <b>climate</b>?<br><i>"${s}"</i>`, CW_WHY, 'Short time and one place, or a long-term pattern?');
const genCWMulti = () => bucketMulti(CW_STATEMENTS, ['Weather', 'Climate'], 'Sort each statement: <b>weather</b> or <b>climate</b>?', CW_WHY);
function genMeasure() {
  return mcq({ cat: 'K', q: 'Which of these is <b>NOT</b> a condition of the atmosphere that we measure for weather?', right: pick(NOT_MEASURES), wrong: sample(MEASURES, 3),
    why: 'We measure: ' + MEASURES.join(', ') + '.', hint: 'Which one isn\'t about the air?' });
}
function genClimateWays() {
  const it = pick(CLIMATE_WAYS), wrong = CLIMATE_WAYS.filter(x => x !== it);
  if (Math.random() < 0.5) return mcq({ cat: 'K', q: `Which way of describing climate is this?<br><i>"${it[1]}"</i>`, right: it[0], wrong: wrong.map(x => x[0]),
    why: CLIMATE_WAYS.map(x => `&bull; <b>${x[0]}</b>: ${x[1]}`).join('<br>'), hint: 'Climatograph = graph. Ecozone = landforms + soil. Biome = smaller.' });
  return mcq({ cat: 'K', q: `What is a <b>${it[0].toLowerCase()}</b>?`, right: it[1], wrong: wrong.map(x => x[1]),
    why: CLIMATE_WAYS.map(x => `&bull; <b>${x[0]}</b>: ${x[1]}`).join('<br>'), hint: 'Think about the word itself.' });
}
const genHumanImpact = () => bucket(HUMAN_IMPACT, ['Positive', 'Negative'], s => `Does this human activity affect the climate in a <b>positive</b> or <b>negative</b> way?<br><i>${s}</i>`,
  'Activities that release greenhouse gases or remove trees are <b>negative</b>. Activities that absorb CO<sub>2</sub> or replace fossil fuels are <b>positive</b>.', 'Does it add CO<sub>2</sub> or remove it?');
const genGWCC = () => bucket(GW_CC, ['Global warming', 'Climate change'], s => `Global warming or climate change?<br><i>"${s}"</i>`,
  '<b>Global warming</b> = only the average temperature going up. <b>Climate change</b> = temperature, precipitation, winds, humidity AND storms.', 'Which one is just about temperature?');
function genPresentChange() {
  return mcq({ cat: 'K', q: 'Which is one of the <b>present changes</b> in climate the teacher listed?', right: pick(['Rising average temperatures', 'Changing precipitation patterns', 'More severe storms']),
    wrong: ['Falling average temperatures', 'Storms becoming weaker', 'More land ice forming', 'Less CO<sub>2</sub> in the air'].sort(() => Math.random() - .5).slice(0, 3),
    why: 'Present changes: <b>rising average temperatures</b>, <b>changing precipitation patterns</b>, <b>more severe storms</b>. Human activity is contributing to them.', hint: 'Things are getting warmer and wilder.' });
}

/* ============================================================ L2 NATURAL FACTORS */
function genNatural() {
  const it = pick(NATURAL), same = NATURAL.filter(x => x !== it && x.s === it.s), other = NATURAL.filter(x => x.s !== it.s);
  const wrong = sample(same, Math.min(2, same.length)).concat(sample(other, 3)).slice(0, 3);
  if (Math.random() < 0.6) return mcq({ cat: 'K', q: `Which natural factor is described?<br><i>"${it.d}"</i>`, right: it.n, wrong: wrong.map(x => x.n),
    why: `<b>${it.n}</b> (${it.s}): ${it.d}`, hint: `It's one of the ${it.s === 'Sun' ? 'Sun' : it.s.toLowerCase()} factors.` });
  return mcq({ cat: 'K', q: `How does <b>${it.n.toLowerCase()}</b> affect climate?`, right: it.d, wrong: wrong.map(x => x.d), why: `<b>${it.n}</b>: ${it.d}`, hint: 'Picture it happening.' });
}
function genSphere() {
  const it = pick(NATURAL);
  return mcq({ cat: 'K', q: `<b>${it.n}</b> is a natural factor related to&hellip;`, right: it.s === 'Sun' ? 'The Sun (and Earth\'s movement around it)' : 'The ' + it.s.toLowerCase(),
    wrong: ['The Sun (and Earth\'s movement around it)', 'The hydrosphere', 'The lithosphere', 'The biosphere'].filter(x => x !== (it.s === 'Sun' ? 'The Sun (and Earth\'s movement around it)' : 'The ' + it.s.toLowerCase())).slice(0, 3),
    why: '<b>Sun:</b> solar cycles, curved surface, tilt, orbit, precession.<br><b>Hydrosphere</b> (water): heat sink, carbon sink, ocean currents, albedo of ice.<br><b>Lithosphere</b> (rock): altitude, mountains, volcanoes, tectonic plates.',
    hint: 'Hydro = water. Litho = rock.' });
}
const genWarmCool = () => bucket(WARM_COOL, ['Warmer', 'Cooler'], s => `Would this make the climate <b>warmer</b> or <b>cooler</b>?<br><i>${s}</i>`,
  'More energy in or less reflected = warmer. Blocking sunlight, removing CO<sub>2</sub>, or being higher/further from the equator = cooler.', 'Does more energy stay, or less?', 'T');
const NAT_NUM = [
  ['Earth\'s axis is tilted about ___ degrees today.', '23.5&deg;', ['45&deg;', '10&deg;', '90&deg;'], 'Its <b>obliquity</b>. It shifts between 22.1&deg; and 24.5&deg; over time.'],
  ['One full wobble of Earth\'s axis (precession) takes about ___ years.', '26 000', ['365', '100', '1 000 000'], 'About <b>26 000 years</b> &mdash; like a spinning top.'],
  ['The shape of Earth\'s orbit (eccentricity) changes over about ___ years.', '100 000', ['1', '26', '500'], 'Over about <b>100 000 years</b>.'],
  ['Ice and snow reflect about ___ of solar energy.', '80&ndash;90%', ['7%', '25%', '50%'], 'Oceans only reflect about <b>7%</b>.'],
  ['Oceans reflect about ___ of solar energy.', '7%', ['80&ndash;90%', '50%', '100%'], 'Dark water absorbs most of it.'],
  ['The Sun is mostly made of ___.', 'hydrogen and helium', ['oxygen and nitrogen', 'carbon and iron', 'water vapour'], '92.1% hydrogen, 7.8% helium, with a 15 million &deg;C core.'],
  ['The lithosphere extends down about ___.', '70&ndash;100 km', ['1 km', '560 km', '6000 km'], 'Crust + rigid upper mantle.']
];
function genNatNum() { const n = pick(NAT_NUM); return mcq({ cat: 'K', q: `Fill in the blank:<br><i>${n[0]}</i>`, right: n[1], wrong: n[2], why: n[3], hint: 'One of these numbers is way too big or small.' }); }
function genAlbedo() {
  const pairs = [['Fresh snow', 'Open ocean'], ['A glacier', 'Dark ocean water'], ['Polar ice sheet', 'Ocean'], ['Sea ice', 'Open water after the ice melts']];
  const p = pick(pairs);
  return mcq({ cat: 'T', q: `Which surface has the <b>higher albedo</b> (reflects more sunlight)?`, right: p[0], wrong: [p[1]],
    why: 'White ice and snow reflect <b>80&ndash;90%</b>; oceans reflect only about <b>7%</b>. Albedo = how much is <b>reflected</b>.', hint: 'Light colours reflect.' });
}
function genRainShadow() {
  const left = Math.random() < .5, L = shuffle(['A', 'B']), lab = { wet: L[0], dry: L[1] }, askWet = Math.random() < .5;
  return mcq({ cat: 'A', q: `Wind blows moist air toward this mountain. Which side gets <b>${askWet ? 'more' : 'less'} precipitation</b>?${rainShadow(left, lab)}`,
    right: 'Side ' + (askWet ? lab.wet : lab.dry), wrong: ['Side ' + (askWet ? lab.dry : lab.wet), 'Both sides get the same'],
    why: `Warm, moist air rises up the slope facing the wind, cools and falls as rain (side <b>${lab.wet}</b>). The air that comes down the other side is dry (side <b>${lab.dry}</b> &mdash; the <b>rain shadow</b>).`,
    hint: 'Follow the wind. Rising air cools and rains.' });
}
function genNearOcean() {
  return mcq({ cat: 'T', q: pick(['Why do places near Lake Ontario have cooler summers and warmer winters than places far inland?', 'Why does a city on the coast have milder seasons than a city in the middle of a continent?']),
    right: 'Water is a heat sink: it absorbs a lot of heat and releases it slowly', wrong: ['Water reflects all sunlight', 'Coastal cities are at a higher altitude', 'Oceans produce their own heat'],
    why: 'Water has a <b>high specific heat capacity</b>, so it moderates the climate around it.', hint: 'Heat sink.' });
}

/* ============================================================ L3 GREENHOUSE */
function genGHGsource() {
  const g = pick(GHG), human = Math.random() < .5, src = pick(human ? g.hum : g.nat);
  const others = GHG.filter(x => x !== g && !x.nat.concat(x.hum).includes(src));
  return mcq({ cat: 'K', q: `Which greenhouse gas comes from <b>${src}</b>?`, right: `${g.g} (${g.f})`, wrong: sample(others, 3).map(x => `${x.g} (${x.f})`),
    why: `<b>${g.g}</b> &mdash; natural sources: ${g.nat.join(', ')}. Human sources: ${g.hum.join(', ')}.`, hint: 'Cows, bogs and landfills &rarr; methane. Fertilizer &rarr; nitrous oxide.' });
}
function genNatHuman() {
  const g = pick(GHG), human = Math.random() < .5, src = pick(human ? g.hum : g.nat);
  return mcq({ cat: 'K', q: `Is this source of <b>${g.g.toLowerCase()}</b> natural or anthropogenic (human-caused)?<br><i>${cap(src)}</i>`,
    right: human ? 'Anthropogenic (human-caused)' : 'Natural', wrong: [human ? 'Natural' : 'Anthropogenic (human-caused)'],
    why: '<b>Anthropogenic</b> means caused by humans.', hint: 'Would it happen if there were no people?' });
}
function genIsGHG() {
  const g = pick(GHG.filter(x => x.g !== 'Halocarbons')), not = sample(NOT_GHG, 3), neg = Math.random() < .3;
  if (neg) return mcq({ cat: 'K', q: 'Which of these is <b>NOT</b> a greenhouse gas?', right: pick(NOT_GHG), wrong: sample(GHG, 3).map(x => `${x.g} (${x.f})`),
    why: 'The 5 greenhouse gases: water vapour, carbon dioxide, methane, nitrous oxide and halocarbons.', hint: 'Be careful: N<sub>2</sub> is not N<sub>2</sub>O.' });
  return mcq({ cat: 'K', q: 'Which of the following is a <b>greenhouse gas</b>?', right: `${g.g.toLowerCase()} (${g.f})`, wrong: not.map(x => x.toLowerCase()),
    why: 'The 5 greenhouse gases: <b>water vapour, carbon dioxide, methane, nitrous oxide, halocarbons</b>. Argon, helium, N<sub>2</sub> and O<sub>2</sub> are not.', hint: 'Which one did the teacher list?' });
}
const genGHEorder = () => Object.assign(genOrder(GHE_STEPS, 'Put the steps of the <b>greenhouse effect</b> in order.', 'Without this, Earth would be about <b>34&deg;C colder</b>.'), { cat: 'K' });
function genHumanGHG() {
  const h = pick(HUMAN_GHG), opts = ['Carbon dioxide', 'Methane', 'Nitrous oxide', 'Halocarbons (CFCs)'];
  return mcq({ cat: 'K', q: `Which greenhouse gas is mainly added by this human activity?<br><i>${h[0]}</i>`, right: h[1], wrong: opts.filter(x => x !== h[1]), why: h[2], hint: 'Burning &rarr; CO<sub>2</sub>. Cows/garbage &rarr; methane. Fertilizer &rarr; N<sub>2</sub>O.' });
}
const ATM_FACTS = [
  ['How far does the atmosphere extend into space?', 'About 560 km', ['About 5 km', 'About 56 000 km', 'All the way to the Moon'], 'The atmosphere extends from the surface to about <b>560 km</b>.'],
  ['Without the atmosphere, Earth would be&hellip;', 'about 34&deg;C colder, with much more UV radiation', ['about 34&deg;C warmer', 'exactly the same temperature', 'covered in clouds'], 'The atmosphere absorbs thermal energy &mdash; that\'s the greenhouse effect.'],
  ['What causes wind?', 'Uneven heating of Earth\'s surface (because Earth is curved)', ['The Moon\'s gravity', 'Ocean waves pushing air', 'Earth\'s magnetic field'], 'Air moves from <b>high pressure</b> to <b>low pressure</b>.'],
  ['Wind moves air from&hellip;', 'high pressure to low pressure', ['low pressure to high pressure', 'cold places to the Sun', 'the ocean to space'], 'High &rarr; low, always.'],
  ['What moves surface ocean currents?', 'Prevailing winds', ['The Moon', 'Volcanoes', 'Fish'], 'Surface currents are moved by prevailing winds.'],
  ['Which is one of the 3 major wind zones?', 'Trade winds', ['Ocean winds', 'Summer winds', 'Mountain winds'], 'The 3 zones: <b>trade winds, prevailing winds, polar easterlies</b>.'],
  ['What happens when cold air meets warm air?', 'The warm air is forced up, condenses and falls as rain', ['The cold air rises and makes snow', 'Nothing happens', 'The air disappears'], 'That\'s how wind affects precipitation.'],
  ['What does "anthropogenic" mean?', 'Caused by humans', ['Caused by animals', 'Caused by the Sun', 'Caused by volcanoes'], 'Anthropo = human.'],
  ['When did the rapid human increase in greenhouse gases begin?', 'The Industrial Revolution (late 1700s)', ['The time of the dinosaurs', 'The 1990s', 'The last ice age'], 'New machines, transportation and factories all ran on fossil fuels.'],
  ['What is released when fossil fuels are burned?', 'Carbon dioxide, water and energy', ['Oxygen and nitrogen', 'Methane and helium', 'Only energy'], 'C<sub>8</sub>H<sub>18</sub> + O<sub>2</sub> &rarr; H<sub>2</sub>O + CO<sub>2</sub> + energy.'],
  ['Why does deforestation add to the greenhouse effect?', 'Fewer trees means less CO<sub>2</sub> is absorbed', ['Trees release methane', 'Trees block wind', 'Cut trees make more oxygen'], 'Trees are a <b>carbon sink</b> &mdash; they absorb CO<sub>2</sub> for photosynthesis.'],
  ['Besides trapping heat, what else do CFCs do?', 'Destroy the ozone layer that protects us from UV', ['Make rain', 'Cool the planet', 'Feed plants'], 'CFCs are halocarbons made for refrigerators and aerosols.'],
  ['Which two greenhouse gases come out of car exhaust?', 'Carbon dioxide and nitrous oxide', ['Oxygen and argon', 'Methane and helium', 'Water and neon'], 'Gasoline burns to CO<sub>2</sub>, and nitrogen in the engine becomes N<sub>2</sub>O.'],
  ['Why do cows release methane?', 'Bacteria in their intestines release it while digesting plants', ['They breathe it in from the air', 'Their fur makes it', 'They eat methane'], 'Livestock are a major human-driven source of methane.']
];
function genAtmFacts() { const f = pick(ATM_FACTS); return mcq({ cat: 'K', q: f[0], right: f[1], wrong: f[2], why: f[3], hint: 'Eliminate the silly ones first.' }); }
function genHydrocarbon() {
  const h = pick(HYDROCARBONS);
  return mcq({ cat: 'K', q: `What is the formula of <b>${h[0].toLowerCase()}</b>, a hydrocarbon in fossil fuels?`, right: h[1], wrong: HYDROCARBONS.filter(x => x !== h).map(x => x[1]),
    why: HYDROCARBONS.map(x => `${x[0]} = ${x[1]}`).join(' &middot; ') + '. Meth-1, Prop-3, But-4, Oct-8 carbons.', hint: 'Oct = 8 (octopus). Meth = 1.' });
}

/* ============================================================ L4 EFFECTS */
const genEcoType = () => bucket(EFFECTS, ['Terrestrial', 'Aquatic'], s => `Is this an effect on <b>terrestrial</b> (land) or <b>aquatic</b> (water) ecosystems?<br><i>${s}</i>`,
  'Terrestrial = land. Aquatic = oceans, lakes and sea ice.', 'Where does this species live?');
const genEcoMulti = () => bucketMulti(EFFECTS, ['Terrestrial', 'Aquatic'], 'Sort each effect of climate change: <b>terrestrial</b> or <b>aquatic</b>?', 'Terrestrial = land. Aquatic = water.');
function genEffectFact() { const f = pick(EFFECT_FACTS); return mcq({ cat: 'K', q: f[0], right: f[1], wrong: f[2], why: f[3], hint: 'Warmer world. What would happen?' }); }
function genIsEffect() {
  const right = pick(['Animals are forced to change their migration patterns', 'Coral bleaching from warmer oceans', 'Rising sea levels', 'More powerful hurricanes', 'Melting land ice', 'More flooding in low-lying areas', 'Desertification']);
  return mcq({ cat: 'K', q: 'Which of the following is an <b>effect of climate change</b>?', right,
    wrong: sample(['Storms are becoming less intense', 'Ocean temperatures are decreasing', 'More land ice is forming', 'Sea levels are falling', 'Oceans are becoming less acidic', 'Coral reefs are growing faster'], 3),
    why: 'Climate change means warmer oceans, melting ice, rising seas, stronger storms and species on the move. Anything saying "less intense", "colder" or "more ice" is a trap.', hint: 'Warmer, wetter, wilder.' });
}

/* ============================================================ L5 ENERGY */
function genTransfer() {
  const k = pick(Object.keys(TRANSFER)), ex = pick(TRANSFER[k].ex);
  return mcq({ cat: 'T', q: `Which method of heat transfer is this?<br><i>${ex}</i>`, right: k, wrong: Object.keys(TRANSFER).filter(x => x !== k),
    why: Object.keys(TRANSFER).map(x => `&bull; <b>${x}</b>: ${TRANSFER[x].d}`).join('<br>'), hint: 'Touching = conduction. Moving fluid = convection. Through space/air with no contact = radiation.' });
}
function genTransferDef() {
  const k = pick(Object.keys(TRANSFER));
  return mcq({ cat: 'K', q: `Which statement describes <b>${k.toLowerCase()}</b>?`, right: TRANSFER[k].d, wrong: Object.keys(TRANSFER).filter(x => x !== k).map(x => TRANSFER[x].d).concat(['Energy is destroyed as it moves from cold to hot.']),
    why: `<b>${k}</b>: ${TRANSFER[k].d}<br>Example: ${TRANSFER[k].ex[0]}.`, hint: 'Conduction = contact. Convection = currents. Radiation = rays.' });
}
const genTransferMulti = () => {
  const items = sample(Object.keys(TRANSFER).flatMap(k => TRANSFER[k].ex.map(e => [e, k])), 4);
  return { cat: 'T', type: 'multi', q: 'Name the method of heat transfer for each.', parts: items.map(it => ({ label: it[0], choices: ['Radiation', 'Conduction', 'Convection'], a: ['Radiation', 'Conduction', 'Convection'].indexOf(it[1]) })),
    why: items.map(it => `&bull; ${it[0]} &rarr; <b>${it[1]}</b>`).join('<br>'), hint: 'Touching = conduction. Moving fluid = convection. Rays = radiation.' };
};
const genFeedback = () => bucket(FEEDBACK, ['Positive', 'Negative'], s => `Is this a <b>positive</b> or <b>negative</b> feedback loop?<br><i>${s}</i>`,
  '<b>Positive</b> = amplifies the change (bigger and bigger). <b>Negative</b> = pushes back toward equilibrium (checks and balances).', 'Does the loop make the change bigger, or cancel it out?', 'T');
const genOpenClosed = () => bucket(OPEN_CLOSED, ['Open system', 'Closed system'], s => `Open or closed system?<br><i>${s}</i>`,
  '<b>Open</b>: energy AND matter cross the boundary. <b>Closed</b>: only energy crosses. Earth\'s boundary is the atmosphere.', 'Is matter getting in or out?');
const ENERGY_FACTS = [
  ['Where does all the energy in Earth\'s climate system start?', 'As electromagnetic radiation from the Sun', ['In Earth\'s core', 'In the oceans', 'From the Moon'], 'Sunlight drives wind, rain, ocean currents, fog and snow.'],
  ['What is Earth\'s climate system\'s boundary?', 'The atmosphere', ['The ocean floor', 'The Moon\'s orbit', 'The equator'], 'Energy crosses the atmosphere; matter stays inside.'],
  ['What is a feedback loop?', 'A process where part of a system\'s output is fed back into the input', ['A loop of wind around the equator', 'A type of satellite orbit', 'A circle of ocean current'], 'Feedback loops can be positive (amplify) or negative (balance).'],
  ['How does air near the ground get heated by conduction?', 'Air molecules collide with warm land and water', ['Sunlight passes through the air', 'Warm air sinks', 'Clouds block the Sun'], 'Contact = conduction.'],
  ['What happens to warm air near the ground?', 'It expands and rises, while cooler air sinks to replace it', ['It sinks into the ground', 'It stays still', 'It turns into water'], 'That\'s <b>convection</b>, and it drives weather systems.'],
  ['Why does a closed system need to cycle matter?', 'No new matter can enter, so it has to be reused', ['Matter keeps escaping into space', 'Energy can\'t enter', 'Matter is created by the Sun'], 'That\'s why carbon and nitrogen cycle (Lesson 6).']
];
function genEnergyFact() { const f = pick(ENERGY_FACTS); return mcq({ cat: 'K', q: f[0], right: f[1], wrong: f[2], why: f[3], hint: 'Think: closed system, energy from the Sun.' }); }
const ICE_LOOP = ['Temperatures rise', 'Ice and snow melt', 'Less white surface, so albedo drops', 'More sunlight is absorbed', 'Temperatures rise even more'];
const genIceLoop = () => genOrder(ICE_LOOP, 'Put this <b>positive feedback loop</b> (ice-albedo) in order.', 'Each step makes the next one bigger &mdash; that\'s what makes it <b>positive</b>.');

/* ============================================================ L6 CYCLES */
function genCarbonStore() {
  const v = rnd(4);
  if (v === 0) return mcq({ cat: 'K', q: 'Which carbon store holds the <b>most</b> carbon?', right: CARBON_STORES[0].n, wrong: CARBON_STORES.slice(1, 4).map(x => x.n),
    why: 'Largest &rarr; smallest: ' + CARBON_STORES.map(x => x.n).join(' &rarr; ') + '.', hint: 'Rock lasts the longest and holds the most.' });
  if (v === 1) return mcq({ cat: 'K', q: 'Which carbon store holds the <b>least</b> carbon?', right: 'Atmosphere', wrong: CARBON_STORES.slice(0, 3).map(x => x.n),
    why: 'The atmosphere holds about 750 gigatonnes &mdash; the smallest store. Small changes there have a big effect on climate!', hint: 'Surprisingly, it\'s the one we worry about most.' });
  if (v === 2) { const s = pick(CARBON_STORES); return mcq({ cat: 'K', q: `How long does carbon stay in <b>${s.n.toLowerCase()}</b>?`, right: s.t, wrong: CARBON_STORES.filter(x => x !== s).map(x => x.t).slice(0, 3),
    why: CARBON_STORES.map(x => `&bull; <b>${x.n}</b>: ${x.t}`).join('<br>'), hint: 'Rocks and fossil fuels = super long. Living things = short.' }); }
  return Object.assign(genOrder(CARBON_STORES.map(x => x.n), 'Order these carbon stores from <b>most</b> carbon to <b>least</b>.', 'Amounts (gigatonnes): ' + CARBON_STORES.map(x => `${x.n} ${x.amt}`).join('; ') + '.'), { cat: 'K' });
}
function genFixation() {
  const f = pick(FIXATION), v = rnd(2);
  if (v) return mcq({ cat: 'K', q: `Which method of nitrogen fixation is this?<br><i>"${f[1]}"</i>`, right: f[0], wrong: FIXATION.filter(x => x !== f).map(x => x[0]).concat(['Photosynthesis']),
    why: FIXATION.map(x => `&bull; <b>${x[0]}</b>: ${x[1]}`).join('<br>'), hint: 'Two are natural, one is human-made.' });
  return mcq({ cat: 'K', q: 'Which of these is <b>NOT</b> a method of nitrogen fixation?', right: pick(['Photosynthesis', 'Burning fossil fuels', 'Ocean currents', 'Volcanic eruptions']), wrong: FIXATION.map(x => x[0]),
    why: 'The 3 methods: <b>lightning, soil bacteria, the Haber-Bosch process</b>.', hint: 'Lightning, bacteria, factory.' });
}
const N_FACTS = [
  ['About how much of the atmosphere is nitrogen gas (N<sub>2</sub>)?', 'Almost 80%', ['About 21%', 'About 1%', 'About 50%'], 'N<sub>2</sub> is stable and non-reactive, so living things can\'t use it directly.'],
  ['What forms must nitrogen be converted into before plants can use it?', 'Ammonium (NH<sub>4</sub><sup>+</sup>) or nitrate (NO<sub>3</sub><sup>&minus;</sup>)', ['Nitrogen gas (N<sub>2</sub>)', 'Carbon dioxide', 'Glucose'], 'That conversion is called <b>nitrogen fixation</b>.'],
  ['What does the Haber-Bosch process make?', 'Ammonia (NH<sub>3</sub>) for fertilizer', ['Carbon dioxide for plants', 'Oxygen for animals', 'Methane for fuel'], 'Humans make over 100 million tonnes of nitrogen fertilizer this way each year.'],
  ['Besides algal blooms, how else does ammonia fertilizer affect climate?', 'It reacts in the air to form smog and nitrous oxide (a greenhouse gas)', ['It absorbs CO<sub>2</sub>', 'It makes ozone', 'It cools the oceans'], 'N<sub>2</sub>O drives further climate change.'],
  ['What is a biogeochemical cycle?', 'A process that exchanges matter and energy between the living and non-living environment', ['A bicycle powered by chemicals', 'A weather pattern', 'A type of rock layer'], 'Bio = living, geo = Earth, chemical = matter.'],
  ['What are "stores" or "reservoirs" in a cycle?', 'Places where matter is stored for a long time', ['Shops that sell fertilizer', 'Clouds', 'Places where energy is destroyed'], 'E.g. rocks, oceans, fossil fuels, vegetation, atmosphere.'],
  ['How do humans change the carbon cycle most?', 'Burning fossil fuels adds carbon to the atmosphere', ['Breathing out oxygen', 'Planting gardens', 'Drinking water'], 'This moves carbon from a long-term store into the atmosphere.'],
  ['Why is melting permafrost a concern?', 'Frozen organic matter decays and releases CO<sub>2</sub> and methane', ['It makes oceans saltier', 'It cools the Arctic', 'It absorbs carbon'], 'This can trigger a positive feedback loop.']
];
function genNFact() { const f = pick(N_FACTS); return mcq({ cat: 'K', q: f[0], right: f[1], wrong: f[2], why: f[3], hint: 'Think about what the cycle moves.' }); }
const genAlgaeOrder = () => genOrder(ALGAE_STEPS, 'Fertilizer runoff: put the steps in order.', 'This is how the nitrogen cycle disruption creates <b>dead zones</b> (like in Lake Erie).');
const genWhichCycle = () => bucket(WHICH_CYCLE, ['Carbon cycle', 'Nitrogen cycle'], s => `Which cycle does this mainly involve?<br><i>${s}</i>`,
  'Carbon: fossil fuels, trees, photosynthesis, respiration, permafrost. Nitrogen: fixation, fertilizer, lightning, soil bacteria.', 'Fertilizer = nitrogen.');

/* ============================================================ L7 PAST CLIMATES */
const PALEO_KEYS = Object.keys(PALEO);
function genPaleo() {
  const k = pick(PALEO_KEYS), c = pick(PALEO[k].clues);
  return mcq({ cat: 'K', q: `Which method of studying past climates is this?<br><i>"${c}"</i>`, right: k, wrong: PALEO_KEYS.filter(x => x !== k),
    why: PALEO_KEYS.map(x => `&bull; <b>${x}</b> &mdash; goes back ${PALEO[x].back}`).join('<br>'), hint: 'Rings, bubbles, layers, remains.' });
}
function genPaleoBack() {
  const v = rnd(3);
  if (v === 0) return mcq({ cat: 'T', q: 'Which method can tell us about climates from <b>millions</b> of years ago?', right: 'Sedimentary rock', wrong: ['Tree rings', 'Ice cores', 'Weather satellites'],
    why: 'Sedimentary rock (and fossils) go back millions of years. Ice cores: a few hundred thousand. Tree rings: a few thousand.', hint: 'Rock layers build up slowly.' });
  if (v === 1) return mcq({ cat: 'T', q: 'Why can\'t <b>tree rings</b> tell us about climate 100 000 years ago?', right: 'The oldest trees are only 2000&ndash;4000 years old', wrong: ['Trees don\'t grow rings in cold years', 'Tree rings only show temperature, not rain', 'Scientists aren\'t allowed to study trees'],
    why: 'Tree rings are limited by the age of the oldest trees (and we don\'t want to cut those down!).', hint: 'How old can a tree get?' });
  return mcq({ cat: 'T', q: 'Which method is best for measuring <b>greenhouse gas levels</b> from 300 000 years ago?', right: 'Ice cores', wrong: ['Tree rings', 'Fossils', 'Climate models'],
    why: '<b>Ice cores</b> trap tiny air bubbles &mdash; real samples of the ancient atmosphere &mdash; going back hundreds of thousands of years.', hint: 'Bubbles of old air.' });
}
function genTreeRing() {
  const widths = Array.from({ length: 9 }, () => 4 + rnd(5));
  let i = 1 + rnd(3), j = 5 + rnd(3); widths[i] = 2.5; widths[j] = 16;
  if (Math.random() < .5) { widths[i] = 16; widths[j] = 2.5; }
  const L = shuffle(['A', 'B']), marks = {}; marks[i] = L[0]; marks[j] = L[1];
  const wide = widths[i] > widths[j] ? i : j, narrow = wide === i ? j : i, askWet = Math.random() < .5;
  const tgt = askWet ? marks[wide] : marks[narrow];
  return mcq({ cat: 'A', q: `This is a cross-section of a tree trunk. Which ring grew in a <b>${askWet ? 'cooler, wetter' : 'hotter, drier'}</b> year?${treeRings(widths, marks)}`,
    right: 'Ring ' + tgt, wrong: ['Ring ' + (tgt === 'A' ? 'B' : 'A'), 'You can\'t tell from tree rings'],
    why: `A <b>wider</b> ring means a cooler, wetter year (more growth). Ring <b>${marks[wide]}</b> is wide; ring <b>${marks[narrow]}</b> is narrow.`, hint: 'Wide ring = good growing year = cooler and wetter.' });
}
function genIceCoreFact() {
  const f = pick([
    ['What do the <b>air bubbles</b> trapped in ice cores tell scientists?', 'The concentration of greenhouse gases in the past atmosphere'],
    ['What do <b>ash, dust, pollen and salts</b> in ice cores reveal?', 'Volcanic eruptions, meteorites, forest fires and vegetation'],
    ['What does the <b>crystal structure</b> of ice (snow, hail, glacier ice) tell us?', 'Clues about humidity and temperature'],
    ['Why are <b>deeper</b> ice core samples useful?', 'They are older, so they show older climates']]);
  return mcq({ cat: 'K', q: f[0], right: f[1], wrong: ['How fast trees grew', 'What fish ate in the ocean', 'The number of satellites in orbit', 'The age of the oldest trees'].sort(() => Math.random() - .5).slice(0, 3),
    why: 'Ice cores are one of the most important methods we have for learning about past climates.', hint: 'Ice traps things from the air.' });
}

/* ============================================================ L8 MONITORING */
function genSatellite() {
  const s = pick(SATELLITES);
  return mcq({ cat: 'K', q: `Which type of weather satellite is this?<br><i>"${s[1]}"</i>`, right: s[0], wrong: SATELLITES.filter(x => x !== s).map(x => x[0]).concat(['Lunar orbiting']),
    why: SATELLITES.map(x => `&bull; <b>${x[0]}</b>: ${x[1]}`).join('<br>') + '<br>Geo = Earth, stationary = not moving (relative to the surface).', hint: 'Geo-stationary = stays still over Earth.' });
}
function genEOS() {
  const e = pick(EOS);
  if (Math.random() < .5) return mcq({ cat: 'K', q: `Which EOS satellite measures <b>${e[1].toLowerCase()}</b>?`, right: e[0], wrong: EOS.filter(x => x !== e).map(x => x[0]),
    why: EOS.map(x => `&bull; <b>${x[0]}</b>: ${x[1]}`).join('<br>'), hint: 'Aqua = water. Aura = air chemistry. QuickSCAT = wind. Terra = Earth\'s heat.' });
  return mcq({ cat: 'K', q: `What does the <b>${e[0]}</b> satellite measure?`, right: e[1], wrong: EOS.filter(x => x !== e).map(x => x[1]),
    why: EOS.map(x => `&bull; <b>${x[0]}</b>: ${x[1]}`).join('<br>'), hint: 'Aqua = water. Aura = air chemistry. QuickSCAT = wind. Terra = Earth\'s heat.' });
}
const MON_FACTS = [
  ['Climate models are used to&hellip;', 'predict the climate of the future', ['change the current climate', 'predict tomorrow\'s weather', 'study bacteria'], 'They analyze climate data to project future climate.'],
  ['What is a climate model?', 'A mathematical or computer program that describes, simulates and predicts climate', ['A small plastic globe', 'A weather balloon', 'A type of satellite'], 'The complex ones are called <b>general circulation models (GCMs)</b>.'],
  ['Which data is entered into climate models?', 'Global temperatures, polar ice cover and CO<sub>2</sub> levels', ['Tree ring colours only', 'Population of cities', 'Stock market prices'], 'Real measurements feed the model.'],
  ['Which countries launched the Earth Observing System (EOS)?', 'Canada, the United States and Japan', ['Only China', 'France and Italy', 'Brazil and Mexico'], 'By 2008, more than 20 EOS satellites had been launched.'],
  ['What is monitoring?', 'Repeatedly measuring and observing conditions and tracking changes', ['Measuring something only once', 'Changing the weather', 'Guessing future climate'], 'Scientists use radar and satellites to monitor climate.'],
  ['Since when have weather satellites measured climate changes for the whole planet?', '1978', ['1878', '2020', '1700'], 'Two types: geostationary and polar orbiting.'],
  ['What is a GCM?', 'A general circulation model: a complex program using math to describe the atmosphere', ['A greenhouse gas', 'A glacier core measurement', 'A geostationary camera'], 'GCM = General Circulation Model.']
];
function genMonFact() { const f = pick(MON_FACTS); return mcq({ cat: 'K', q: f[0], right: f[1], wrong: f[2], why: f[3], hint: 'Monitor = watch. Model = predict.' }); }

/* ============================================================ GRAPH SKILLS */
const CO2_QS = [
  ['What two things does this graph compare?', 'Carbon dioxide levels and temperature change', ['Rainfall and temperature', 'Sea level and ice', 'Carbon dioxide and oxygen'], 'Pink = CO<sub>2</sub> (ppm, left axis). Blue = temperature change (&deg;C, right axis).'],
  ['What time period does the graph cover?', 'The past 400 000 years', ['The past 400 years', 'The past 40 years', 'The next 400 000 years'], '"Years before present" from 400 000 to 0 (today).'],
  ['According to the graph, when CO<sub>2</sub> rises, temperature&hellip;', 'rises too', ['falls', 'stays the same', 'changes randomly'], 'The two lines rise and fall <b>together</b> &mdash; more greenhouse gas, more trapped heat.'],
  ['About how far apart are the big peaks (warm periods)?', 'About 100 000 years', ['About 10 years', 'About 1000 years', 'About 1 000 000 years'], 'Peaks near 325 000, 240 000, 130 000 years ago and today &mdash; roughly every 100 000 years (ice ages in between).'],
  ['What is roughly the highest CO<sub>2</sub> level shown on the graph?', 'About 300 ppm', ['About 180 ppm', 'About 500 ppm', 'About 1000 ppm'], 'Natural peaks never go above about 300 ppm in 400 000 years.'],
  ['What is roughly the lowest CO<sub>2</sub> level on the graph?', 'About 180 ppm', ['About 300 ppm', 'About 0 ppm', 'About 400 ppm'], 'The lows (ice ages) are around 180 ppm.'],
  ['How did scientists most likely collect this data?', 'Air bubbles trapped in ice cores', ['Tree rings', 'Weather satellites', 'Thermometers since 400 000 years ago'], 'Only ice cores cover hundreds of thousands of years AND capture old air.'],
  ['Today CO<sub>2</sub> is over 400 ppm. How does that compare with this graph?', 'It is higher than at any time in the past 400 000 years', ['It is about average', 'It is lower than during the ice ages', 'It is exactly the same as the last peak'], 'That\'s why today\'s rise is a cause for concern.'],
  ['Based on the pattern, if CO<sub>2</sub> keeps rising, temperature will most likely&hellip;', 'keep rising', ['drop into an ice age', 'stay exactly the same', 'stop being measured'], 'CO<sub>2</sub> and temperature move together.'],
  ['What does "0" on the bottom axis mean?', 'Today (the present)', ['400 000 years ago', 'The year 0 AD', 'Zero degrees'], '"Years before present" &mdash; 0 = now.'],
  ['What does "ppm" mean on the CO<sub>2</sub> axis?', 'Parts per million', ['Pounds per metre', 'Particles per minute', 'Percent per month'], 'Parts per million: how many CO<sub>2</sub> molecules in every million air molecules.']
];
function genCO2Graph() { const f = pick(CO2_QS); return mcq({ cat: 'A', q: `${co2Chart(/today/i.test(f[0]))}${f[0]}`, right: f[1], wrong: f[2], why: f[3], hint: 'Read the title and both axis labels first.' }); }

const CLIM_TYPES = [
  { n: 'Cold winters, warm summers (like southern Ontario)', mean: 8, amp: 14, south: false, p: () => 60 + rnd(40) },
  { n: 'Mild, wet winters (like Vancouver)', mean: 11, amp: 7, south: false, p: m => Math.round(40 + 120 * (Math.cos((m) / 12 * 2 * Math.PI) + 1) / 2 + rnd(20)) },
  { n: 'Hot and wet all year (tropical rainforest)', mean: 27, amp: 1, south: false, p: () => 160 + rnd(80) },
  { n: 'Hot and very dry (desert)', mean: 24, amp: 9, south: false, p: () => rnd(14) },
  { n: 'Very cold most of the year (Arctic)', mean: -13, amp: 17, south: false, p: () => 8 + rnd(25) },
  { n: 'Warm summers in January (southern hemisphere)', mean: 16, amp: 7, south: true, p: () => 40 + rnd(80) }
];
function makeClimData(type) {
  const t = [], p = [];
  for (let m = 0; m < 12; m++) {
    const phase = type.south ? Math.cos(m / 12 * 2 * Math.PI) : -Math.cos((m) / 12 * 2 * Math.PI);  /* NH: min Jan, max Jul */
    t.push(Math.round(type.mean + type.amp * phase + (rnd(3) - 1)));
    p.push(Math.min(245, type.p(m)));
  }
  /* make max and min unique */
  const mx = Math.max(...t), mn = Math.min(...t);
  let fx = false, fn = false;
  for (let m = 0; m < 12; m++) { if (t[m] === mx) { if (fx) t[m] -= 1; fx = true; } }
  for (let m = 0; m < 12; m++) { if (t[m] === mn) { if (fn) t[m] += 1; fn = true; } }
  const pm = Math.max(...p); let fp = false;
  for (let m = 0; m < 12; m++) { if (p[m] === pm) { if (fp) p[m] -= 3; fp = true; } }
  return { t, p };
}
function genClimatograph() {
  const type = pick(CLIM_TYPES), d = makeClimData(type), g = climatograph(d), v = rnd(6);
  const iMax = d.t.indexOf(Math.max(...d.t)), iMin = d.t.indexOf(Math.min(...d.t)), iWet = d.p.indexOf(Math.max(...d.p));
  const others = i => sample(MONTHS.filter((_, k) => k !== i), 3);
  if (v === 0) return mcq({ cat: 'A', q: `${g}Which month is the <b>warmest</b>?`, right: MONTHS[iMax], wrong: others(iMax), why: `The temperature <b>line</b> is highest in <b>${MONTHS[iMax]}</b> (${d.t[iMax]}&deg;C).`, hint: 'Temperature is the line. Find its highest point.' });
  if (v === 1) return mcq({ cat: 'A', q: `${g}Which month gets the <b>most precipitation</b>?`, right: MONTHS[iWet], wrong: others(iWet), why: `The tallest <b>bar</b> is <b>${MONTHS[iWet]}</b> (about ${d.p[iWet]} mm).`, hint: 'Precipitation is the bars. Find the tallest.' });
  if (v === 2) return { cat: 'A', type: 'number', q: `${g}What is the <b>temperature range</b> (warmest month minus coldest month) in &deg;C?<div class="dimline">Warmest: ${d.t[iMax]}&deg;C &middot; coldest: ${d.t[iMin]}&deg;C</div>`,
    a: d.t[iMax] - d.t[iMin], placeholder: '&deg;C', why: `${d.t[iMax]} &minus; (${d.t[iMin]}) = <b>${d.t[iMax] - d.t[iMin]}&deg;C</b>.`, hint: 'Subtract the coldest from the warmest. Minus a negative = plus!' };
  if (v === 3) return mcq({ cat: 'A', q: `${g}Which climate best matches this climatograph?`, right: type.n, wrong: sample(CLIM_TYPES.filter(x => x !== type), 3).map(x => x.n),
    why: `Look at the line (temperature) and bars (precipitation) together. This one is: <b>${type.n}</b>.`, hint: 'Is it hot or cold? Wet or dry? When is it warmest?' });
  if (v === 4) return genClimKey(g);
  return mcq({ cat: 'A', q: `${g}In which <b>hemisphere</b> is this place most likely?`, right: type.south ? 'Southern hemisphere' : 'Northern hemisphere', wrong: [type.south ? 'Northern hemisphere' : 'Southern hemisphere'],
    why: type.south ? 'It\'s warmest around <b>December&ndash;February</b>, so summer is in January &rarr; southern hemisphere.' : 'It\'s warmest around <b>June&ndash;August</b> &rarr; northern hemisphere (like Canada).', hint: 'When is summer?' });
}
function genClimKey(g) {
  const bars = Math.random() < .5;
  return mcq({ cat: 'K', q: `${g}On a climatograph, what do the <b>${bars ? 'bars' : 'line'}</b> show?`, right: bars ? 'Monthly average precipitation' : 'Monthly average temperature',
    wrong: [bars ? 'Monthly average temperature' : 'Monthly average precipitation', 'Daily wind speed', 'Yearly CO<sub>2</sub> levels'],
    why: 'Climatograph: <b>line = temperature</b>, <b>bars = precipitation</b> (monthly averages).', hint: 'Rain falls in "bars" into a bucket.' });
}
