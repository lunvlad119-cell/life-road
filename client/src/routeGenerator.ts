import type { RouteStep, WeatherData } from './store';

interface RouteParams {
  city: string;
  time: string;
  energy: string;
  company: string;
  budget: string;
  vibe: string;
  weather: WeatherData | null;
}

const placeTemplates = {
  coffee: [
    { title: '☕ Specialty Coffee', desc: 'Hidden gem café with artisan brews', icon: '☕' },
    { title: '☕ Local Roastery', desc: 'Freshly roasted beans in a cozy setting', icon: '☕' },
    { title: '🍵 Tea House', desc: 'Calm atmosphere with aromatic blends', icon: '🍵' },
  ],
  breakfast: [
    { title: '🥐 Morning Bakery', desc: 'Fresh pastries and quiet morning vibes', icon: '🥐' },
    { title: '🍳 Brunch Spot', desc: 'Start the day with local flavors', icon: '🍳' },
  ],
  park: [
    { title: '🌳 City Park', desc: 'Green oasis in the heart of the city', icon: '🌿' },
    { title: '🌺 Hidden Garden', desc: 'A peaceful escape from the streets', icon: '🌺' },
    { title: '🏞️ Riverside Walk', desc: 'Stroll along the water', icon: '🏞️' },
  ],
  viewpoint: [
    { title: '🌆 City Viewpoint', desc: 'Panoramic view of the skyline', icon: '🌆' },
    { title: '🏔️ Scenic Overlook', desc: 'Breathtaking cityscape perspective', icon: '🏔️' },
    { title: '🌇 Sunset Spot', desc: 'Perfect place for golden hour', icon: '🌇' },
  ],
  restaurant: [
    { title: '🍽️ Local Kitchen', desc: 'Authentic regional cuisine', icon: '🍽️' },
    { title: '🥘 Hidden Bistro', desc: 'Cozy dining with local character', icon: '🥘' },
  ],
  dessert: [
    { title: '🍰 Pastry Corner', desc: 'Artisanal sweets and calm atmosphere', icon: '🍰' },
    { title: '🍦 Gelato Stop', desc: 'Handcrafted frozen delights', icon: '🍦' },
  ],
  culture: [
    { title: '🏛️ Historic Quarter', desc: 'Walk through centuries of history', icon: '🏛️' },
    { title: '🎨 Art Gallery', desc: 'Contemporary and classic works', icon: '🎨' },
    { title: '📚 Bookshop Café', desc: 'Browse books in a peaceful setting', icon: '📚' },
  ],
  nightlife: [
    { title: '🍸 Cocktail Bar', desc: 'Crafted drinks in a stylish space', icon: '🍸' },
    { title: '🎵 Live Music', desc: 'Feel the city rhythm', icon: '🎵' },
    { title: '🌃 Rooftop Lounge', desc: 'Drinks with a night view', icon: '🌃' },
  ],
  walk: [
    { title: '🚶 Secret Alley', desc: 'Discover a charming hidden street', icon: '🚶' },
    { title: '🏘️ Old Town Path', desc: 'Historic cobblestone wandering', icon: '🏘️' },
    { title: '🌉 Bridge Crossing', desc: 'Cross the iconic city bridge', icon: '🌉' },
  ],
  premium: [
    { title: '🥂 Fine Dining', desc: 'Elevated culinary experience', icon: '🥂' },
    { title: '🏰 Luxury Rooftop', desc: 'Premium setting with stunning views', icon: '🏰' },
  ],
  indoor: [
    { title: '🏛️ Museum', desc: 'Culture and history indoors', icon: '🏛️' },
    { title: '📚 Library Corner', desc: 'Quiet reading atmosphere', icon: '📚' },
    { title: '🎭 Gallery Space', desc: 'Art in a calm indoor setting', icon: '🎭' },
  ],
  photo: [
    { title: '📸 Photo Spot', desc: 'Capture the perfect city moment', icon: '📸' },
    { title: '🎨 Street Art', desc: 'Vibrant murals and urban art', icon: '🎨' },
  ],
  night: [
    { title: '🌙 Night Walk', desc: 'The city transforms after dark', icon: '🌙' },
    { title: '✨ City Lights', desc: 'Illuminated streets and atmosphere', icon: '✨' },
  ],
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  if (h >= 17 && h < 21) return 'evening';
  return 'night';
}

function getDurations(time: string): string[] {
  switch (time) {
    case '25min': return ['10 min', '10 min', '10 min'];
    case '1h': return ['15 min', '20 min', '15 min', '10 min'];
    case '2h': return ['20 min', '25 min', '20 min', '25 min', '15 min', '15 min'];
    case 'evening': return ['15 min', '25 min', '30 min', '25 min', '35 min', '20 min', '15 min'];
    case 'day': return ['20 min', '30 min', '45 min', '30 min', '50 min', '30 min', '25 min', '20 min', '15 min'];
    default: return ['15 min', '20 min', '15 min'];
  }
}

function getPlaceTypes(params: RouteParams): string[][] {
  const { time, energy, budget, vibe, weather } = params;
  const isRainy = weather?.main?.toLowerCase().includes('rain') || weather?.description?.toLowerCase().includes('rain');
  const timeOfDay = getTimeOfDay();
  const isNight = timeOfDay === 'night';
  const isMorning = timeOfDay === 'morning';
  const isEvening = timeOfDay === 'evening';

  // Short route - 25 min
  if (time === '25min') {
    if (isRainy) return [['coffee'], ['indoor'], ['dessert']];
    if (isMorning) return [['breakfast'], ['walk'], ['coffee']];
    if (isNight) return [['night'], ['coffee'], ['walk']];
    if (budget === 'free') return [['walk'], ['viewpoint'], ['park']];
    return [['coffee'], ['walk'], ['dessert']];
  }

  // 1 hour
  if (time === '1h') {
    if (isMorning) return [['breakfast'], ['park'], ['coffee'], ['walk']];
    if (isNight) return [['night'], ['walk'], ['nightlife'], ['walk']];
    if (vibe === 'cozy') return [['coffee'], ['walk'], ['dessert'], ['indoor']];
    if (vibe === 'cultural') return [['culture'], ['walk'], ['coffee'], ['photo']];
    if (isRainy) return [['coffee'], ['indoor'], ['dessert'], ['culture']];
    if (energy === 'high') return [['walk'], ['viewpoint'], ['coffee'], ['park']];
    return [['coffee'], ['walk'], ['viewpoint'], ['dessert']];
  }

  // 2-3 hours
  if (time === '2h') {
    if (isNight || vibe === 'nightlife') return [['restaurant'], ['walk'], ['night'], ['nightlife'], ['walk'], ['dessert']];
    if (isMorning) return [['breakfast'], ['park'], ['coffee'], ['walk'], ['viewpoint'], ['coffee']];
    if (budget === '50') return [['coffee'], ['walk'], ['premium'], ['viewpoint'], ['dessert'], ['photo']];
    if (budget === 'free') return [['park'], ['walk'], ['viewpoint'], ['walk'], ['park'], ['photo']];
    if (isRainy) return [['coffee'], ['indoor'], ['culture'], ['coffee'], ['dessert'], ['indoor']];
    if (energy === 'low') return [['coffee'], ['park'], ['dessert'], ['walk'], ['coffee'], ['photo']];
    return [['coffee'], ['walk'], ['culture'], ['park'], ['dessert'], ['photo']];
  }

  // Evening
  if (time === 'evening') {
    if (vibe === 'nightlife') return [['restaurant'], ['walk'], ['night'], ['nightlife'], ['walk'], ['nightlife'], ['walk']];
    if (budget === '50') return [['coffee'], ['walk'], ['premium'], ['walk'], ['viewpoint'], ['dessert'], ['nightlife']];
    if (isEvening || isNight) return [['restaurant'], ['walk'], ['night'], ['viewpoint'], ['nightlife'], ['walk'], ['dessert']];
    return [['coffee'], ['walk'], ['restaurant'], ['park'], ['viewpoint'], ['dessert'], ['walk']];
  }

  // Full day
  if (isMorning) {
    return [['breakfast'], ['park'], ['walk'], ['culture'], ['restaurant'], ['coffee'], ['viewpoint'], ['dessert'], ['walk']];
  }
  return [['coffee'], ['walk'], ['culture'], ['park'], ['restaurant'], ['viewpoint'], ['dessert'], ['walk'], ['photo']];
}

export function generateRoute(params: RouteParams): RouteStep[] {
  const placeTypes = getPlaceTypes(params);
  const durations = getDurations(params.time);

  const steps: RouteStep[] = placeTypes.map((types, i) => {
    const type = pick(types);
    const templates = placeTemplates[type as keyof typeof placeTemplates] || placeTemplates.walk;
    const template = pick(templates);
    const dur = durations[i] || '15 min';

    let desc = template.desc;
    if (params.city && Math.random() > 0.65) {
      const cityShort = params.city.split(',')[0].trim();
      desc = desc + ` in ${cityShort}`;
    }

    // Contextual tips
    let tip: string | undefined;
    if (params.company === 'date' && Math.random() > 0.6) tip = '💝 Perfect for two';
    else if (params.company === 'family' && Math.random() > 0.6) tip = '👨‍👩‍👧 Family-friendly';
    else if (params.company === 'friends' && Math.random() > 0.6) tip = '👥 Great with friends';
    else if (params.energy === 'low' && Math.random() > 0.7) tip = '🧘 Take your time';
    else if (params.vibe === 'cinematic' && Math.random() > 0.7) tip = '📸 Photo opportunity';

    return {
      id: i,
      title: template.title,
      description: desc,
      duration: dur,
      icon: template.icon,
      completed: false,
      tip,
    };
  });

  return steps;
}

export function calculatePoints(steps: RouteStep[], isLongRoute: boolean): number {
  const completed = steps.filter(s => s.completed).length;
  const pointsPerCheckpoint = isLongRoute ? 20 : 10;
  const bonus = completed === steps.length ? 25 : 0;
  return completed * pointsPerCheckpoint + bonus;
}

export function isLongRoute(time: string): boolean {
  return time === 'evening' || time === 'day';
}

export function generateRouteTitle(vibe: string, lang: string): string {
  const titles: Record<string, Record<string, string>> = {
    cozy: { en: 'Cozy Journey', ru: 'Уютная прогулка', de: 'Gemütliche Tour', es: 'Viaje acogedor', pt: 'Passeio aconchegante', cs: 'Útulná cesta' },
    cinematic: { en: 'Cinematic Walk', ru: 'Кинематографичный маршрут', de: 'Filmische Tour', es: 'Paseo cinematográfico', pt: 'Passeio cinematográfico', cs: 'Filmová procházka' },
    calm: { en: 'Peaceful Route', ru: 'Спокойный маршрут', de: 'Ruhige Route', es: 'Ruta tranquila', pt: 'Rota tranquila', cs: 'Klidná trasa' },
    aesthetic: { en: 'Aesthetic Trail', ru: 'Эстетичный маршрут', de: 'Ästhetische Route', es: 'Ruta estética', pt: 'Trilha estética', cs: 'Estetická cesta' },
    energetic: { en: 'Active Discovery', ru: 'Активное открытие', de: 'Aktive Entdeckung', es: 'Descubrimiento activo', pt: 'Descoberta ativa', cs: 'Aktivní objevování' },
    nightlife: { en: 'Night Experience', ru: 'Ночной маршрут', de: 'Nachterlebnis', es: 'Experiencia nocturna', pt: 'Experiência noturna', cs: 'Noční zážitek' },
    cultural: { en: 'Cultural Journey', ru: 'Культурный маршрут', de: 'Kulturelle Reise', es: 'Viaje cultural', pt: 'Jornada cultural', cs: 'Kulturní cesta' },
    exploration: { en: 'City Exploration', ru: 'Городское исследование', de: 'Stadterkundung', es: 'Exploración urbana', pt: 'Exploração urbana', cs: 'Průzkum města' },
  };
  return titles[vibe]?.[lang] || titles[vibe]?.['en'] || 'City Journey';
}
