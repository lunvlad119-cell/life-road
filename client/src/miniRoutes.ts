import type { RouteStep } from './store';
import type { Lang } from './i18n';

export interface MiniRoute {
  id: string;
  emoji: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  duration: string;
  vibe: string;
  city: string;
  steps: RouteStep[];
  tags: string[]; // weather/time tags for smart selection: 'rain','night','morning','sunny','evening','any'
}

export const ALL_MINI_ROUTES: MiniRoute[] = [
  {
    id: 'coffee-walk', emoji: '☕', tags: ['morning','any'],
    title: { en:'Coffee Escape', ru:'Кофейный побег', de:'Kaffee-Flucht', es:'Escape del café', pt:'Fuga do café', cs:'Kávový únik' },
    subtitle: { en:'25 min • Cozy', ru:'25 мин • Уютно', de:'25 Min • Gemütlich', es:'25 min • Acogedor', pt:'25 min • Aconchegante', cs:'25 min • Útulně' },
    duration:'25min', vibe:'cozy', city:'Your City',
    steps: [
      { id:0, title:'☕ Local Coffee Shop', description:'Find a cozy corner café with specialty brews. Take your time, feel the aroma.', duration:'10 min', icon:'☕', completed:false, tip:'🧘 Take your time' },
      { id:1, title:'🚶 Quiet Street', description:'Walk through a calm neighborhood street. Notice small details.', duration:'8 min', icon:'🚶', completed:false },
      { id:2, title:'🍰 Sweet Stop', description:'End with a small treat at a local bakery or pastry shop.', duration:'7 min', icon:'🍰', completed:false },
    ],
  },
  {
    id: 'sunset-route', emoji: '🌇', tags: ['evening','sunny'],
    title: { en:'Sunset Walk', ru:'Закатная прогулка', de:'Sonnenuntergang', es:'Paseo del atardecer', pt:'Passeio do pôr do sol', cs:'Západová procházka' },
    subtitle: { en:'45 min • Aesthetic', ru:'45 мин • Эстетика', de:'45 Min • Ästhetisch', es:'45 min • Estético', pt:'45 min • Estético', cs:'45 min • Esteticky' },
    duration:'1h', vibe:'aesthetic', city:'Your City',
    steps: [
      { id:0, title:'📸 Photo Spot', description:'Start at a scenic location perfect for golden hour photos.', duration:'10 min', icon:'📸', completed:false, tip:'📸 Photo opportunity' },
      { id:1, title:'🌳 Park Walk', description:'Stroll through a green area as the light softens.', duration:'15 min', icon:'🌳', completed:false },
      { id:2, title:'🌆 Viewpoint', description:'Find an elevated spot to watch the sunset paint the sky.', duration:'12 min', icon:'🌆', completed:false },
      { id:3, title:'☕ Evening Coffee', description:'Wind down with a warm drink as dusk settles.', duration:'8 min', icon:'☕', completed:false },
    ],
  },
  {
    id: 'quiet-evening', emoji: '🌙', tags: ['night','evening'],
    title: { en:'Quiet Evening', ru:'Тихий вечер', de:'Ruhiger Abend', es:'Noche tranquila', pt:'Noite tranquila', cs:'Klidný večer' },
    subtitle: { en:'1 hour • Calm', ru:'1 час • Спокойно', de:'1 Std • Ruhig', es:'1 hora • Tranquilo', pt:'1 hora • Calmo', cs:'1 hod • Klidně' },
    duration:'1h', vibe:'calm', city:'Your City',
    steps: [
      { id:0, title:'🍵 Tea House', description:'Begin with calming tea in a peaceful setting.', duration:'15 min', icon:'🍵', completed:false },
      { id:1, title:'🌙 Night Walk', description:'A slow walk through quiet evening streets.', duration:'20 min', icon:'🌙', completed:false },
      { id:2, title:'📚 Bookshop', description:'Browse books in a cozy independent bookstore.', duration:'15 min', icon:'📚', completed:false },
      { id:3, title:'🍃 Hidden Garden', description:'End at a peaceful spot to sit and reflect.', duration:'10 min', icon:'🍃', completed:false },
    ],
  },
  {
    id: 'rainy-day', emoji: '🌧️', tags: ['rain'],
    title: { en:'Rainy Day', ru:'Дождливый день', de:'Regentag', es:'Día lluvioso', pt:'Dia chuvoso', cs:'Deštivý den' },
    subtitle: { en:'40 min • Indoor', ru:'40 мин • Уютно', de:'40 Min • Drinnen', es:'40 min • Interior', pt:'40 min • Interior', cs:'40 min • Uvnitř' },
    duration:'1h', vibe:'cozy', city:'Your City',
    steps: [
      { id:0, title:'☕ Cozy Café', description:'Find a window seat and watch the rain with a hot drink.', duration:'15 min', icon:'☕', completed:false, tip:'☔ Perfect for rain' },
      { id:1, title:'🏛️ Gallery Visit', description:'Explore an art gallery or small museum nearby.', duration:'20 min', icon:'🏛️', completed:false },
      { id:2, title:'🍰 Dessert Break', description:'Treat yourself to something sweet before heading out.', duration:'10 min', icon:'🍰', completed:false },
    ],
  },
  {
    id: 'city-escape', emoji: '⚡', tags: ['morning','sunny','any'],
    title: { en:'City Escape', ru:'Городской побег', de:'Stadt-Flucht', es:'Escape urbano', pt:'Fuga urbana', cs:'Městský únik' },
    subtitle: { en:'30 min • Active', ru:'30 мин • Активно', de:'30 Min • Aktiv', es:'30 min • Activo', pt:'30 min • Ativo', cs:'30 min • Aktivně' },
    duration:'25min', vibe:'energetic', city:'Your City',
    steps: [
      { id:0, title:'🚶 Quick Walk', description:'Fast-paced walk through the main streets.', duration:'8 min', icon:'🚶', completed:false },
      { id:1, title:'🏞️ Scenic Spot', description:'Quick stop at a viewpoint or riverside.', duration:'7 min', icon:'🏞️', completed:false },
      { id:2, title:'☕ Espresso Shot', description:'Grab a quick coffee to go from a local spot.', duration:'5 min', icon:'☕', completed:false },
      { id:3, title:'🎨 Street Art', description:'Find and photograph a piece of urban art.', duration:'10 min', icon:'🎨', completed:false },
    ],
  },
  {
    id: 'night-lights', emoji: '✨', tags: ['night'],
    title: { en:'City Lights', ru:'Огни города', de:'Stadtlichter', es:'Luces urbanas', pt:'Luzes da cidade', cs:'Světla města' },
    subtitle: { en:'50 min • Cinematic', ru:'50 мин • Как в кино', de:'50 Min • Filmisch', es:'50 min • Cinematográfico', pt:'50 min • Cinematográfico', cs:'50 min • Filmově' },
    duration:'1h', vibe:'cinematic', city:'Your City',
    steps: [
      { id:0, title:'🌃 Night Panorama', description:'Find the best illuminated viewpoint.', duration:'12 min', icon:'🌃', completed:false, tip:'📸 Bring your camera' },
      { id:1, title:'🌉 Bridge Walk', description:'Cross an iconic bridge under city lights.', duration:'15 min', icon:'🌉', completed:false },
      { id:2, title:'🍸 Quiet Bar', description:'A calm drink in a dimly-lit atmosphere.', duration:'15 min', icon:'🍸', completed:false },
      { id:3, title:'🌙 Final Stroll', description:'Walk the empty streets back, feel the stillness.', duration:'8 min', icon:'🌙', completed:false },
    ],
  },
  {
    id: 'cultural-trail', emoji: '🏛️', tags: ['any','morning','sunny'],
    title: { en:'Culture Trail', ru:'Тропа культуры', de:'Kulturpfad', es:'Ruta cultural', pt:'Trilha cultural', cs:'Kulturní stezka' },
    subtitle: { en:'1 hour • Cultural', ru:'1 час • Культура', de:'1 Std • Kultur', es:'1 hora • Cultural', pt:'1 hora • Cultural', cs:'1 hod • Kulturně' },
    duration:'1h', vibe:'cultural', city:'Your City',
    steps: [
      { id:0, title:'🏛️ Historic Square', description:'Start at the heart of the old town.', duration:'10 min', icon:'🏛️', completed:false },
      { id:1, title:'🎨 Gallery', description:'Visit a small gallery or street exhibition.', duration:'20 min', icon:'🎨', completed:false },
      { id:2, title:'📚 Bookshop Café', description:'Browse local literature with a warm drink.', duration:'15 min', icon:'📚', completed:false },
      { id:3, title:'🏘️ Hidden Alley', description:'Find an architectural gem on a side street.', duration:'15 min', icon:'🏘️', completed:false },
    ],
  },
  {
    id: 'green-morning', emoji: '🌿', tags: ['morning','sunny'],
    title: { en:'Green Morning', ru:'Зелёное утро', de:'Grüner Morgen', es:'Mañana verde', pt:'Manhã verde', cs:'Zelené ráno' },
    subtitle: { en:'35 min • Fresh', ru:'35 мин • Свежо', de:'35 Min • Frisch', es:'35 min • Fresco', pt:'35 min • Fresco', cs:'35 min • Svěže' },
    duration:'25min', vibe:'calm', city:'Your City',
    steps: [
      { id:0, title:'🌅 Morning Light', description:'Start early and catch the soft morning glow.', duration:'8 min', icon:'🌅', completed:false },
      { id:1, title:'🌳 Park Path', description:'Walk through dewy green paths.', duration:'12 min', icon:'🌳', completed:false },
      { id:2, title:'🥐 Bakery Stop', description:'Fresh pastry and juice to start the day.', duration:'10 min', icon:'🥐', completed:false },
      { id:3, title:'🍃 Garden Bench', description:'Sit, breathe, watch the city wake up.', duration:'5 min', icon:'🍃', completed:false },
    ],
  },
  {
    id: 'indoor-cozy', emoji: '🏠', tags: ['rain','any'],
    title: { en:'Cozy Indoors', ru:'Уютно внутри', de:'Gemütlich drinnen', es:'Acogedor interior', pt:'Interior aconchegante', cs:'Útulně uvnitř' },
    subtitle: { en:'45 min • Warm', ru:'45 мин • Тепло', de:'45 Min • Warm', es:'45 min • Cálido', pt:'45 min • Quente', cs:'45 min • Teplo' },
    duration:'1h', vibe:'cozy', city:'Your City',
    steps: [
      { id:0, title:'☕ Specialty Coffee', description:'Start with the best coffee in the neighborhood.', duration:'12 min', icon:'☕', completed:false },
      { id:1, title:'📚 Reading Corner', description:'Find a quiet spot to read or journal.', duration:'15 min', icon:'📚', completed:false },
      { id:2, title:'🍰 Pastry Moment', description:'Indulge in something warm and sweet.', duration:'10 min', icon:'🍰', completed:false },
      { id:3, title:'🎭 Small Gallery', description:'Discover local art in a cozy indoor space.', duration:'8 min', icon:'🎭', completed:false },
    ],
  },
];

// 12-hour cycle constant
export const CYCLE_MS = 12 * 60 * 60 * 1000;

/** Deterministic pick of 3 routes based on a cycle seed, weather, and time of day */
export function pickDailyRoutes(cycleStart: number, weatherMain: string | null, timeOfDay: string): MiniRoute[] {
  // Determine context tags
  const contextTags: string[] = ['any'];
  const w = (weatherMain || '').toLowerCase();
  if (w.includes('rain') || w.includes('drizzle')) contextTags.push('rain');
  if (w.includes('clear') || w.includes('sun')) contextTags.push('sunny');
  if (timeOfDay === 'morning') contextTags.push('morning');
  if (timeOfDay === 'night') contextTags.push('night');
  if (timeOfDay === 'evening' || timeOfDay === 'sunset') contextTags.push('evening');

  // Score each route by how many tags match
  const scored = ALL_MINI_ROUTES.map(r => {
    const matchCount = r.tags.filter(t => contextTags.includes(t)).length;
    return { route: r, score: matchCount };
  });

  // Sort by score desc, then use seed to shuffle among equals
  const seed = cycleStart;
  const seeded = scored.map((s, i) => ({ ...s, rand: ((seed * 31 + i * 17) % 997) / 997 }));
  seeded.sort((a, b) => b.score - a.score || a.rand - b.rand);

  // Pick top 3, ensure uniqueness
  const picked: MiniRoute[] = [];
  for (const s of seeded) {
    if (picked.length >= 3) break;
    if (!picked.find(p => p.id === s.route.id)) picked.push(s.route);
  }
  return picked;
}

export function getCycleStart(): number {
  const now = Date.now();
  return now - (now % CYCLE_MS);
}

export function getTimeRemaining(cycleStart: number): number {
  return Math.max(0, (cycleStart + CYCLE_MS) - Date.now());
}

export function formatTimeRemaining(ms: number): string {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  return `${h}h ${m}m`;
}
