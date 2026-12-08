/* ============================================================
   MONSTER CLIMATE — hand-written questions
   Part A: the 16 multiple-choice questions from the Climate Change practice/mock test.
   Written: the mock test's Thinking / Application / Communication questions + more in the same style.
   pool: T4 (Thinking, 4 marks) · C4 / C2 (Communication) · G (graph application)
   ============================================================ */
const PT = (topic, q, choices, a, why, hint, keep) => ({ topic, cat: 'K', type: 'mc', q, choices, a, why, hint, fixed: true, keep: !!keep, pt: true });

const STATIC_BANK = [
PT('weather', 'Which of the following statements about <b>weather</b> is TRUE?', ['it describes atmospheric conditions at a specific place and a specific time', 'it describes global conditions at a specific point in time', 'it describes atmospheric conditions over a long period of time', 'it describes overall trends in atmospheric conditions'], 0,
  'Weather = <b>specific place, specific time</b>. "Long period" and "overall trends" describe <b>climate</b>.', 'Short and local, or long and big?'),
PT('natural', 'The <b>hydrosphere</b> is', ['the layer of gas that surrounds the Earth', 'the layer of rock that surrounds the Earth', 'the layer of water that surrounds the Earth', 'the core inside the Earth'], 2,
  '<b>Hydro = water.</b> Gas = atmosphere. Rock = lithosphere.', 'Hydro&hellip; like hydrant.'),
PT('natural', 'The increases and decreases in the amount of <b>energy produced by the Sun</b> (over time) are referred to as', ['the seasons', 'solar cycles', 'solar winds', 'day and night'], 1,
  '<b>Solar cycles</b> &mdash; more energy makes Earth warmer.', 'Solar = Sun. Cycles = up and down.'),
PT('natural', 'Earth\'s <b>curved surface</b> receives different amounts of energy from the Sun. This explains why the Earth has', ['different seasons', 'day and night', 'increased temperatures near the equator', 'different amounts of ozone in the atmosphere'], 2,
  'Sunlight hits the equator directly and spreads out near the poles, so the <b>equator is warmer</b>. Seasons come from the <b>tilt</b>, not the curve.', 'Curve = where on Earth, not when.'),
PT('natural', 'Earth\'s axis of rotation is currently tilted by roughly 23.5&deg;. This is called', ['precession', 'obliquity', 'eccentricity', 'parallax'], 1,
  '<b>Obliquity</b> = the tilt. Precession = wobble. Eccentricity = orbit shape.', 'Oblique = slanted.'),
PT('natural', 'Earth\'s rotation on its axis has a slight <b>wobble</b> with a period of roughly 26 000 years. This is called:', ['horizon', 'precession', 'eccentricity', 'orion'], 1,
  '<b>Precession</b> &mdash; like a spinning top about to fall over.', 'Wobble = precession.'),
PT('natural', '<b>Albedo</b> is', ['how much solar radiation is absorbed by a surface', 'an instrument to measure humidity', 'higher for ice than water', 'the absorption of CO<sub>2</sub>'], 2,
  'Albedo is how much radiation is <b>reflected</b> (not absorbed). Ice reflects 80&ndash;90%, water about 7%, so albedo is <b>higher for ice than water</b>.', 'Careful: albedo is about reflecting.'),
PT('greenhouse', 'A <b>carbon sink</b> is', ['something that removes and stores CO<sub>2</sub> from the atmosphere', 'something that adds CO<sub>2</sub> to the atmosphere', 'something that produces CO<sub>2</sub>', 'something that removes glucose from the atmosphere'], 0,
  'A sink <b>takes in</b> and stores CO<sub>2</sub> &mdash; like trees, phytoplankton and algae.', 'A sink drains things away.'),
PT('natural', 'Land masses located closer to oceans experience', ['longer summers', 'increased precipitation', 'more extreme seasonal temperature changes', 'longer days and shorter nights'], 1,
  'Oceans add moisture to the air, so coastal land gets <b>more precipitation</b>. Oceans also make temperatures <b>less</b> extreme (heat sink), so c is backwards.', 'Water nearby means&hellip;'),
PT('monitor', '<b>Climate models</b> are used to&hellip;', ['change the current climate', 'predict the climate of the future', 'predict weather', 'study bacteria'], 1,
  'Climate models <b>predict future climate</b>. Weather forecasts are short-term.', 'Models predict, long-term.'),
PT('greenhouse', 'Which of the following is a <b>greenhouse gas</b>?', ['argon', 'methane', 'helium', 'nitrogen'], 1,
  '<b>Methane (CH<sub>4</sub>)</b>. The 5 GHGs: water vapour, CO<sub>2</sub>, methane, nitrous oxide, halocarbons.', 'Cows burp it.'),
PT('greenhouse', 'When <b>carbon dioxide levels</b> in the atmosphere increase,', ['the temperature goes down', 'the temperature goes up', 'the temperature does not change', 'the nitrogen levels in the atmosphere decrease'], 1,
  'More CO<sub>2</sub> traps more heat &rarr; <b>temperature goes up</b>. The 400 000-year graph shows them rising together.', 'GHG = blanket.'),
PT('greenhouse', 'Which of the following <b>human activities</b> produces significant greenhouse gases?', ['planting trees', 'driving cars', 'riding bicycles', 'walking'], 1,
  'Cars burn gasoline &rarr; CO<sub>2</sub> and N<sub>2</sub>O.', 'Which one burns fuel?'),
PT('effects', 'Which of the following is an <b>effect of climate change</b>?', ['animals are forced to change their migration patterns', 'storms are becoming less intense', 'ocean temperatures are decreasing', 'more land ice is forming'], 0,
  'Migrating animals must change their timing and routes. The others are the opposite of what\'s happening.', 'Three of these are backwards.'),
PT('effects', 'Death of coral due to increasing ocean temperatures is called', ['coral bleaching', 'coral trimming', 'coral darkening', 'coral burning'], 0,
  '<b>Coral bleaching</b> &mdash; warm water kills the algae that coral depends on.', 'The coral turns white.'),
PT('energy', 'Which method of heat transfer is responsible for the transfer of energy from the <b>Sun to the Earth</b>?', ['convection', 'conduction', 'radiation', 'all of the above'], 2,
  '<b>Radiation</b> needs no matter, so it travels through the vacuum of space. Conduction needs contact and convection needs a liquid or gas.', 'Space is empty.', true),

/* ============================================================
   WRITTEN — self-marked. "Marks:" = suggested breakdown based on the mark value.
   ============================================================ */
{ topic: 'written', pool: 'T4', pt: true, cat: 'T', type: 'open', marks: 4,
  q: 'Describe <b>two methods</b> of studying past climates. <span class="dimline">(T-4 &middot; practice test)</span>',
  model: 'Ice cores are long cylinders of ice drilled out of glaciers and polar ice. Trapped air bubbles show how much greenhouse gas was in the atmosphere, and dust, ash and pollen show volcanic eruptions, fires and vegetation. Deeper ice is older, so ice cores show climates from the past few hundred thousand years. Tree rings are layers of growth inside a tree trunk. A wider ring shows a cooler, wetter year, and rings can also show droughts, floods and fires, but only for a few thousand years.',
  why: '<b>Marks:</b> 1 for naming each method &middot; 1 for explaining what each tells us. Other good choices: sedimentary rock (millions of years) or fossils.' },
{ topic: 'written', pool: 'T4', pt: true, cat: 'T', type: 'open', marks: 4,
  q: 'Describe one example of a <b>positive</b> and one example of a <b>negative feedback loop</b>. You may draw a diagram. <span class="dimline">(T-4 &middot; practice test)</span>',
  model: 'Positive: as temperatures rise, ice and snow melt. With less white surface, Earth\'s albedo drops, so more sunlight is absorbed, which raises temperatures even more and melts more ice. The change keeps getting bigger. Negative: when there is more CO<sub>2</sub> in the air, plants grow faster and absorb more CO<sub>2</sub> for photosynthesis, which lowers CO<sub>2</sub> levels again. The change is reduced, keeping the system in balance.',
  why: '<b>Marks:</b> 2 per loop (the example + showing that it amplifies / reduces the change). Arrows in a circle make a great diagram. Another positive loop: thawing permafrost releases CO<sub>2</sub> and methane.' },
{ topic: 'written', pool: 'T4', cat: 'T', type: 'open', marks: 4,
  q: 'Explain the <b>greenhouse effect</b> and why it is important for life on Earth.',
  model: 'Solar energy enters the atmosphere and Earth\'s surface absorbs some of it, then radiates heat back toward space. Greenhouse gases such as carbon dioxide, methane and water vapour absorb this heat and trap it like a blanket, warming the atmosphere. This is natural and important: without it, Earth would be about 34&deg;C colder and too cold for most life. Humans are adding extra greenhouse gases, which makes the effect stronger and causes warming.',
  why: '<b>Marks:</b> 1 sunlight in / heat radiated out &middot; 1 GHGs trap the heat (name one) &middot; 1 why it matters (34&deg;C colder) &middot; 1 full sentences / human effect.' },
{ topic: 'written', pool: 'T4', cat: 'T', type: 'open', marks: 4,
  q: 'Compare <b>weather</b> and <b>climate</b>. Give an example of each.',
  model: 'Weather is the condition of the atmosphere at a specific place and time, over a short period such as a day. For example, "It is snowing in Toronto today." Climate is the pattern of weather over a long period of time (years) and a large area. For example, "Southern Ontario has cold, snowy winters and warm summers."',
  why: '<b>Marks:</b> 1 definition each &middot; 1 example each.' },
{ topic: 'written', pool: 'T4', cat: 'T', type: 'open', marks: 4,
  q: 'Explain how <b>two parts of the hydrosphere</b> affect Earth\'s climate.',
  model: 'Water is a heat sink: it has a high specific heat capacity, so it absorbs a lot of heat and releases it slowly. This moderates nearby climates, keeping places near Lake Ontario cooler in summer and warmer in winter. Ocean currents carry warm water from the equator toward the poles and cold water back to the tropics, which spreads heat around the planet and regulates global climate.',
  why: '<b>Marks:</b> 1 naming each part &middot; 1 explaining each effect. Other choices: carbon sink (phytoplankton absorb CO<sub>2</sub>) or albedo of ice and snow (reflects 80&ndash;90%).' },
{ topic: 'written', pool: 'T4', cat: 'T', type: 'open', marks: 4,
  q: 'Explain how Earth\'s <b>tilt</b> and <b>orbit</b> affect climate.',
  model: 'Earth\'s axis is tilted about 23.5&deg; (obliquity). When a hemisphere is tilted toward the Sun it has summer, and when it is tilted away it has winter. A larger tilt causes more extreme seasons. The shape of Earth\'s orbit (eccentricity) changes over about 100 000 years, changing how close Earth gets to the Sun. When Earth is closer to the Sun, the climate is warmer.',
  why: '<b>Marks:</b> 2 for tilt (seasons + bigger tilt = more extreme) &middot; 2 for orbit (shape changes + closer = warmer). Bonus: precession, the 26 000-year wobble.' },
{ topic: 'written', pool: 'T4', cat: 'T', type: 'open', marks: 4,
  q: 'What is the difference between an <b>open</b> and a <b>closed system</b>? Explain why Earth\'s climate acts as a closed system.',
  model: 'In an open system, both energy and matter can cross the boundary, like the human body, which takes in food and gives off waste. In a closed system, energy can cross the boundary but matter cannot. Earth\'s climate is a closed system because energy from the Sun enters through the atmosphere and can leave back into space, but almost all the matter on Earth stays on Earth. That is why matter like carbon and nitrogen must be recycled.',
  why: '<b>Marks:</b> 1 open &middot; 1 closed &middot; 1 Earth: energy in/out &middot; 1 Earth: matter stays.' },

{ topic: 'written', pool: 'C4', pt: true, cat: 'C', type: 'open', marks: 4,
  q: 'Describe <b>TWO ways</b> in which human activities are altering the natural <b>nitrogen cycle</b>. Explain how this is impacting climate change. <span class="dimline">(C-4 &middot; practice test)</span>',
  model: 'First, humans use the Haber-Bosch process to fix nitrogen and make ammonia fertilizer &mdash; over 100 million tonnes each year. Soil bacteria use the extra nitrogen and release nitrous oxide (N<sub>2</sub>O), and the ammonia reacts in the air to form smog and N<sub>2</sub>O. N<sub>2</sub>O is a greenhouse gas, so it traps more heat and adds to climate change. Second, vehicles turn nitrogen gas into nitrous oxide in their engines and release it in the exhaust, adding more greenhouse gas. (Extra fertilizer also runs off into lakes, causing algal blooms and dead zones.)',
  why: '<b>Marks:</b> 1 per human activity &middot; 1 naming N<sub>2</sub>O as a greenhouse gas &middot; 1 explaining that it traps heat / adds to warming.' },
{ topic: 'written', pool: 'C4', pt: true, cat: 'C', type: 'open', marks: 4,
  q: 'Describe <b>TWO ways</b> in which climate change is affecting <b>terrestrial ecosystems</b>. <span class="dimline">(C-4 &middot; practice test)</span>',
  model: 'First, migratory animals are being forced to change their migration times and patterns. Birds may migrate earlier, and species that don\'t adapt may find unsuitable conditions and die. Second, plants and animals are moving to higher altitudes and latitudes as it warms. Species that already live in extreme places, like alpine areas, have nowhere left to go and may face extinction.',
  why: '<b>Marks:</b> 2 per effect (what\'s happening + why / result). Other good effects: desertification, habitat loss, turtles hatching mostly female, mosquitoes spreading disease.' },
{ topic: 'written', pool: 'C4', cat: 'C', type: 'open', marks: 4,
  q: 'Describe <b>TWO ways</b> in which climate change is affecting <b>aquatic ecosystems</b>.',
  model: 'First, warming oceans kill the algae that live with coral, so the coral dies too. This is called coral bleaching and it destroys habitat for many species. Second, melting sea ice removes the platform polar bears use to hunt, so they must adapt to new ways of hunting or die. (Others: ocean acidification from absorbed CO<sub>2</sub>, declining krill, stronger storms, rising sea levels.)',
  why: '<b>Marks:</b> 2 per effect (what\'s happening + why / result).' },
{ topic: 'written', pool: 'C4', cat: 'C', type: 'open', marks: 4,
  q: 'Describe <b>TWO human activities</b> that add greenhouse gases to the atmosphere. Name the gas each one adds.',
  model: 'Burning fossil fuels like gasoline, coal and oil releases carbon dioxide, because hydrocarbons react with oxygen to make CO<sub>2</sub>, water and energy. Raising livestock like cows releases methane, because bacteria in their intestines produce methane when they digest plants. Both gases trap heat and add to the greenhouse effect.',
  why: '<b>Marks:</b> 1 per activity &middot; 1 per correct gas. Others: fertilizer &rarr; N<sub>2</sub>O; deforestation &rarr; less CO<sub>2</sub> absorbed; CFCs &rarr; halocarbons.' },
{ topic: 'written', pool: 'C4', cat: 'C', type: 'open', marks: 4,
  q: 'Describe <b>TWO technologies</b> scientists use to monitor or predict climate change.',
  model: 'Weather satellites have measured climate changes across the whole planet since 1978. Geostationary satellites stay above one spot, while polar orbiting satellites pass over the poles and can monitor the whole planet in about 6 hours. EOS satellites like Aura measure greenhouse gases. Climate models are computer programs that use data such as global temperatures, polar ice cover and CO<sub>2</sub> levels to predict how the climate will change in the future.',
  why: '<b>Marks:</b> 1 per technology named &middot; 1 per explanation of what it does.' },
{ topic: 'written', pool: 'C4', cat: 'C', type: 'open', marks: 4,
  q: 'Explain how humans are changing the <b>carbon cycle</b>, and describe a feedback loop this can trigger.',
  model: 'Humans burn fossil fuels, which moves carbon that was stored underground for hundreds of millions of years into the atmosphere as CO<sub>2</sub>. Cutting down forests also means less CO<sub>2</sub> is absorbed. The extra CO<sub>2</sub> traps more heat. This can trigger a positive feedback loop: as the Arctic warms, permafrost melts, and frozen organic matter decays and releases more CO<sub>2</sub> and methane, which causes even more warming and more melting.',
  why: '<b>Marks:</b> 1 human activity &middot; 1 effect on CO<sub>2</sub> in the air &middot; 2 for the feedback loop (steps + why it\'s positive).' },

{ topic: 'written', pool: 'C2', pt: true, cat: 'C', type: 'open', marks: 2,
  q: 'Describe how <b>ONE method of heat transfer</b> moves energy through Earth\'s climate system. <span class="dimline">(C-2 &middot; practice test)</span>',
  model: 'Convection: air near the ground is warmed by the land and water, so it expands and rises, while cooler air sinks to take its place. This movement of air carries thermal energy through the atmosphere and drives weather systems. (Or radiation: energy from the Sun travels through space as electromagnetic radiation and is absorbed by land and water. Or conduction: air molecules touching warm land gain thermal energy.)',
  why: '<b>Marks:</b> 1 naming the method &middot; 1 explaining how it moves energy in the climate system.' },
{ topic: 'written', pool: 'C2', cat: 'C', type: 'open', marks: 2,
  q: 'Explain why <b>melting sea ice</b> speeds up global warming.',
  model: 'Ice and snow reflect 80&ndash;90% of sunlight (high albedo), but dark ocean water reflects only about 7%. When sea ice melts, more sunlight is absorbed instead of reflected, so the ocean warms even more and melts more ice &mdash; a positive feedback loop.',
  why: '<b>Marks:</b> 1 albedo / reflection &middot; 1 more absorbed &rarr; more warming.' },
{ topic: 'written', pool: 'C2', cat: 'C', type: 'open', marks: 2,
  q: 'What is a <b>carbon sink</b>? Give one example.',
  model: 'A carbon sink is something that removes carbon dioxide from the atmosphere and stores it. Trees are a carbon sink because they absorb CO<sub>2</sub> for photosynthesis. (Also phytoplankton and algae in the ocean, and ocean sediments.)',
  why: '<b>Marks:</b> 1 definition &middot; 1 example.' },
{ topic: 'written', pool: 'C2', cat: 'C', type: 'open', marks: 2,
  q: 'How do <b>ocean currents</b> regulate Earth\'s climate?',
  model: 'Ocean currents carry warm water from the equator toward the poles and cold water from the poles back to the tropics. This spreads heat around the planet, balancing out the uneven amount of solar energy that different places receive.',
  why: '<b>Marks:</b> 1 warm to poles / cold to tropics &middot; 1 balances uneven heating.' },
{ topic: 'written', pool: 'C2', cat: 'C', type: 'open', marks: 2,
  q: 'How can a large <b>volcanic eruption</b> affect climate?',
  model: 'A volcanic eruption releases dust and ash into the atmosphere. The dust and ash reflect sunlight back into space, which causes cooling. Eruptions can also reduce precipitation.',
  why: '<b>Marks:</b> 1 dust/ash reflects sunlight &middot; 1 cooling.' },

/* ---------- graph application (the mock test's Part C, with our own chart) ---------- */
{ topic: 'written', pool: 'G', gpart: 'a', pt: true, cat: 'A', type: 'open', marks: 4,
  q: 'Examine the chart.<br>CHART<br><b>a.</b> Describe what the graph is measuring and over what time period. <span class="dimline">(A-4)</span>',
  model: 'The graph measures two things: the amount of carbon dioxide in the atmosphere, in parts per million (left axis, pink line), and the change in temperature in degrees Celsius (right axis, blue line). It covers the past 400 000 years, from 400 000 years ago up to today (0 years before present). This data most likely comes from ice cores.',
  why: '<b>Marks:</b> 1 CO<sub>2</sub> (ppm) &middot; 1 temperature change (&deg;C) &middot; 1 time period (400 000 years to now) &middot; 1 full sentences / units.' },
{ topic: 'written', pool: 'G', gpart: 'b', pt: true, cat: 'A', type: 'open', marks: 3,
  q: 'Examine the chart.<br>CHART<br><b>b.</b> What is significant about the graph? Describe a particular trend or pattern that you think is important. <span class="dimline">(A-3)</span>',
  model: 'The carbon dioxide and temperature lines rise and fall together: when CO<sub>2</sub> is high, temperature is high, and when CO<sub>2</sub> is low, temperature is low. This shows CO<sub>2</sub> is linked to Earth\'s temperature because it is a greenhouse gas. The pattern repeats about every 100 000 years, with warm periods (CO<sub>2</sub> near 300 ppm) and ice ages (near 180 ppm). In 400 000 years, CO<sub>2</sub> never naturally went above about 300 ppm.',
  why: '<b>Marks:</b> 1 the trend (they move together) &middot; 1 why (CO<sub>2</sub> = greenhouse gas) &middot; 1 a specific detail (100 000-year cycles, 180&ndash;300 ppm).' },
{ topic: 'written', pool: 'G', gpart: 'c', pt: true, cat: 'A', type: 'open', marks: 3,
  q: 'Examine the chart.<br>CHART<br><b>c.</b> What is happening to the carbon dioxide levels in the atmosphere <b>today</b> that may be cause for concern? <span class="dimline">(A-3)</span>',
  model: 'Today, carbon dioxide levels are rising very quickly because humans are burning fossil fuels and cutting down forests. CO<sub>2</sub> is now over 400 ppm, which is much higher than at any time in the past 400 000 years (the graph never goes above about 300 ppm). Because CO<sub>2</sub> and temperature rise together, this suggests temperatures will keep rising, causing climate change.',
  why: '<b>Marks:</b> 1 CO<sub>2</sub> rising fast / over 400 ppm &middot; 1 higher than anything on the graph &middot; 1 human cause or link to rising temperature.' }
];

/* ============================================================
   TOPICS
   ============================================================ */
const TOPICS = {
  weather:    { name: 'Climate &amp; Weather',          coach: 'clawdeen',   icon: '&#9925;',   lesson: 'Lesson 1', blurb: 'Weather vs climate, climatographs, global warming vs climate change',
                gens: [genCW, genCW, genCWMulti, genMeasure, genClimateWays, genHumanImpact, genGWCC, genPresentChange, glossFor('weather'), tfFor('weather')] },
  natural:    { name: 'Natural Factors',                coach: 'draculaura', icon: '&#9728;&#65039;', lesson: 'Lesson 2', blurb: 'The Sun, the hydrosphere and the lithosphere',
                gens: [genNatural, genNatural, genNatural, genSphere, genWarmCool, genNatNum, genAlbedo, genRainShadow, genNearOcean, glossFor('natural'), tfFor('natural')] },
  greenhouse: { name: 'Atmosphere &amp; Greenhouse Effect', coach: 'abbey',   icon: '&#127981;', lesson: 'Lesson 3', blurb: 'Wind, the 5 greenhouse gases, human sources',
                gens: [genGHGsource, genGHGsource, genNatHuman, genIsGHG, genGHEorder, genHumanGHG, genHumanGHG, genAtmFacts, genAtmFacts, genHydrocarbon, glossFor('greenhouse'), tfFor('greenhouse')] },
  effects:    { name: 'Effects of Climate Change',      coach: 'lagoona',    icon: '&#128034;', lesson: 'Lesson 4', blurb: 'Land and ocean ecosystems: turtles, coral, krill, storms',
                gens: [genEcoType, genEcoType, genEcoMulti, genEffectFact, genEffectFact, genEffectFact, genIsEffect, glossFor('effects'), tfFor('effects')] },
  energy:     { name: 'Energy Transfer &amp; Feedback',  coach: 'frankie',    icon: '&#9889;',   lesson: 'Lesson 5', blurb: 'Radiation, conduction, convection; open/closed systems; feedback loops',
                gens: [genTransfer, genTransfer, genTransferMulti, genTransferDef, genFeedback, genFeedback, genOpenClosed, genEnergyFact, genIceLoop, glossFor('energy'), tfFor('energy')] },
  cycles:     { name: 'Carbon &amp; Nitrogen Cycles',    coach: 'venus',      icon: '&#9851;&#65039;', lesson: 'Lesson 6', blurb: 'Carbon stores, nitrogen fixation, fertilizer &amp; dead zones',
                gens: [genCarbonStore, genCarbonStore, genFixation, genNFact, genNFact, genAlgaeOrder, genWhichCycle, glossFor('cycles'), tfFor('cycles')] },
  past:       { name: 'Discovering Past Climates',      coach: 'cleo',       icon: '&#129482;', lesson: 'Lesson 7', blurb: 'Tree rings, ice cores, sedimentary rock, fossils',
                gens: [genPaleo, genPaleo, genPaleoBack, genTreeRing, genIceCoreFact, glossFor('past'), tfFor('past')] },
  monitor:    { name: 'Monitoring Climate Change',      coach: 'spectra',    icon: '&#128752;', lesson: 'Lesson 8', blurb: 'Satellites, the EOS, climate models',
                gens: [genSatellite, genEOS, genEOS, genMonFact, genMonFact, glossFor('monitor'), tfFor('monitor')] },
  graphs:     { name: 'Graph Skills',                   coach: 'ghoulia',    icon: '&#128200;', lesson: 'Application', blurb: 'The CO&#8322; vs temperature graph and climatographs',
                gens: [genCO2Graph, genCO2Graph, genClimatograph, genClimatograph] },
  written:    { name: 'Explain It',                     coach: 'spectra',    icon: '&#128172;', lesson: 'Written', blurb: 'Thinking, application &amp; communication answers you mark yourself',
                gens: [] }
};

const COACHES = {
  clawdeen:   { name: 'Clawdeen Wolf',       colour: '#FF8A3D', line: 'Weather is my mood today. Climate is my whole personality.' },
  draculaura: { name: 'Draculaura',          colour: '#FF5FA2', line: 'I avoid the Sun, but I know exactly how it runs the climate.' },
  abbey:      { name: 'Abbey Bominable',     colour: '#9FE7FF', line: 'Greenhouse gases are like a blanket. I prefer it cold, so let\'s learn this.' },
  lagoona:    { name: 'Lagoona Blue',        colour: '#2FE0C8', line: 'Warm oceans are bad news for my coral mates. Let\'s go.' },
  frankie:    { name: 'Frankie Stein',       colour: '#7CF03D', line: 'Energy transfer? I literally run on it. Contact, currents, rays.' },
  venus:      { name: 'Venus McFlytrap',     colour: '#5BD16B', line: 'Plants are carbon sinks. Respect the plants.' },
  cleo:       { name: 'Cleo de Nile',        colour: '#FFD447', line: 'Ancient history is my thing. Rings, cores, rocks, fossils.' },
  spectra:    { name: 'Spectra Vondergeist', colour: '#C48BFF', line: 'I float up with the satellites. Full sentences get the marks.' },
  ghoulia:    { name: 'Ghoulia Yelps',       colour: '#4DC6FF', line: 'Title, axes, units. Then read the trend.' }
};

/* ---- the chart is drawn at runtime ---- */
function withChart(q) { q.q = q.q.replace('CHART', co2Chart(false)); return q; }

/* ---- pull a question from a topic ---- */
function questionFrom(topic) {
  const t = TOPICS[topic];
  const statics = STATIC_BANK.filter(q => q.topic === topic);
  const gens = t ? t.gens : [];
  const useStatic = statics.length && (!gens.length || Math.random() < 0.3);
  const q = useStatic ? JSON.parse(JSON.stringify(pick(statics))) : pick(gens)();
  if (q.type === 'mc' && useStatic && !q.keep) { const r = q.choices[q.a]; q.choices = shuffle(q.choices); q.a = q.choices.indexOf(r); }
  q.topic = topic;
  return q;
}
function randomQuestion(pool) {
  const keys = pool && pool.length ? pool : Object.keys(TOPICS).filter(k => k !== 'written');
  return questionFrom(pick(keys));
}
