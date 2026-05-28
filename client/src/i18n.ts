export type Lang = 'en' | 'ru' | 'de' | 'es' | 'pt' | 'cs';

const translations: Record<string, Record<Lang, string>> = {
  // Navigation
  'nav.home': { en: 'Home', ru: 'Главная', de: 'Home', es: 'Inicio', pt: 'Início', cs: 'Domů' },
  'nav.explore': { en: 'Explore', ru: 'Маршруты', de: 'Entdecken', es: 'Explorar', pt: 'Explorar', cs: 'Průzkum' },
  'nav.library': { en: 'Memories', ru: 'Воспоминания', de: 'Erinnerungen', es: 'Recuerdos', pt: 'Memórias', cs: 'Vzpomínky' },
  'nav.vibe': { en: 'Vibe', ru: 'Атмосфера', de: 'Stimmung', es: 'Vibra', pt: 'Vibração', cs: 'Nálada' },
  'nav.profile': { en: 'Profile', ru: 'Профиль', de: 'Profil', es: 'Perfil', pt: 'Perfil', cs: 'Profil' },

  // Home
  'home.greeting.morning': { en: 'Good morning', ru: 'Доброе утро', de: 'Guten Morgen', es: 'Buenos días', pt: 'Bom dia', cs: 'Dobré ráno' },
  'home.greeting.afternoon': { en: 'Good afternoon', ru: 'Добрый день', de: 'Guten Tag', es: 'Buenas tardes', pt: 'Boa tarde', cs: 'Dobré odpoledne' },
  'home.greeting.evening': { en: 'Good evening', ru: 'Добрый вечер', de: 'Guten Abend', es: 'Buenas noches', pt: 'Boa noite', cs: 'Dobrý večer' },
  'home.greeting.night': { en: 'Good night', ru: 'Доброй ночи', de: 'Gute Nacht', es: 'Buenas noches', pt: 'Boa noite', cs: 'Dobrou noc' },
  'home.start': { en: 'Start Scenario', ru: 'Начать прогулку', de: 'Szenario starten', es: 'Iniciar escenario', pt: 'Iniciar cenário', cs: 'Zahájit scénář' },
  'home.start.sub': { en: 'AI-powered city experience', ru: 'Атмосферный маршрут с ИИ', de: 'KI-gestütztes Stadterlebnis', es: 'Experiencia urbana con IA', pt: 'Experiência urbana com IA', cs: 'Městský zážitek s AI' },
  'home.weather': { en: 'Now', ru: 'Сейчас', de: 'Jetzt', es: 'Ahora', pt: 'Agora', cs: 'Nyní' },
  'home.contextual': { en: 'For you now', ru: 'Для вас сейчас', de: 'Für dich jetzt', es: 'Para ti ahora', pt: 'Para você agora', cs: 'Pro tebe teď' },

  // Create flow
  'create.city': { en: 'Where to explore?', ru: 'Куда отправимся?', de: 'Wohin erkunden?', es: '¿Dónde explorar?', pt: 'Onde explorar?', cs: 'Kam na průzkum?' },
  'create.city.placeholder': { en: 'Search city...', ru: 'Найти город...', de: 'Stadt suchen...', es: 'Buscar ciudad...', pt: 'Buscar cidade...', cs: 'Hledat město...' },
  'create.time': { en: 'How much time?', ru: 'Сколько времени есть?', de: 'Wie viel Zeit?', es: '¿Cuánto tiempo?', pt: 'Quanto tempo?', cs: 'Kolik máš času?' },
  'create.energy': { en: 'Your energy today', ru: 'Ваше настроение сегодня', de: 'Deine Energie heute', es: 'Tu energía hoy', pt: 'Sua energia hoje', cs: 'Tvoje energie dnes' },
  'create.company': { en: 'Who\'s with you?', ru: 'С кем идёте?', de: 'Wer ist dabei?', es: '¿Con quién vas?', pt: 'Com quem vai?', cs: 'S kým jdeš?' },
  'create.budget': { en: 'Budget', ru: 'Бюджет', de: 'Budget', es: 'Presupuesto', pt: 'Orçamento', cs: 'Rozpočet' },
  'create.vibe': { en: 'What vibe?', ru: 'Какую атмосферу хотите?', de: 'Welche Stimmung?', es: '¿Qué ambiente?', pt: 'Qual clima?', cs: 'Jaká nálada?' },
  'create.generate': { en: 'Create Experience', ru: 'Создать маршрут', de: 'Erlebnis erstellen', es: 'Crear experiencia', pt: 'Criar experiência', cs: 'Vytvořit zážitek' },
  'create.next': { en: 'Continue', ru: 'Далее', de: 'Weiter', es: 'Continuar', pt: 'Continuar', cs: 'Pokračovat' },

  // Time options
  'time.25min': { en: '25–30 min', ru: '25–30 мин', de: '25–30 Min', es: '25–30 min', pt: '25–30 min', cs: '25–30 min' },
  'time.1h': { en: '1 hour', ru: '1 час', de: '1 Stunde', es: '1 hora', pt: '1 hora', cs: '1 hodina' },
  'time.2h': { en: '2–3 hours', ru: '2–3 часа', de: '2–3 Stunden', es: '2–3 horas', pt: '2–3 horas', cs: '2–3 hodiny' },
  'time.evening': { en: 'Evening', ru: 'Весь вечер', de: 'Abend', es: 'Noche', pt: 'Noite', cs: 'Večer' },
  'time.day': { en: 'Full day', ru: 'Весь день', de: 'Ganzer Tag', es: 'Todo el día', pt: 'O dia todo', cs: 'Celý den' },

  // Energy - natural language
  'energy.low': { en: 'Relaxed', ru: 'Спокойно', de: 'Entspannt', es: 'Relajado', pt: 'Relaxado', cs: 'Klidně' },
  'energy.medium': { en: 'Balanced', ru: 'В меру активно', de: 'Ausgewogen', es: 'Equilibrado', pt: 'Equilibrado', cs: 'Vyváženě' },
  'energy.high': { en: 'Active', ru: 'Активно', de: 'Aktiv', es: 'Activo', pt: 'Ativo', cs: 'Aktivně' },

  // Company
  'company.solo': { en: 'Solo', ru: 'Один', de: 'Allein', es: 'Solo', pt: 'Sozinho', cs: 'Sám' },
  'company.friends': { en: 'Friends', ru: 'С друзьями', de: 'Freunde', es: 'Amigos', pt: 'Amigos', cs: 'Přátelé' },
  'company.family': { en: 'Family', ru: 'С семьёй', de: 'Familie', es: 'Familia', pt: 'Família', cs: 'Rodina' },
  'company.date': { en: 'Date', ru: 'Романтика', de: 'Date', es: 'Cita', pt: 'Encontro', cs: 'Rande' },

  // Budget
  'budget.free': { en: 'Free', ru: 'Бесплатно', de: 'Kostenlos', es: 'Gratis', pt: 'Grátis', cs: 'Zdarma' },
  'budget.10': { en: 'Under 10€', ru: 'До 10€', de: 'Unter 10€', es: 'Menos de 10€', pt: 'Até 10€', cs: 'Do 10€' },
  'budget.40': { en: '20–40€', ru: '20–40€', de: '20–40€', es: '20–40€', pt: '20–40€', cs: '20–40€' },
  'budget.50': { en: '50€+', ru: 'Премиум', de: '50€+', es: '50€+', pt: '50€+', cs: '50€+' },

  // Vibes - natural language
  'vibe.cozy': { en: 'Cozy', ru: 'Уютно', de: 'Gemütlich', es: 'Acogedor', pt: 'Aconchegante', cs: 'Útulně' },
  'vibe.cinematic': { en: 'Cinematic', ru: 'Как в кино', de: 'Filmisch', es: 'Cinematográfico', pt: 'Cinematográfico', cs: 'Filmově' },
  'vibe.calm': { en: 'Calm', ru: 'Тихо', de: 'Ruhig', es: 'Tranquilo', pt: 'Calmo', cs: 'Klidně' },
  'vibe.aesthetic': { en: 'Aesthetic', ru: 'Эстетика', de: 'Ästhetisch', es: 'Estético', pt: 'Estético', cs: 'Esteticky' },
  'vibe.energetic': { en: 'Energetic', ru: 'Динамично', de: 'Energetisch', es: 'Enérgico', pt: 'Energético', cs: 'Energicky' },
  'vibe.nightlife': { en: 'Nightlife', ru: 'Ночная жизнь', de: 'Nachtleben', es: 'Vida nocturna', pt: 'Vida noturna', cs: 'Noční život' },
  'vibe.cultural': { en: 'Cultural', ru: 'Культура', de: 'Kulturell', es: 'Cultural', pt: 'Cultural', cs: 'Kulturně' },
  'vibe.exploration': { en: 'Discovery', ru: 'Открытия', de: 'Entdeckung', es: 'Descubrimiento', pt: 'Descoberta', cs: 'Objevování' },

  // Scenario
  'scenario.generating': { en: 'Creating your experience...', ru: 'Готовим атмосферный маршрут...', de: 'Erlebnis wird erstellt...', es: 'Creando experiencia...', pt: 'Criando experiência...', cs: 'Vytváříme zážitek...' },
  'scenario.visited': { en: 'Done', ru: 'Готово', de: 'Fertig', es: 'Hecho', pt: 'Feito', cs: 'Hotovo' },
  'scenario.complete': { en: 'Complete Route', ru: 'Завершить маршрут', de: 'Route abschließen', es: 'Completar ruta', pt: 'Concluir rota', cs: 'Dokončit trasu' },
  'scenario.checkpoint': { en: 'checkpoint', ru: 'точка', de: 'Checkpoint', es: 'punto', pt: 'ponto', cs: 'bod' },
  'scenario.checkpoints': { en: 'checkpoints', ru: 'точки', de: 'Checkpoints', es: 'puntos', pt: 'pontos', cs: 'body' },

  // Completion
  'complete.title': { en: 'Amazing Journey!', ru: 'Отличная прогулка!', de: 'Tolle Reise!', es: '¡Viaje increíble!', pt: 'Jornada incrível!', cs: 'Úžasná cesta!' },
  'complete.points': { en: 'points', ru: 'баллов', de: 'Punkte', es: 'puntos', pt: 'pontos', cs: 'bodů' },
  'complete.home': { en: 'Back Home', ru: 'На главную', de: 'Zurück', es: 'Volver', pt: 'Voltar', cs: 'Zpět' },
  'complete.save': { en: 'Save Memory', ru: 'Сохранить', de: 'Speichern', es: 'Guardar', pt: 'Salvar', cs: 'Uložit' },

  // Library
  'library.title': { en: 'Your Memories', ru: 'Ваши воспоминания', de: 'Deine Erinnerungen', es: 'Tus recuerdos', pt: 'Suas memórias', cs: 'Tvé vzpomínky' },
  'library.empty': { en: 'No memories yet', ru: 'Пока нет воспоминаний', de: 'Noch keine Erinnerungen', es: 'Sin recuerdos aún', pt: 'Sem memórias ainda', cs: 'Zatím žádné vzpomínky' },
  'library.empty.sub': { en: 'Complete routes to create memories', ru: 'Завершите маршрут, чтобы создать воспоминание', de: 'Schließe Routen ab', es: 'Completa rutas para crear recuerdos', pt: 'Complete rotas para criar memórias', cs: 'Dokončete trasy' },
  'library.addphoto': { en: 'Add Photo', ru: 'Добавить фото', de: 'Foto hinzufügen', es: 'Añadir foto', pt: 'Adicionar foto', cs: 'Přidat foto' },
  'library.delete': { en: 'Delete', ru: 'Удалить', de: 'Löschen', es: 'Eliminar', pt: 'Excluir', cs: 'Smazat' },
  'library.limit': { en: 'Memory limit reached (3 free)', ru: 'Достигнут лимит (3 бесплатно)', de: 'Limit erreicht (3 gratis)', es: 'Límite alcanzado (3 gratis)', pt: 'Limite atingido (3 grátis)', cs: 'Limit dosažen (3 zdarma)' },
  'library.deleteconfirm': { en: 'Delete this memory?', ru: 'Удалить это воспоминание?', de: 'Diese Erinnerung löschen?', es: '¿Eliminar este recuerdo?', pt: 'Excluir esta memória?', cs: 'Smazat tuto vzpomínku?' },

  // Profile
  'profile.title': { en: 'Your Profile', ru: 'Ваш профиль', de: 'Dein Profil', es: 'Tu perfil', pt: 'Seu perfil', cs: 'Tvůj profil' },
  'profile.routes': { en: 'Routes', ru: 'Маршруты', de: 'Routen', es: 'Rutas', pt: 'Rotas', cs: 'Trasy' },
  'profile.points': { en: 'Points', ru: 'Очки', de: 'Punkte', es: 'Puntos', pt: 'Pontos', cs: 'Body' },
  'profile.discoveries': { en: 'Places', ru: 'Места', de: 'Orte', es: 'Lugares', pt: 'Lugares', cs: 'Místa' },
  'profile.memories_count': { en: 'Memories', ru: 'Воспоминания', de: 'Erinnerungen', es: 'Recuerdos', pt: 'Memórias', cs: 'Vzpomínky' },
  'profile.language': { en: 'Language', ru: 'Язык', de: 'Sprache', es: 'Idioma', pt: 'Idioma', cs: 'Jazyk' },
  'profile.theme': { en: 'Theme', ru: 'Оформление', de: 'Design', es: 'Tema', pt: 'Tema', cs: 'Téma' },
  'profile.theme.dark': { en: 'Dark', ru: 'Тёмное', de: 'Dunkel', es: 'Oscuro', pt: 'Escuro', cs: 'Tmavé' },
  'profile.theme.light': { en: 'Light', ru: 'Светлое', de: 'Hell', es: 'Claro', pt: 'Claro', cs: 'Světlé' },
  'profile.achievements': { en: 'Achievements', ru: 'Достижения', de: 'Erfolge', es: 'Logros', pt: 'Conquistas', cs: 'Úspěchy' },
  'profile.avatar': { en: 'Change avatar', ru: 'Сменить аватар', de: 'Avatar ändern', es: 'Cambiar avatar', pt: 'Mudar avatar', cs: 'Změnit avatar' },

  // Achievements
  'achievement.nightexplorer': { en: 'Night Owl', ru: 'Ночной странник', de: 'Nachteule', es: 'Búho nocturno', pt: 'Coruja noturna', cs: 'Noční sova' },
  'achievement.rainwalker': { en: 'Rain Walker', ru: 'Под дождём', de: 'Regenwanderer', es: 'Bajo la lluvia', pt: 'Sob a chuva', cs: 'V dešti' },
  'achievement.sunsethunter': { en: 'Sunset Chaser', ru: 'За закатом', de: 'Sonnenuntergangsjäger', es: 'Cazador de atardeceres', pt: 'Caçador de pôr do sol', cs: 'Lovec západů' },
  'achievement.coffeelover': { en: 'Coffee Lover', ru: 'Кофеман', de: 'Kaffeeliebhaber', es: 'Amante del café', pt: 'Amante do café', cs: 'Milovník kávy' },
  'achievement.citydiscoverer': { en: 'Explorer', ru: 'Исследователь', de: 'Entdecker', es: 'Explorador', pt: 'Explorador', cs: 'Průzkumník' },

  // Vibe screen
  'vibe.title': { en: 'City Vibe', ru: 'Атмосфера', de: 'Stadtstimmung', es: 'Vibra urbana', pt: 'Vibração', cs: 'Nálada města' },
  'vibe.current': { en: 'Right now', ru: 'Прямо сейчас', de: 'Gerade jetzt', es: 'Ahora mismo', pt: 'Agora mesmo', cs: 'Právě teď' },
  'vibe.citymoods': { en: 'Moods', ru: 'Настроения', de: 'Stimmungen', es: 'Estados', pt: 'Humores', cs: 'Nálady' },
  'vibe.pulse': { en: 'City Pulse', ru: 'Пульс города', de: 'Stadtpuls', es: 'Pulso urbano', pt: 'Pulso urbano', cs: 'Puls města' },

  // Explore / Daily
  'explore.title': { en: 'Daily Routes', ru: 'Маршруты дня', de: 'Tagesrouten', es: 'Rutas del día', pt: 'Rotas do dia', cs: 'Denní trasy' },
  'explore.subtitle': { en: 'Pick one experience today', ru: 'Выберите одно впечатление', de: 'Wähle ein Erlebnis', es: 'Elige una experiencia', pt: 'Escolha uma experiência', cs: 'Vyber si jeden zážitek' },
  'explore.refresh': { en: 'New routes in', ru: 'Обновление через', de: 'Neue Routen in', es: 'Nuevas rutas en', pt: 'Novas rotas em', cs: 'Nové trasy za' },
  'explore.locked': { en: 'Locked until refresh', ru: 'Заблокировано до обновления', de: 'Bis zum Refresh gesperrt', es: 'Bloqueado hasta actualizar', pt: 'Bloqueado até atualizar', cs: 'Zamčeno do obnovení' },
  'explore.selected': { en: 'Selected', ru: 'Выбрано', de: 'Ausgewählt', es: 'Seleccionado', pt: 'Selecionado', cs: 'Vybráno' },

  // Contextual buttons
  'ctx.night': { en: 'Night Walk', ru: 'Ночная прогулка', de: 'Nachtspaziergang', es: 'Paseo nocturno', pt: 'Passeio noturno', cs: 'Noční procházka' },
  'ctx.citylights': { en: 'City Lights', ru: 'Огни города', de: 'Stadtlichter', es: 'Luces urbanas', pt: 'Luzes da cidade', cs: 'Světla města' },
  'ctx.evening': { en: 'Calm Evening', ru: 'Спокойный вечер', de: 'Ruhiger Abend', es: 'Noche tranquila', pt: 'Noite calma', cs: 'Klidný večer' },
  'ctx.morning': { en: 'Morning Coffee', ru: 'Утренний кофе', de: 'Morgenkaffee', es: 'Café matutino', pt: 'Café da manhã', cs: 'Ranní káva' },
  'ctx.freshstart': { en: 'Fresh Start', ru: 'Свежее утро', de: 'Frischer Start', es: 'Nuevo comienzo', pt: 'Novo começo', cs: 'Čerstvý start' },
  'ctx.quietwalk': { en: 'Quiet Walk', ru: 'Тихая прогулка', de: 'Ruhiger Spaziergang', es: 'Paseo tranquilo', pt: 'Passeio tranquilo', cs: 'Tichá procházka' },
  'ctx.rainy': { en: 'Rainy Mood', ru: 'Дождливое настроение', de: 'Regenstimmung', es: 'Día de lluvia', pt: 'Clima chuvoso', cs: 'Deštivá nálada' },
  'ctx.cozy': { en: 'Cozy Places', ru: 'Уютные места', de: 'Gemütliche Orte', es: 'Lugares acogedores', pt: 'Lugares aconchegantes', cs: 'Útulná místa' },
  'ctx.indoor': { en: 'Indoor Vibes', ru: 'Внутри', de: 'Drinnen', es: 'Interior', pt: 'Interior', cs: 'Uvnitř' },
  'ctx.sunny': { en: 'Sunny Day', ru: 'Солнечный день', de: 'Sonniger Tag', es: 'Día soleado', pt: 'Dia ensolarado', cs: 'Slunečný den' },
  'ctx.golden': { en: 'Golden Hour', ru: 'Золотой час', de: 'Goldene Stunde', es: 'Hora dorada', pt: 'Hora dourada', cs: 'Zlatá hodinka' },
};

export function t(key: string, lang: Lang): string {
  return translations[key]?.[lang] || translations[key]?.['en'] || key;
}

export function getAtmosphericPhrase(weather: string, timeOfDay: string, lang: Lang): string {
  const phrases: Record<string, Record<Lang, string[]>> = {
    'clear_day': {
      en: ['Perfect for exploring.', 'The city awaits.', 'Beautiful day ahead.'],
      ru: ['Идеально для прогулки.', 'Город ждёт вас.', 'Прекрасный день.'],
      de: ['Perfekt zum Erkunden.', 'Die Stadt erwartet dich.', 'Ein schöner Tag.'],
      es: ['Perfecto para explorar.', 'La ciudad te espera.', 'Hermoso día.'],
      pt: ['Perfeito para explorar.', 'A cidade te espera.', 'Lindo dia.'],
      cs: ['Perfektní na průzkum.', 'Město čeká.', 'Krásný den.'],
    },
    'clear_night': {
      en: ['The city glows tonight.', 'Night vibes are calling.', 'A cinematic evening.'],
      ru: ['Город светится.', 'Зовёт ночная атмосфера.', 'Кинематографичный вечер.'],
      de: ['Die Stadt leuchtet.', 'Nachtstimmung ruft.', 'Ein filmischer Abend.'],
      es: ['La ciudad brilla.', 'La noche te llama.', 'Una noche de película.'],
      pt: ['A cidade brilha.', 'A noite chama.', 'Uma noite cinematográfica.'],
      cs: ['Město září.', 'Noční atmosféra volá.', 'Filmový večer.'],
    },
    'rain': {
      en: ['Cozy weather for cafés.', 'Rain makes the city magical.', 'Perfect for indoor gems.'],
      ru: ['Уютная погода для кафе.', 'Дождь делает город волшебным.', 'Идеально для уютных мест.'],
      de: ['Gemütliches Wetter für Cafés.', 'Regen macht die Stadt magisch.', 'Perfekt für drinnen.'],
      es: ['Clima acogedor para cafés.', 'La lluvia hace la ciudad mágica.', 'Perfecto para interiores.'],
      pt: ['Clima aconchegante para cafés.', 'A chuva torna a cidade mágica.', 'Perfeito para lugares internos.'],
      cs: ['Útulné počasí na kavárny.', 'Déšť dělá město kouzelným.', 'Ideální na vnitřní místa.'],
    },
    'sunset': {
      en: ['Golden hour magic.', 'Chase the sunset.', 'The light is perfect.'],
      ru: ['Магия золотого часа.', 'За закатом.', 'Идеальный свет.'],
      de: ['Magische goldene Stunde.', 'Jage den Sonnenuntergang.', 'Das Licht ist perfekt.'],
      es: ['Magia de la hora dorada.', 'Persigue el atardecer.', 'La luz es perfecta.'],
      pt: ['Magia da hora dourada.', 'Persiga o pôr do sol.', 'A luz está perfeita.'],
      cs: ['Kouzlo zlaté hodinky.', 'Za západem slunce.', 'Světlo je perfektní.'],
    },
    'cloudy': {
      en: ['Peaceful atmosphere.', 'Calm city energy.', 'Soft light, soft vibes.'],
      ru: ['Умиротворённая атмосфера.', 'Спокойная энергия города.', 'Мягкий свет, мягкие эмоции.'],
      de: ['Friedliche Atmosphäre.', 'Ruhige Stadtenergie.', 'Sanftes Licht, sanfte Vibes.'],
      es: ['Atmósfera tranquila.', 'Energía urbana calmada.', 'Luz suave, vibra suave.'],
      pt: ['Atmosfera tranquila.', 'Energia urbana calma.', 'Luz suave, vibrações suaves.'],
      cs: ['Pokojná atmosféra.', 'Klidná energie města.', 'Jemné světlo, jemná nálada.'],
    },
    'snow': {
      en: ['Winter wonderland.', 'Magical snowy vibes.', 'Time for warm places.'],
      ru: ['Зимняя сказка.', 'Волшебная снежная атмосфера.', 'Время для тёплых мест.'],
      de: ['Winterwunderland.', 'Magische Schneestimmung.', 'Zeit für warme Orte.'],
      es: ['País de las maravillas invernal.', 'Vibras nevadas mágicas.', 'Hora de lugares cálidos.'],
      pt: ['Maravilha do inverno.', 'Vibrações de neve mágicas.', 'Hora de lugares quentes.'],
      cs: ['Zimní pohádka.', 'Kouzelná sněhová atmosféra.', 'Čas na teplá místa.'],
    },
  };

  let key = 'cloudy';
  const w = weather.toLowerCase();
  if (w.includes('rain') || w.includes('drizzle')) key = 'rain';
  else if (w.includes('snow')) key = 'snow';
  else if (w.includes('clear') && timeOfDay === 'night') key = 'clear_night';
  else if (w.includes('clear')) key = 'clear_day';
  else if (timeOfDay === 'sunset') key = 'sunset';

  const arr = phrases[key]?.[lang] || phrases[key]?.['en'] || ['Explore.'];
  return arr[Math.floor(Math.random() * arr.length)];
}
