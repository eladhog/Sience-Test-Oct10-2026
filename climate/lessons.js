/* ============================================================
   MONSTER CLIMATE — visual lessons (one per teacher lesson)
   ============================================================ */
const C = DC;
function cards(list) {
  return `<div class="cards n${list.length}">` + list.map(c =>
    `<div class="cmpc" style="--cc:${c[3]}"><div class="cmpt">${c[0]}</div><div class="cmpf2">${c[1]}</div><div class="cmpd">${c[2]}</div></div>`).join('') + '</div>';
}
function flow(rows) {
  return '<div class="flow">' + rows.map(r =>
    `<div class="frow" style="--fc:${r[2]}"><div class="fq">${r[0]}</div><div class="fa">${r[1]}</div></div>`).join('') + '</div>';
}
function timeline(steps, colour) {
  return `<div class="tl" style="--tc:${colour || C.cyan}">` + steps.map((s, i) =>
    `<div class="tls"><div class="tln">${i + 1}</div><div class="tlt">${s}</div></div>`).join('') + '</div>';
}
function memo(big, small) { return `<div class="memo"><div class="mbig">${big}</div><div class="msmall">${small}</div></div>`; }
const SAMPLE_CLIM = { t: [-6, -5, 0, 7, 13, 19, 22, 21, 16, 10, 4, -2], p: [62, 55, 60, 70, 75, 72, 80, 78, 75, 65, 75, 65] };
const tbl = rows => `<div class="databox" style="padding:0;overflow:hidden"><table class="dtable sheet">${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<td><b>${c}</b></td>`).join('')}</tr>`).join('')}</table></div>`;

const LESSONS = {

weather: { title: 'Climate &amp; Weather', sub: 'Lesson 1 · the basics', steps: [
  { h: 'Weather vs climate',
    b: 'This is the #1 thing on the practice test. Weather is <b>today</b>; climate is the <b>pattern over years</b>.',
    v: cards([['short &amp; local', 'Weather', 'Conditions of the atmosphere at a <b>specific place</b> and a <b>specific time</b> (a day).', C.cyan],
              ['long &amp; big', 'Climate', 'The <b>pattern</b> of weather over a <b>long time</b> (years) and a <b>large area</b>.', C.pink]]) },
  { h: 'What we measure in the atmosphere',
    b: 'The <b>atmosphere</b> is the layer of gases that surrounds Earth. Weather = measuring these things:',
    v: cards([['&#127777;&#65039;', 'Temperature', '', C.red], ['&#128167;', 'Humidity', 'moisture', C.blue], ['&#127788;&#65039;', 'Wind', 'speed &amp; direction', C.cyan], ['&#9201;&#65039;', 'Air pressure', '', C.purple]]) + cards([['&#9729;&#65039;', 'Cloud cover', '', C.dim], ['&#127783;&#65039;', 'Precipitation', 'rain, snow&hellip;', C.blue]]) },
  { h: 'Climatographs',
    b: 'A graph of a place\'s climate. <b>Line = temperature</b>, <b>bars = precipitation</b> (monthly averages). Memory trick: rain falls into the bars like a bucket.',
    v: climatograph(SAMPLE_CLIM, 'a southern Ontario-style city') },
  { h: '4 ways to describe climate',
    b: '',
    v: flow([['<b>Climatograph</b> &mdash; graph of temperature + precipitation', 'GRAPH', C.red],
             ['<b>Climate zone</b> &mdash; based on temperature, precipitation &amp; plant life', 'ZONE', C.warn],
             ['<b>Ecozone</b> &mdash; similar landforms, soil, plants and animals', 'ECO', C.good],
             ['<b>Biome</b> &mdash; like ecozones, but smaller (e.g. grouped by birds)', 'SMALLER', C.cyan]]) },
  { h: 'Global warming &ne; climate change',
    b: 'Some places may even get <b>cooler</b> &mdash; that\'s why scientists say "climate change".',
    v: cards([['only temperature', 'Global warming', 'The increase in world-wide <b>average temperature</b>.', C.orange],
              ['everything', 'Climate change', 'Changes in temperature, <b>precipitation, winds, humidity and storms</b>.', C.purple]]) },
  { h: 'What\'s different now?',
    b: 'Climate has changed since the dinosaurs &mdash; but <b>today\'s</b> change is driven by <b>human activity</b>. Humans can also change it in positive ways.',
    v: cards([['now', 'Rising average temps', '', C.red], ['now', 'Changing precipitation', '', C.blue], ['now', 'More severe storms', '', C.purple]]) +
       flow([['Planting trees, protecting species, clean energy (hydro, wind)', 'POSITIVE', C.good], ['Mining &amp; fracking, gasoline cars, logging', 'NEGATIVE', C.bad]]) }
] },

natural: { title: 'Natural Factors', sub: 'Lesson 2 · Sun, water, rock', steps: [
  { h: 'Three groups of natural factors',
    b: 'Every natural factor belongs to one of these. Hydro = water, litho = rock.',
    v: cards([['&#9728;&#65039;', 'The Sun', 'solar cycles, curve, tilt, orbit, wobble', C.warn], ['&#127754;', 'Hydrosphere', 'heat sink, carbon sink, currents, albedo', C.blue], ['&#9968;&#65039;', 'Lithosphere', 'altitude, mountains, volcanoes, plates', C.orange]]) },
  { h: 'The Sun: 5 ways',
    b: 'The Sun is a <b>star</b> (92.1% hydrogen, 7.8% helium, 15 million &deg;C core). Its gravity holds the solar system together.',
    v: flow([['<b>Solar cycles</b> &mdash; the Sun\'s energy goes up and down. More energy = warmer', 'ENERGY', C.warn],
             ['<b>Curved surface</b> &mdash; light is spread unevenly; far from the equator = cooler', 'CURVE', C.orange],
             ['<b>Tilt (obliquity)</b> &mdash; toward Sun = summer; bigger tilt = more extreme seasons', 'TILT', C.pink],
             ['<b>Orbit (eccentricity)</b> &mdash; shape changes over 100 000 years; closer = warmer', 'ORBIT', C.purple],
             ['<b>Precession</b> &mdash; a wobble like a spinning top, about 26 000 years', 'WOBBLE', C.cyan]]) },
  { h: 'Tilt = seasons',
    b: 'Practice test: the curve explains why the <b>equator is warmer</b>. The <b>tilt</b> explains the <b>seasons</b>. Don\'t mix them up!',
    v: tiltDiagram() },
  { h: 'Word trick: O-E-P',
    b: '',
    v: cards([['tilt', 'Obliquity', '<b>O</b>blique = slanted. 23.5&deg; today (22.1&ndash;24.5&deg;)', C.pink], ['orbit shape', 'Eccentricity', '<b>E</b>llipse gets stretched. ~100 000 yrs', C.purple], ['wobble', 'Precession', 'A spinning top. ~26 000 yrs', C.cyan]]) },
  { h: 'The hydrosphere: 4 ways',
    b: 'The hydrosphere = <b>all water</b>: oceans, lakes, rivers, ice, underground water and water vapour.',
    v: flow([['<b>Heat sink</b> &mdash; water absorbs lots of heat, so Lake Ontario keeps us cooler in summer and warmer in winter', 'MODERATE', C.blue],
             ['<b>Carbon sink</b> &mdash; phytoplankton and algae absorb CO<sub>2</sub>; sediments trap it &rarr; cools climate', 'ABSORB', C.good],
             ['<b>Ocean currents</b> &mdash; warm water to the poles, cold water to the tropics &rarr; regulate climate', 'MIX', C.cyan],
             ['<b>Albedo</b> &mdash; ice &amp; snow reflect 80&ndash;90%; oceans only 7%', 'REFLECT', C.dim]]) },
  { h: 'Albedo = reflection',
    b: 'Practice-test trap: albedo is how much is <b>reflected</b>, not absorbed. So albedo is <b>higher for ice than water</b>.',
    v: memo('Ice 80&ndash;90% &nbsp;vs&nbsp; Ocean 7%', 'White reflects. Dark absorbs.') },
  { h: 'The lithosphere: 4 ways',
    b: 'The lithosphere is Earth\'s solid outer layer: the crust plus the rigid upper mantle (70&ndash;100 km deep).',
    v: flow([['<b>Altitude</b> &mdash; higher = thinner air that holds less heat = cooler', 'HIGH', C.blue],
             ['<b>Mountains</b> &mdash; change temperature, wind and precipitation (rain shadow)', 'MOUNTAIN', C.orange],
             ['<b>Volcanoes</b> &mdash; dust and ash reflect sunlight = cooling', 'ASH', C.dim],
             ['<b>Tectonic plates</b> &mdash; moving rock changes oceans, continents and currents', 'PLATES', C.purple]]) },
  { h: 'The rain shadow',
    b: 'Warm, moist air rises up the slope facing the wind, cools and falls as <b>rain</b>. The other side gets <b>dry, descending air</b>.',
    v: rainShadow(true, { wet: '&#127783;', dry: '&#127964;' }) }
] },

greenhouse: { title: 'Atmosphere &amp; Greenhouse Effect', sub: 'Lesson 3 · the blanket', steps: [
  { h: 'The atmosphere',
    b: 'It extends about <b>560 km</b> up. Without it, Earth would be about <b>34&deg;C colder</b> and we\'d get much more UV radiation.',
    v: memo('No atmosphere = 34&deg;C colder', 'That\'s the greenhouse effect keeping us alive.') },
  { h: 'Wind',
    b: 'Wind is air moving from <b>high pressure &rarr; low pressure</b>, caused by uneven heating (Earth is curved). When cold air meets warm air, the warm air is pushed up, condenses and rains.',
    v: cards([['zone 1', 'Trade winds', '', C.warn], ['zone 2', 'Prevailing winds', 'move surface ocean currents!', C.cyan], ['zone 3', 'Polar easterlies', '', C.blue]]) },
  { h: 'How the greenhouse effect works',
    b: '',
    v: greenhouseDiagram() + timeline(GHE_STEPS, C.red) },
  { h: 'The 5 greenhouse gases',
    b: 'Memory trick: <b>"Wet Cows Make Nasty Hats"</b> &mdash; Water vapour, CO<sub>2</sub>, Methane, Nitrous oxide, Halocarbons. NOT argon, helium, nitrogen (N<sub>2</sub>) or oxygen.',
    v: tbl([['Gas', 'Natural', 'Human-caused']].concat(GHG.map(g => [`${g.g} (${g.f})`, g.nat.slice(0, 2).join(', '), g.hum.slice(0, 2).join(', ')]))) },
  { h: 'Anthropogenic = caused by humans',
    b: 'It took off with the <b>Industrial Revolution</b> (late 1700s): new machines, transport and factories, all burning fossil fuels.',
    v: flow([['<b>Fossil fuels</b> &mdash; hydrocarbons + O<sub>2</sub> &rarr; H<sub>2</sub>O + <b>CO<sub>2</sub></b> + energy', 'CO&#8322;', C.orange],
             ['<b>Farming</b> &mdash; cow gut bacteria &rarr; <b>methane</b>; fertilizer &rarr; soil bacteria &rarr; <b>N<sub>2</sub>O</b>', 'CH&#8324; N&#8322;O', C.good],
             ['<b>Vehicles</b> &mdash; gasoline &rarr; <b>CO<sub>2</sub></b>; nitrogen in the engine &rarr; <b>N<sub>2</sub>O</b>', 'CO&#8322; N&#8322;O', C.red],
             ['<b>Deforestation</b> &mdash; fewer trees (a carbon sink) to absorb CO<sub>2</sub>', 'LESS SINK', C.dim],
             ['<b>Halocarbons (CFCs)</b> &mdash; refrigerants &amp; aerosols; also destroy the ozone layer', 'CFC', C.purple]]) },
  { h: 'Hydrocarbons in fossil fuels',
    b: 'Count the carbons: <b>Meth 1, Prop 3, But 4, Oct 8</b> (octopus has 8 legs).',
    v: cards(HYDROCARBONS.map((h, i) => [h[0], h[1], '', [C.cyan, C.warn, C.orange, C.pink][i]])) }
] },

effects: { title: 'Effects of Climate Change', sub: 'Lesson 4 · land &amp; water', steps: [
  { h: 'Terrestrial = land',
    b: 'Practice test: "animals forced to change their migration patterns" is an effect of climate change.',
    v: flow([['Migration times &amp; patterns change; birds leave earlier', 'MIGRATE', C.cyan],
             ['Habitat loss: wetlands, polar ice sheets, rainforests', 'HABITAT', C.good],
             ['Species move to higher altitudes/latitudes; alpine species may go extinct', 'MOVE UP', C.purple],
             ['Animals that can\'t adapt may die', 'ADAPT OR DIE', C.bad]]) },
  { h: 'Animals in trouble &mdash; and adapting',
    b: '',
    v: cards([['turtles', 'Warmer sand = female', 'More females than males hatching', C.warn], ['cheetahs', 'Less prey', 'Lower reproduction', C.orange], ['tawny owls', 'More brown', 'Camouflage for longer summers', C.dim], ['pink salmon', '2 weeks earlier', 'Migrate to the ocean sooner', C.pink]]) },
  { h: 'More land effects',
    b: 'Thyme in Europe even makes more <b>phenols</b> (chemical defence against herbivores) in warmer weather.',
    v: flow([['<b>Melting land ice</b> &mdash; lowers albedo and raises sea levels', 'ICE', C.blue],
             ['<b>Desertification</b> &mdash; less habitat, drinking water and farmland', 'DESERT', C.warn],
             ['<b>Flooding</b> &mdash; heavy rain + rising seas; coasts erode', 'FLOOD', C.cyan],
             ['<b>Human health</b> &mdash; mosquitoes spread malaria, dengue, West Nile', 'DISEASE', C.bad]]) },
  { h: 'Aquatic = water',
    b: '',
    v: flow([['<b>Melting sea ice</b> &mdash; less albedo, polar bears lose their hunting platform', 'SEA ICE', C.blue],
             ['<b>New food chains</b> &mdash; warmer oceans &rarr; fewer krill &rarr; whales, seals, penguins must move', 'KRILL', C.pink],
             ['<b>Coral bleaching</b> &mdash; warm water kills the algae coral lives with', 'CORAL', C.warn],
             ['<b>Acidification</b> &mdash; oceans absorb CO<sub>2</sub>; harms shellfish &amp; coral', 'ACID', C.good],
             ['<b>Rising seas</b> &mdash; half from melting glaciers, plus thermal expansion', 'RISE', C.cyan],
             ['<b>Violent storms</b> &mdash; warmer oceans give storms more energy', 'STORMS', C.purple]]) },
  { h: 'Spot the trap',
    b: 'On the test, wrong answers are usually <b>backwards</b>: "storms less intense", "oceans cooling", "more land ice forming". Climate change = warmer, wetter, wilder.',
    v: memo('Warmer &middot; Wetter &middot; Wilder', 'If an answer says colder, calmer or icier &mdash; it\'s a trap.') }
] },

energy: { title: 'Energy Transfer &amp; Feedback Loops', sub: 'Lesson 5 · how heat moves', steps: [
  { h: 'Open vs closed systems',
    b: 'Earth\'s boundary is the <b>atmosphere</b>. Sunlight comes in and heat goes out, but the matter stays.',
    v: cards([['energy + matter', 'Open system', 'Both cross the boundary. Example: your body.', C.orange], ['energy only', 'Closed system', 'Energy crosses, matter doesn\'t. Example: <b>Earth\'s climate</b>.', C.cyan]]) },
  { h: 'Feedback loops',
    b: 'A feedback loop = part of the output is fed back into the input. "Positive" doesn\'t mean good &mdash; it means <b>bigger</b>.',
    v: cards([['amplifies', 'Positive', 'Small changes get bigger and bigger.', C.red], ['balances', 'Negative', 'Slows change down, keeps equilibrium (checks and balances).', C.good]]) },
  { h: 'A positive loop: ice-albedo',
    b: 'This is the go-to example for the written question.',
    v: loop(ICE_LOOP.slice(0, 4), C.red) },
  { h: 'A negative loop: plants &amp; CO<sub>2</sub>',
    b: 'The response pushes the change back down.',
    v: chain(['More CO<sub>2</sub> in the air', 'Plants grow faster', 'Plants absorb more CO<sub>2</sub>', 'CO<sub>2</sub> goes back down'], C.good) },
  { h: '3 ways energy moves',
    b: 'Practice test: energy gets from the Sun to Earth by <b>radiation</b> &mdash; space has no matter.',
    v: cards([['rays', 'Radiation', 'Electromagnetic waves. Needs <b>no matter</b>. Sun &rarr; Earth, campfire &rarr; you.', C.warn],
              ['contact', 'Conduction', '<b>Touching</b> objects, hot &rarr; cold. Pan on a stove, heated car seat.', C.red],
              ['currents', 'Convection', 'Moving molecules in <b>liquids &amp; gases</b> only. Lava lamp, rising warm air.', C.cyan]]) },
  { h: 'All three in the atmosphere',
    b: '',
    v: timeline(['<b>Radiation:</b> land and water absorb sunlight, then re-radiate heat that greenhouse gases absorb', '<b>Conduction:</b> air molecules touching warm land and water gain energy', '<b>Convection:</b> warm air expands and rises, cool air sinks &mdash; this drives weather systems'], C.warn) }
] },

cycles: { title: 'Carbon &amp; Nitrogen Cycles', sub: 'Lesson 6 · recycling matter', steps: [
  { h: 'Why matter cycles',
    b: 'Earth is a <b>closed system</b>, so carbon and nitrogen must be reused. A <b>biogeochemical cycle</b> moves matter between non-living (abiotic) and living (biotic) things. <b>Stores</b> (reservoirs) hold matter for a long time.',
    v: memo('Closed system = recycle everything', 'Humans disrupting the carbon &amp; nitrogen cycles is a cause of recent climate change.') },
  { h: 'Carbon stores (biggest &rarr; smallest)',
    b: 'The <b>atmosphere is the smallest</b> store &mdash; so adding carbon to it makes a big difference.',
    v: tbl([['Store', 'Gigatonnes', 'Stays for']].concat(CARBON_STORES.map(s => [s.n, s.amt, s.t]))) },
  { h: 'Humans &amp; the carbon cycle',
    b: 'Burning fossil fuels moves ancient carbon into the air. That can trigger a <b>positive feedback loop</b>:',
    v: loop(['Arctic warms', 'Permafrost melts', 'Frozen organic matter decays', 'CO<sub>2</sub> + methane released'], C.red) },
  { h: 'The nitrogen cycle',
    b: 'Almost <b>80%</b> of the air is N<sub>2</sub>, but it\'s stable and non-reactive &mdash; living things can\'t use it. It must be <b>fixed</b> into ammonium (NH<sub>4</sub><sup>+</sup>) or nitrate (NO<sub>3</sub><sup>&minus;</sup>).',
    v: cards(FIXATION.map((f, i) => [`method ${i + 1}`, f[0], f[1], [C.warn, C.good, C.purple][i]])) },
  { h: 'Humans &amp; the nitrogen cycle',
    b: 'Ammonia fertilizer also reacts in the air to form smog and <b>nitrous oxide (N<sub>2</sub>O)</b>, a greenhouse gas.',
    v: timeline(ALGAE_STEPS, C.good) }
] },

past: { title: 'Discovering Past Climates', sub: 'Lesson 7 · paleoclimatology', steps: [
  { h: 'Paleoclimatology',
    b: 'We\'ve only recorded weather for a few hundred years. <b>Paleoclimatologists</b> study older climates using clues in nature.',
    v: cards([['few 1000 yrs', 'Tree rings', '', C.good], ['100 000s of yrs', 'Ice cores', '', C.cyan], ['millions of yrs', 'Sedimentary rock', '', C.orange], ['millions of yrs', 'Fossils', '', C.warn]]) },
  { h: 'Tree rings',
    b: 'A <b>wider ring = a cooler, wetter year</b>. Rings also show floods, droughts, insect attacks and lightning. Limit: the oldest trees are only 2000&ndash;4000 years old.',
    v: treeRings([5, 4, 12, 5, 3, 6, 5, 4], { 2: 'W', 4: 'N' }) + '<div class="dkey"><span><b>W</b> wide = cool &amp; wet</span><span><b>N</b> narrow = hot &amp; dry</span></div>' },
  { h: 'Ice cores',
    b: 'Long cylinders drilled from glaciers and polar ice. One of the <b>most important</b> methods. Deeper = older.',
    v: flow([['<b>Air bubbles</b> &rarr; greenhouse gas levels', 'BUBBLES', C.cyan],
             ['<b>Ash, dust, pollen, salts</b> &rarr; volcanoes, meteorites, fires, vegetation', 'DUST', C.dim],
             ['<b>Crystal structure</b> (snow, hail, glacier ice) &rarr; humidity &amp; temperature', 'CRYSTALS', C.blue]]) },
  { h: 'Sedimentary rock &amp; fossils',
    b: '',
    v: cards([['layers', 'Sedimentary rock', 'Rock fragments pile up on ocean floors and lake beds, trapping sea creatures and pollen. Climate from <b>millions</b> of years ago.', C.orange],
              ['remains', 'Fossils', 'Traces or remains of organisms that didn\'t decay. Show what environment they lived in.', C.warn]]) },
  { h: 'For the written question',
    b: 'Practice test: "Describe two methods of studying past climates" (4 marks). Name 2 methods and say <b>what each one tells us</b>.',
    v: memo('Name it + what it tells us', 'Ice cores: bubbles = old GHG levels. Tree rings: wide = cool &amp; wet.') }
] },

monitor: { title: 'Monitoring Climate Change', sub: 'Lesson 8 · satellites &amp; models', steps: [
  { h: 'Monitoring',
    b: '<b>Monitoring</b> = repeatedly measuring and observing conditions and tracking changes. Scientists use radar and satellites. Weather satellites have measured the whole planet since <b>1978</b>.',
    v: orbitDiagram() },
  { h: 'Two kinds of weather satellites',
    b: 'Geo = Earth, stationary = not moving (relative to the ground).',
    v: cards([['stays put', 'Geostationary', 'Orbits at the same speed Earth rotates, so it always stays above the same spot.', C.cyan], ['pole to pole', 'Polar orbiting', 'Moves north&ndash;south over the poles; sees the whole planet in about 6 hours.', C.pink]]) },
  { h: 'The Earth Observing System (EOS)',
    b: 'Launched by <b>Canada, the US and Japan</b> for long-term observation. More than 20 satellites by 2008.',
    v: cards([['wind', 'QuickSCAT', 'Wind near the ocean surface', C.cyan], ['heat', 'Terra', 'Heat emission, cloud cover, pollution', C.orange], ['air', 'Aura', 'GHGs, ozone, CFCs, methane', C.purple], ['water', 'Aqua', 'Precipitation, evaporation, water cycle', C.blue]]) },
  { h: 'Climate models',
    b: 'Practice test: climate models are used to <b>predict the climate of the future</b> (not to change it, and not for weather).',
    v: flow([['<b>Climate model</b> &mdash; math/computer program that describes, simulates and predicts climate', 'PREDICT', C.good],
             ['<b>Data in:</b> global temperatures, polar ice cover, CO<sub>2</sub> levels', 'DATA', C.cyan],
             ['<b>GCM</b> (general circulation model) &mdash; complex program using math equations for the atmosphere', 'GCM', C.purple]]) }
] },

graphs: { title: 'Graph Skills', sub: 'Application · read it like a scientist', steps: [
  { h: 'The big graph',
    b: 'The practice test\'s Application section is built on a graph like this. Always read: <b>title &rarr; axes &rarr; units &rarr; trend</b>.',
    v: co2Chart(false) },
  { h: 'a. What is it measuring?',
    b: 'Pink line = <b>CO<sub>2</sub> in parts per million</b> (left axis). Blue line = <b>temperature change in &deg;C</b> (right axis). Time: <b>past 400 000 years</b> up to today (0). Data from <b>ice cores</b>.',
    v: memo('2 things + units + time period', 'That\'s the 4 marks for part a.') },
  { h: 'b. The pattern',
    b: 'The lines <b>rise and fall together</b>. Peaks come about every <b>100 000 years</b> (warm periods), with ice ages between. CO<sub>2</sub> ranges from about <b>180 to 300 ppm</b>.',
    v: memo('CO&#8322; up = temperature up', 'Because CO&#8322; is a greenhouse gas.') },
  { h: 'c. Today',
    b: 'Today CO<sub>2</sub> is <b>over 400 ppm</b> &mdash; higher than anything in 400 000 years, and rising fast because humans burn fossil fuels. Since the two lines move together, temperatures should keep rising.',
    v: co2Chart(true) },
  { h: 'Reading a climatograph',
    b: 'Warmest month = highest point on the <b>line</b>. Wettest month = tallest <b>bar</b>. Range = warmest &minus; coldest. Warmest in July = northern hemisphere.',
    v: climatograph(SAMPLE_CLIM, 'practice') }
] }
};
const LESSON_HOOKS = {};
