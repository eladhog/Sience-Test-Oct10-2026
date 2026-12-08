/* ============================================================
   MONSTER CLIMATE — core helpers + fact tables
   Source: SNC2D Unit 3 (Earth's Dynamic Climate), Lessons 1–8 slides,
   the Lesson 2 note and the Climate Change practice/mock test.
   ============================================================ */

const rnd = n => Math.floor(Math.random() * n);
const pick = arr => arr[rnd(arr.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sample(arr, n) { return shuffle(arr).slice(0, n); }
const cap = s => String(s).replace(/^./, c => c.toUpperCase());

/* multiple choice with the right answer at a random position */
function mcq(o) {
  const choices = shuffle([o.right].concat(o.wrong));
  return Object.assign({ type: 'mc' }, o, { choices, a: choices.indexOf(o.right) });
}
function norm(s) {
  return String(s).toLowerCase().trim().replace(/[’'`]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ')
    .replace(/^(the|a|an) /, '').replace(/ies\b/, 'y').replace(/s\b/, '').trim();
}
function answerMatches(given, accepted) {
  const g = norm(given); if (!g) return false;
  return (Array.isArray(accepted) ? accepted : [accepted]).some(a => norm(a) === g);
}
function lev(a, b) {
  const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9;
  const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(new Array(n).fill(0)));
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

/* ============================================================

/* ============================================================
   LESSON 1 — CLIMATE & WEATHER
   ============================================================ */
const CW_STATEMENTS = [
  ['It is raining in Toronto this afternoon.', 'Weather'],
  ['Tomorrow will be sunny with a high of 5&deg;C.', 'Weather'],
  ['A thunderstorm hit Ottawa last night.', 'Weather'],
  ['Right now the wind is blowing from the west at 20 km/h.', 'Weather'],
  ['There is 80% humidity at the school this morning.', 'Weather'],
  ['It snowed 15 cm in Montreal on Monday.', 'Weather'],
  ['The air pressure is dropping today, so a storm may be coming.', 'Weather'],
  ['Southern Ontario usually has warm summers and cold, snowy winters.', 'Climate'],
  ['The Sahara gets very little rain year after year.', 'Climate'],
  ['Vancouver\'s winters are generally mild and wet.', 'Climate'],
  ['Over the last 30 years, the Arctic has averaged far below freezing in January.', 'Climate'],
  ['Rainforests near the equator are hot and wet all year long.', 'Climate'],
  ['The average yearly precipitation in Toronto is about 830 mm.', 'Climate'],
  ['Canada\'s north has long, very cold winters.', 'Climate']
];
const MEASURES = ['Temperature', 'Moisture (humidity)', 'Wind speed and direction', 'Air pressure', 'Cloud cover', 'Precipitation'];
const NOT_MEASURES = ['Soil type', 'Number of trees', 'Depth of the ocean', 'Type of rock', 'Population of a city', 'Size of the Sun'];
const CLIMATE_WAYS = [
  ['Climatograph', 'A graph of a location\'s basic climate: monthly average temperature (line) and monthly average precipitation (bars)'],
  ['Climate zone', 'Categories based on temperature, precipitation and plant life'],
  ['Ecozone', 'Regions with similar landforms, soil, plants and animals'],
  ['Biome', 'Like ecozones but smaller in scale (e.g. grouped by species of birds)']
];
const HUMAN_IMPACT = [
  ['Mining and fracking', 'Negative'], ['Protecting endangered species', 'Positive'], ['Driving gasoline-powered cars', 'Negative'],
  ['Planting trees', 'Positive'], ['Logging (cutting trees down)', 'Negative'], ['Switching to clean energy like hydro or wind power', 'Positive'],
  ['Burning coal in a power plant', 'Negative'], ['Riding a bicycle instead of driving', 'Positive']
];
const GW_CC = [
  ['Refers only to the increase in world-wide average temperature', 'Global warming'],
  ['Refers to changes in temperature, precipitation, winds, humidity and storms', 'Climate change'],
  ['Includes some places getting cooler, not just warmer', 'Climate change'],
  ['Covers many more factors than just temperature', 'Climate change'],
  ['Only describes average temperatures going up', 'Global warming']
];

/* ============================================================
   LESSON 2 — NATURAL FACTORS (Sun, hydrosphere, lithosphere)
   ============================================================ */
const NATURAL = [
  { n: 'Solar cycles', s: 'Sun', d: 'Changes in the amount of energy the Sun produces over time. More energy makes Earth warmer.' },
  { n: 'Earth\'s curved surface', s: 'Sun', d: 'Sunlight is spread unevenly over the curved surface, so places far from the equator are cooler and get fewer hours of sunlight.' },
  { n: 'Earth\'s tilt (obliquity)', s: 'Sun', d: 'The axis is tilted about 23.5&deg;. Tilted toward the Sun = summer, away = winter. A bigger tilt means more extreme seasons.' },
  { n: 'Earth\'s orbit (eccentricity)', s: 'Sun', d: 'The shape of Earth\'s orbit changes over about 100 000 years, changing how close Earth gets to the Sun. Closer = warmer.' },
  { n: 'Precession', s: 'Sun', d: 'Earth slowly wobbles on its axis like a spinning top (one wobble takes about 26 000 years), changing how much solar energy each hemisphere gets.' },
  { n: 'Heat sink', s: 'Hydrosphere', d: 'Water absorbs a lot of heat (high specific heat capacity), which moderates the climate &mdash; cooler summers, warmer winters near Lake Ontario.' },
  { n: 'Carbon sink', s: 'Hydrosphere', d: 'Phytoplankton and algae in the ocean absorb CO<sub>2</sub>, and sediments trap CO<sub>2</sub>. Removing CO<sub>2</sub> cools the climate.' },
  { n: 'Ocean currents', s: 'Hydrosphere', d: 'Carry warm water from the equator toward the poles and cold water from the poles back to the tropics, regulating global climate.' },
  { n: 'Albedo (ice and snow reflection)', s: 'Hydrosphere', d: 'Ice and snow reflect 80&ndash;90% of solar radiation back to space; oceans reflect only about 7%.' },
  { n: 'Altitude', s: 'Lithosphere', d: 'Higher elevation means thinner air that can\'t absorb and hold as much heat, so the climate is cooler.' },
  { n: 'Mountains', s: 'Lithosphere', d: 'Warm, moist air rises up a slope, cools and falls as rain. The other side gets dry, descending air (rain shadow).' },
  { n: 'Volcanoes', s: 'Lithosphere', d: 'Eruptions release dust and ash that reflect sunlight and cause cooling; they can also reduce precipitation.' },
  { n: 'Tectonic plates', s: 'Lithosphere', d: 'Moving pieces of solid rock slowly change the shapes of oceans and continents (and build mountains), changing air and water currents.' }
];
/* direction of effect */
const WARM_COOL = [
  ['The Sun produces more energy during a solar cycle', 'Warmer'],
  ['A large volcano erupts and fills the sky with ash and dust', 'Cooler'],
  ['A town is built high up a mountain', 'Cooler'],
  ['Earth\'s orbit brings it closer to the Sun', 'Warmer'],
  ['A place is far north of the equator', 'Cooler'],
  ['Phytoplankton absorb a lot of CO<sub>2</sub> from the atmosphere', 'Cooler'],
  ['Sea ice melts, exposing dark ocean water', 'Warmer'],
  ['Greenhouse gases in the atmosphere increase', 'Warmer'],
  ['More forests are planted, absorbing CO<sub>2</sub>', 'Cooler'],
  ['The Northern Hemisphere is tilted toward the Sun', 'Warmer']
];

/* ============================================================
   LESSON 3 — ATMOSPHERE & GREENHOUSE EFFECT
   ============================================================ */
const GHG = [
  { g: 'Water vapour', f: 'H<sub>2</sub>O', nat: ['water evaporation', 'plants and animals'], hum: ['irrigation', 'burning fossil fuels'] },
  { g: 'Carbon dioxide', f: 'CO<sub>2</sub>', nat: ['volcanoes', 'decay of dead organisms', 'forest fires', 'living organisms (respiration)'], hum: ['burning fossil fuels', 'deforestation', 'cement production', 'steel making'] },
  { g: 'Methane', f: 'CH<sub>4</sub>', nat: ['bacteria in bogs and wetlands', 'thawing permafrost', 'the guts of animals like cows', 'vents in Earth\'s crust'], hum: ['livestock and manure', 'rice farming', 'landfills', 'wastewater treatment'] },
  { g: 'Nitrous oxide', f: 'N<sub>2</sub>O', nat: ['bacteria in oceans and warm soils'], hum: ['fertilizers', 'making nylon and nitric acid', 'car exhaust'] },
  { g: 'Halocarbons', f: 'e.g. CFCs', nat: ['marine organisms'], hum: ['refrigerants', 'aerosol spray cans', 'solvents in paints and cleaning products'] }
];
const NOT_GHG = ['Argon', 'Helium', 'Nitrogen gas (N<sub>2</sub>)', 'Oxygen gas (O<sub>2</sub>)', 'Neon'];
const GHE_STEPS = [
  'Solar energy enters Earth\'s atmosphere',
  'Earth\'s surface absorbs some energy and radiates some back as heat',
  'Greenhouse gases absorb the heat radiated from the surface and trap it like a blanket',
  'The atmosphere heats up and warms the Earth'
];
const HUMAN_GHG = [
  ['Burning fossil fuels (oil, coal, gas) in power plants', 'Carbon dioxide', 'Combustion of hydrocarbons releases CO<sub>2</sub> + water + energy.'],
  ['Raising cattle', 'Methane', 'Bacteria in cows\' intestines release methane when they digest plants.'],
  ['Adding nitrogen fertilizer to fields', 'Nitrous oxide', 'Soil bacteria use the nitrogen compounds as fuel and release N<sub>2</sub>O.'],
  ['Using old refrigerators and aerosol cans', 'Halocarbons (CFCs)', 'CFCs have no natural source &mdash; they were made as refrigerants and propellants. They also destroy the ozone layer.'],
  ['Filling landfills with garbage', 'Methane', 'Rotting waste in landfills releases methane.'],
  ['Cutting down forests', 'Carbon dioxide', 'Fewer trees absorb CO<sub>2</sub> (and burning them releases it).'],
  ['Making cement', 'Carbon dioxide', 'Cement production is a listed human source of CO<sub>2</sub>.'],
  ['Growing rice in flooded fields', 'Methane', 'Rice cultivation is a listed human source of methane.']
];
const HYDROCARBONS = [['Methane', 'CH<sub>4</sub>'], ['Propane', 'C<sub>3</sub>H<sub>8</sub>'], ['Butane', 'C<sub>4</sub>H<sub>10</sub>'], ['Octane', 'C<sub>8</sub>H<sub>18</sub>']];
const WIND_ZONES = ['Trade winds', 'Prevailing winds (westerlies)', 'Polar easterlies'];

/* ============================================================
   LESSON 4 — EFFECTS OF CLIMATE CHANGE
   ============================================================ */
const EFFECTS = [
  ['Birds start migrating earlier because seasons change', 'Terrestrial'],
  ['Plants and animals move to higher altitudes and latitudes', 'Terrestrial'],
  ['Alpine species have nowhere to move and may go extinct', 'Terrestrial'],
  ['Desertification means less drinking water and farmland', 'Terrestrial'],
  ['Mosquitoes spread malaria and West Nile virus to new areas', 'Terrestrial'],
  ['Cheetah prey declines and cheetahs reproduce less', 'Terrestrial'],
  ['Habitats like wetlands and rainforests are lost', 'Terrestrial'],
  ['Thyme makes more phenols to fight off herbivores', 'Terrestrial'],
  ['Coral bleaching as algae die in warm water', 'Aquatic'],
  ['Krill populations decline, changing marine food chains', 'Aquatic'],
  ['Oceans become more acidic as they absorb CO<sub>2</sub>', 'Aquatic'],
  ['Sea ice melts, so polar bears lose their hunting platform', 'Aquatic'],
  ['Warmer oceans fuel more powerful hurricanes', 'Aquatic'],
  ['Pink salmon migrate to the ocean two weeks earlier', 'Aquatic'],
  ['Changing ocean currents change marine migration routes', 'Aquatic']
];
const EFFECT_FACTS = [
  ['What decides a baby turtle\'s gender?', 'The temperature of the sand where the eggs are laid', ['The size of the egg', 'The amount of rain that year', 'How deep the ocean is'], 'Warmer sand produces <b>females</b>, so more females than males are hatching now.'],
  ['Why are more female turtles hatching now?', 'Warmer sand produces female turtles', ['Cooler sand produces female turtles', 'Male eggs are eaten by krill', 'Rising sea levels wash away females'], 'Turtle gender depends on sand temperature &mdash; warmer = female.'],
  ['What is coral bleaching?', 'Coral dying because warm water kills the algae it depends on', ['Coral turning white from too much sunlight on land', 'Coral being cleaned by fish', 'Coral growing faster in warm water'], 'Algae and coral have a <b>mutualistic symbiotic</b> relationship. Warm water kills the algae, so the coral dies too.'],
  ['Why are oceans becoming more acidic?', 'They are absorbing more carbon dioxide', ['They are absorbing more oxygen', 'Glaciers are adding salt', 'Coral is releasing acid'], 'More CO<sub>2</sub> absorbed = more acidic, which harms shellfish and coral.'],
  ['What causes about half of the sea-level rise in the last 100 years?', 'Melting glaciers and ice caps', ['Melting sea ice', 'More rain', 'Volcanoes'], 'The rest comes from <b>thermal expansion</b> &mdash; warmer water takes up more space.'],
  ['Besides melting ice, what makes sea levels rise?', 'Thermal expansion of warmer water', ['Evaporation of ocean water', 'Coral bleaching', 'Ocean acidification'], 'Warm water expands and takes up more space.'],
  ['Why are hurricanes becoming more powerful?', 'Warmer oceans give air masses more thermal energy', ['Colder oceans create stronger winds', 'There is more sea ice', 'Krill populations are increasing'], 'Storms form as air masses absorb thermal energy from oceans. Warmer oceans = more energy.'],
  ['Why does melting ice speed up warming?', 'It lowers Earth\'s albedo, so more energy is absorbed', ['It raises Earth\'s albedo, so more energy is reflected', 'It adds CO<sub>2</sub> to the air', 'It makes the oceans colder'], 'Ice reflects 80&ndash;90% of sunlight; dark water reflects about 7%. Less ice = more heat absorbed.'],
  ['Why are krill populations declining?', 'Oceans are getting warmer', ['Oceans are getting colder', 'Whales are eating less', 'There is more sea ice'], 'Krill (shrimp-like) feed whales, seals and penguins, so their decline disrupts whole food chains.'],
  ['Why are tawny owls in Finland becoming more brown?', 'Brown is better camouflage with longer summers and less snow', ['Brown feathers keep them cooler', 'White owls migrated south', 'Pollution stains their feathers'], 'This is an example of animals <b>adapting</b> to climate change.'],
  ['How are mosquitoes affecting human health?', 'They spread diseases like malaria and dengue to new places', ['They are dying out in warm weather', 'They only bite animals now', 'They clean the air'], 'Diseases thrive in warm, wet conditions, and mosquitoes are moving beyond their usual habitats.'],
  ['Why does sea ice matter to polar bears?', 'It is a stable platform they hunt from', ['It is where they find fresh water', 'They eat the ice', 'It keeps the ocean warm'], 'Without sea ice, polar bears must adapt to new ways of hunting &mdash; or die.'],
  ['What happens to migratory animals that don\'t change their patterns?', 'They may find unsuitable conditions and die', ['They always survive', 'They become a new species right away', 'They stop needing food'], 'Animals that can\'t adapt may die.'],
  ['What is desertification?', 'Land turning into desert', ['Forests growing back', 'Deserts getting wetter', 'Ice sheets forming'], 'It causes habitat loss, less drinking water, and less land for farming.']
];

/* ============================================================
   LESSON 5 — ENERGY TRANSFER
   ============================================================ */
const TRANSFER = {
  Radiation: { d: 'Energy travels as electromagnetic radiation &mdash; needs no matter, so it crosses the vacuum of space.',
    ex: ['Energy from the Sun travelling to Earth', 'Feeling the heat from a campfire across the room', 'The warm ground giving off heat into the atmosphere at night', 'Warming your face in the sunshine', 'Heat from a light bulb reaching your hand without touching it'] },
  Conduction: { d: 'Thermal energy moves between two objects in physical contact, from high temperature to low temperature.',
    ex: ['Heating a pan on the stove', 'A heated car seat warming your behind', 'Air molecules touching the warm ground and gaining energy', 'A metal spoon getting hot in a cup of hot chocolate', 'Your hand getting cold when you hold an ice cube'] },
  Convection: { d: 'Highly energized molecules move from place to place, carrying thermal energy. Only in liquids and gases.',
    ex: ['Wax bubbles rising and sinking in a lava lamp', 'Warm air near the ground rising while cool air sinks', 'Warm ocean water moving toward the poles in currents', 'Water circulating in a pot as it boils', 'A hot-air balloon rising'] }
};
const FEEDBACK = [
  ['Warming melts ice &rarr; less ice reflects less sunlight &rarr; more warming &rarr; more ice melts', 'Positive', 'Each step makes the next one bigger &mdash; the ice-albedo loop.'],
  ['Warming thaws permafrost &rarr; frozen organic matter decays and releases CO<sub>2</sub> and methane &rarr; more warming &rarr; more thawing', 'Positive', 'More greenhouse gas leads to more thawing (Lesson 6).'],
  ['Warmer oceans &rarr; more powerful storms and more evaporation &rarr; more water vapour (a GHG) &rarr; even warmer', 'Positive', 'Water vapour is a greenhouse gas, so it amplifies the warming.'],
  ['More CO<sub>2</sub> in the air &rarr; plants grow faster and absorb more CO<sub>2</sub> &rarr; CO<sub>2</sub> levels drop back down', 'Negative', 'The response pushes back against the change &mdash; a check and balance.'],
  ['Warming &rarr; more evaporation &rarr; more clouds reflect sunlight back to space &rarr; cooling', 'Negative', 'Clouds raise albedo and slow the warming.'],
  ['More CO<sub>2</sub> in the air &rarr; oceans and phytoplankton absorb more CO<sub>2</sub> &rarr; less CO<sub>2</sub> stays in the air', 'Negative', 'The ocean acts as a carbon sink, slowing the change.'],
  ['You get hot &rarr; you sweat &rarr; sweat evaporates and cools you &rarr; you stop sweating', 'Negative', 'It brings things back to equilibrium.']
];
const OPEN_CLOSED = [
  ['Your body (you eat food and breathe out CO<sub>2</sub>)', 'Open system'],
  ['Earth\'s climate system', 'Closed system'],
  ['A pot of boiling water with no lid (steam escapes)', 'Open system'],
  ['A sealed glass jar warming in the sun', 'Closed system'],
  ['A campfire (smoke and gases leave)', 'Open system']
];

/* ============================================================
   LESSON 6 — CYCLING OF MATTER
   ============================================================ */
const CARBON_STORES = [   /* largest → smallest */
  { n: 'Marine sediments and sedimentary rock', amt: '68 000 000 &ndash; 100 000 000', t: 'millions or billions of years' },
  { n: 'Oceans', amt: '39 000', t: '500 to 1000 years (in deep, cold currents)' },
  { n: 'Fossil fuels (coal, oil, gas)', amt: '3 300', t: 'hundreds of millions of years' },
  { n: 'Vegetation, soil and organic matter', amt: '2 115', t: 'about 5 years in living things, about 25 years in soil' },
  { n: 'Atmosphere', amt: '750', t: 'CO<sub>2</sub>: 50&ndash;500 years; methane: about 12 years' }
];
const ALGAE_STEPS = [
  'Extra fertilizer runs off fields into waterways',
  'Algae grow rapidly into algal blooms on the surface',
  'The blooms block sunlight from reaching other aquatic plants',
  'The aquatic plants die, reducing oxygen in the water',
  'Dead zones form where no aquatic life can survive'
];
const FIXATION = [
  ['Lightning', 'Lightning bolts are so hot that nitrogen gas bonds with oxygen to form nitrates'],
  ['Bacteria in the soil', 'Soil bacteria convert nitrogen gas into forms plants can use'],
  ['The Haber-Bosch process', 'A human-made industrial method that fixes nitrogen with hydrogen to make ammonia for fertilizer']
];
const WHICH_CYCLE = [
  ['Burning fossil fuels', 'Carbon cycle'], ['Cutting down forests', 'Carbon cycle'], ['Permafrost thawing and decaying', 'Carbon cycle'],
  ['Making fertilizer with the Haber-Bosch process', 'Nitrogen cycle'], ['Fertilizer running off into lakes', 'Nitrogen cycle'],
  ['Lightning forming nitrates', 'Nitrogen cycle'], ['Photosynthesis and cellular respiration', 'Carbon cycle'], ['Soil bacteria fixing N<sub>2</sub> gas', 'Nitrogen cycle']
];

/* ============================================================
   LESSON 7 — PAST CLIMATES
   ============================================================ */
const PALEO = {
  'Tree rings': { back: 'a few thousand years (oldest trees are 2000&ndash;4000 years old)',
    clues: ['Wider rings mean a cooler, wetter year', 'Can show floods, droughts, insect attacks and lightning strikes', 'The colour and size of each yearly growth ring', 'Limited by the age of the oldest living trees'] },
  'Ice cores': { back: 'the past few hundred thousand years',
    clues: ['Trapped air bubbles show the concentration of greenhouse gases', 'Long cylinders drilled out of glacial and polar ice', 'Dissolved ash, dust, pollen and salts reveal volcanic eruptions, forest fires and vegetation', 'Crystal structure (snow, hail, glacier ice) gives clues about humidity and temperature', 'The deeper the sample, the older it is'] },
  'Sedimentary rock': { back: 'millions of years',
    clues: ['Layers of rock fragments that built up on ocean floors and lake beds', 'Small sea creatures and pollen are trapped and preserved in the layers', 'Can tell us about the climate from millions of years ago'] },
  'Fossils': { back: 'millions of years',
    clues: ['Traces or remains of once-living organisms', 'Form when part of an organism does not decay after it dies', 'Show what environment an animal lived in'] }
};

/* ============================================================
   LESSON 8 — MONITORING
   ============================================================ */
const SATELLITES = [
  ['Geostationary', 'Orbits at the same speed Earth rotates, so it always stays above the same spot'],
  ['Polar orbiting', 'Moves north and south over the poles and can monitor the entire planet in as little as 6 hours']
];
const EOS = [
  ['QuickSCAT', 'Wind speed and direction near the ocean surface'],
  ['Terra', 'Heat emission and reflection from Earth, cloud cover and pollution'],
  ['Aura', 'Atmospheric chemistry: greenhouse gases, ozone, CFCs, methane and nitrogen compounds'],
  ['Aqua', 'Precipitation, evaporation and the water cycle']
];

/* ============================================================
   GLOSSARY (teacher's homework glossary lists + Lesson 2 terms)
   g = family used for picking plausible wrong answers
   ============================================================ */
const G = (t, d, g, topic) => ({ t, d, g, topic });
const GLOSSARY = [
  G('Climate', 'The pattern of weather conditions over a long period of time and a large area', 'cw', 'weather'),
  G('Weather', 'The conditions of the atmosphere at a specific place and a specific time', 'cw', 'weather'),
  G('Global warming', 'The increase in world-wide average temperature', 'cw', 'weather'),
  G('Climate change', 'Changes in temperature, precipitation, winds, humidity and storms over time', 'cw', 'weather'),
  G('Atmosphere', 'The layer of gases that surrounds the Earth', 'sph', 'weather'),
  G('Precipitation', 'Water falling from the sky, such as rain or snow', 'cw', 'weather'),
  G('Climatograph', 'A graph showing a location\'s monthly average temperature and precipitation', 'cw', 'weather'),
  G('Hydrosphere', 'All the water on Earth: oceans, lakes, rivers, ice, groundwater and water vapour', 'sph', 'natural'),
  G('Lithosphere', 'The solid outer section of Earth: the crust and the rigid upper mantle', 'sph', 'natural'),
  G('Albedo', 'How much solar radiation a surface reflects', 'nat', 'natural'),
  G('Heat sink', 'Something that absorbs and stores a lot of heat, like a large lake or ocean', 'nat', 'natural'),
  G('Carbon sink', 'Something that removes and stores CO<sub>2</sub> from the atmosphere', 'nat', 'natural'),
  G('Obliquity', 'The angle of Earth\'s tilt (about 23.5&deg; today)', 'sun', 'natural'),
  G('Eccentricity', 'How the shape of Earth\'s orbit changes, changing how close Earth gets to the Sun', 'sun', 'natural'),
  G('Precession', 'The slow wobble of Earth\'s axis, taking about 26 000 years per cycle', 'sun', 'natural'),
  G('Solar cycles', 'Increases and decreases in the amount of energy produced by the Sun over time', 'sun', 'natural'),
  G('Greenhouse effect', 'The natural warming caused when gases in the atmosphere absorb thermal energy radiated by the Sun and Earth', 'gh', 'greenhouse'),
  G('Greenhouse gas', 'A gas that absorbs and traps heat in the atmosphere, such as CO<sub>2</sub>, methane or water vapour', 'gh', 'greenhouse'),
  G('Anthropogenic', 'Caused by humans', 'gh', 'greenhouse'),
  G('Fossil fuels', 'Fuels made of hydrocarbons, like coal, oil and gas, that release CO<sub>2</sub> when burned', 'gh', 'greenhouse'),
  G('Halocarbons', 'Compounds of halogens and carbon, like CFCs, that trap heat and can destroy the ozone layer', 'gh', 'greenhouse'),
  G('Wind', 'The movement of air from an area of high pressure to an area of low pressure', 'gh', 'greenhouse'),
  G('Coral bleaching', 'Death of coral when warming oceans kill the algae it lives with', 'eff', 'effects'),
  G('Desertification', 'Land turning into desert, causing habitat loss and less water and farmland', 'eff', 'effects'),
  G('Thermal expansion', 'Water taking up more space as it warms, which raises sea levels', 'eff', 'effects'),
  G('Ocean acidification', 'Oceans becoming more acidic as they absorb more CO<sub>2</sub>', 'eff', 'effects'),
  G('Open system', 'A system where both energy and matter can cross the boundary', 'sys', 'energy'),
  G('Closed system', 'A system where energy, but not matter, can cross the boundary', 'sys', 'energy'),
  G('Positive feedback loop', 'A loop that increases the effects, so small changes become bigger and bigger', 'sys', 'energy'),
  G('Negative feedback loop', 'A loop that decreases the effects and helps keep equilibrium', 'sys', 'energy'),
  G('Radiation', 'Transfer of energy as electromagnetic waves; needs no matter', 'ht', 'energy'),
  G('Conduction', 'Transfer of thermal energy between objects in physical contact', 'ht', 'energy'),
  G('Convection', 'Transfer of thermal energy by energized molecules moving from place to place in liquids and gases', 'ht', 'energy'),
  G('Biogeochemical cycle', 'A process that exchanges matter and energy between the non-living and living environment', 'cyc', 'cycles'),
  G('Store (reservoir)', 'A place where matter is kept for a long period of time', 'cyc', 'cycles'),
  G('Carbon cycle', 'The movement of carbon between the atmosphere, oceans, rocks, fossil fuels and living things', 'cyc', 'cycles'),
  G('Nitrogen cycle', 'The movement of nitrogen between the atmosphere, soil, water and living things', 'cyc', 'cycles'),
  G('Nitrogen fixation', 'Converting N<sub>2</sub> gas into ammonium or nitrate that living things can use', 'cyc', 'cycles'),
  G('Algal bloom', 'A rapid growth of algae caused by fertilizer runoff, which can create dead zones', 'cyc', 'cycles'),
  G('Paleoclimatology', 'The study of past climates on Earth', 'pal', 'past'),
  G('Ice core', 'A long cylinder of ice drilled from a glacier, with trapped air bubbles from the past', 'pal', 'past'),
  G('Fossil', 'The traces or remains of a once-living organism', 'pal', 'past'),
  G('Monitoring', 'Repeatedly measuring and observing conditions and tracking changes', 'mon', 'monitor'),
  G('Geostationary satellite', 'A satellite that orbits at the same speed Earth turns, so it stays above one spot', 'mon', 'monitor'),
  G('Earth Observing System (EOS)', 'A series of satellites launched by Canada, the US and Japan to observe Earth\'s atmosphere, oceans and land long-term', 'mon', 'monitor'),
  G('Climate model', 'A mathematical or computer program that describes, simulates and predicts climate conditions', 'mon', 'monitor'),
  G('General circulation model (GCM)', 'A complex computer program that uses math equations to describe the physical processes of the atmosphere', 'mon', 'monitor')
];

/* ============================================================
   TRUE / FALSE  [statement, true?, explanation, topic]
   ============================================================ */
const TF = [
  ['Weather describes conditions over a long period of time.', false, 'That is <b>climate</b>. Weather = a specific place at a specific time.', 'weather'],
  ['Climate covers large geographic areas over many years.', true, 'Climate = long time, big area.', 'weather'],
  ['Global warming and climate change mean exactly the same thing.', false, 'Global warming is only average temperature. Climate change also includes precipitation, winds, humidity and storms.', 'weather'],
  ['With climate change, some places may actually get cooler.', true, 'That\'s why "climate change" is a better term than "global warming".', 'weather'],
  ['Earth\'s climate has been changing since the time of the dinosaurs.', true, 'Climates always change &mdash; but today\'s change is driven by human activity.', 'weather'],
  ['A climatograph shows temperature as bars and precipitation as a line.', false, 'Backwards: temperature is the <b>line</b>, precipitation is the <b>bars</b>.', 'weather'],
  ['Planting trees is a positive way humans change the climate.', true, 'Trees are carbon sinks.', 'weather'],
  ['Earth\'s axis is tilted about 23.5&deg;.', true, 'This is its <b>obliquity</b>.', 'natural'],
  ['Precession is Earth\'s wobble, taking about 26 000 years.', true, 'Like a spinning top about to fall over.', 'natural'],
  ['A larger tilt means milder seasons.', false, 'A larger tilt means <b>more extreme</b> seasons.', 'natural'],
  ['Oceans reflect more solar energy than snow and ice.', false, 'Oceans reflect about 7%; ice and snow reflect 80&ndash;90%.', 'natural'],
  ['Large lakes keep nearby land cooler in summer and warmer in winter.', true, 'Water is a <b>heat sink</b> with a high specific heat capacity.', 'natural'],
  ['Volcanic ash and dust can cool the climate.', true, 'They reflect sunlight back to space.', 'natural'],
  ['Places at higher altitude have warmer climates.', false, 'Higher = thinner air that holds less heat = <b>cooler</b>.', 'natural'],
  ['Ocean currents carry warm water from the equator toward the poles.', true, 'And cold water back toward the tropics, regulating global climate.', 'natural'],
  ['The Sun is mostly made of hydrogen and helium.', true, 'About 92.1% hydrogen and 7.8% helium.', 'natural'],
  ['Without the atmosphere, Earth would be about 34&deg;C colder.', true, 'The greenhouse effect keeps Earth livable.', 'greenhouse'],
  ['The greenhouse effect is completely caused by humans.', false, 'It is <b>natural</b>. Humans are making it stronger (the anthropogenic greenhouse effect).', 'greenhouse'],
  ['Methane is a greenhouse gas.', true, 'CH<sub>4</sub> &mdash; from cows, wetlands, landfills and rice farming.', 'greenhouse'],
  ['Nitrogen gas (N<sub>2</sub>) is a greenhouse gas.', false, 'N<sub>2</sub> is not. <b>Nitrous oxide</b> (N<sub>2</sub>O) is.', 'greenhouse'],
  ['Wind moves from areas of low pressure to areas of high pressure.', false, 'Wind blows from <b>high</b> pressure to <b>low</b> pressure.', 'greenhouse'],
  ['Wind is caused by uneven heating of Earth\'s surface.', true, 'Because Earth is curved.', 'greenhouse'],
  ['CFCs have natural sources.', false, 'CFCs have <b>no</b> natural sources &mdash; they were made for refrigerators and aerosols.', 'greenhouse'],
  ['Water vapour is a greenhouse gas.', true, 'It\'s number 1 on the teacher\'s list.', 'greenhouse'],
  ['Burning fossil fuels releases carbon dioxide.', true, 'Hydrocarbon + O<sub>2</sub> &rarr; H<sub>2</sub>O + CO<sub>2</sub> + energy.', 'greenhouse'],
  ['Storms are becoming less intense because of climate change.', false, 'Warmer oceans make storms <b>more</b> powerful.', 'effects'],
  ['Warmer sand produces more female sea turtles.', true, 'So more females than males are hatching.', 'effects'],
  ['Melting ice increases Earth\'s albedo.', false, 'It <b>decreases</b> albedo &mdash; less white surface to reflect sunlight.', 'effects'],
  ['Oceans are becoming more acidic as they absorb CO<sub>2</sub>.', true, 'This harms shellfish and coral.', 'effects'],
  ['Some animals are adapting to climate change.', true, 'Tawny owls, pink salmon, thyme.', 'effects'],
  ['Melting sea ice is the main cause of sea-level rise.', false, 'Sea ice already floats. Rise comes from melting <b>land</b> ice (glaciers, ice caps) and thermal expansion.', 'effects'],
  ['Earth\'s climate acts as a closed system.', true, 'Energy enters and leaves; matter stays.', 'energy'],
  ['In a closed system, matter can enter and leave.', false, 'Only <b>energy</b> crosses a closed system\'s boundary.', 'energy'],
  ['Radiation needs matter to travel through.', false, 'Radiation needs <b>no</b> matter &mdash; that\'s how sunlight crosses space.', 'energy'],
  ['Convection can happen in solids.', false, 'Only in <b>liquids and gases</b>.', 'energy'],
  ['Thermal energy moves from high temperature to low temperature.', true, 'Always hot &rarr; cold.', 'energy'],
  ['A positive feedback loop makes changes bigger and bigger.', true, '"Positive" means amplifying, not "good".', 'energy'],
  ['Negative feedback loops help keep a system in equilibrium.', true, 'They act as checks and balances.', 'energy'],
  ['Energy from the Sun reaches Earth by convection.', false, 'By <b>radiation</b> &mdash; space has no matter.', 'energy'],
  ['About 80% of the atmosphere is nitrogen gas.', true, 'N<sub>2</sub> is stable and non-reactive.', 'cycles'],
  ['Plants can absorb N<sub>2</sub> gas directly from the air.', false, 'It must first be fixed into ammonium or nitrate.', 'cycles'],
  ['The atmosphere is the biggest store of carbon on Earth.', false, 'It\'s the <b>smallest</b> of the five. Sedimentary rock is the biggest.', 'cycles'],
  ['Lightning can fix nitrogen.', true, 'It\'s hot enough to bond N<sub>2</sub> with oxygen to make nitrates.', 'cycles'],
  ['Fertilizer runoff can create dead zones in lakes.', true, 'Algal blooms &rarr; plants die &rarr; less oxygen &rarr; dead zones.', 'cycles'],
  ['Methane stays in the atmosphere longer than CO<sub>2</sub>.', false, 'Methane: about 12 years. CO<sub>2</sub>: 50&ndash;500 years.', 'cycles'],
  ['A wide tree ring means a cooler, wetter year.', true, 'Straight from Lesson 7.', 'past'],
  ['Tree rings can tell us about climates millions of years ago.', false, 'The oldest trees are only 2000&ndash;4000 years old.', 'past'],
  ['Air bubbles in ice cores show past greenhouse gas levels.', true, 'They\'re tiny samples of ancient atmosphere.', 'past'],
  ['Deeper ice in an ice core is younger.', false, 'Deeper = <b>older</b>.', 'past'],
  ['Sedimentary rock can reveal climates from millions of years ago.', true, 'It goes back the furthest.', 'past'],
  ['A geostationary satellite stays above the same spot on Earth.', true, 'It orbits at the same speed Earth rotates.', 'monitor'],
  ['Polar orbiting satellites can monitor the whole planet in about 6 hours.', true, 'They move north&ndash;south over the poles.', 'monitor'],
  ['Climate models are used to change the climate.', false, 'They <b>predict</b> future climate.', 'monitor'],
  ['The Aura satellite monitors greenhouse gases and ozone.', true, 'Aura = atmosphere chemistry.', 'monitor'],
  ['Weather satellites have been measuring climate since 1978.', true, 'That\'s on the Lesson 8 slide.', 'monitor']
];
