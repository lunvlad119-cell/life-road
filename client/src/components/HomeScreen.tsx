import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wind, Droplets, MapPin, Search, X } from 'lucide-react';
import { useStore } from '../store';
import { t, getAtmosphericPhrase } from '../i18n';
import { fetchWeather, getTimeOfDay, getWeatherEmoji } from '../weather';

function getCtx(w: string | null, tod: string, lang: string): {emoji:string;label:string;vibe:string}[] {
  const r = w?.toLowerCase()||'';
  if(r.includes('rain')) return [{emoji:'☔',label:t('ctx.rainy',lang as any),vibe:'cozy'},{emoji:'☕',label:t('ctx.cozy',lang as any),vibe:'cozy'},{emoji:'📚',label:t('ctx.indoor',lang as any),vibe:'calm'}];
  if(tod==='night') return [{emoji:'🌙',label:t('ctx.night',lang as any),vibe:'cinematic'},{emoji:'✨',label:t('ctx.citylights',lang as any),vibe:'nightlife'},{emoji:'🍃',label:t('ctx.evening',lang as any),vibe:'calm'}];
  if(tod==='morning') return [{emoji:'☕',label:t('ctx.morning',lang as any),vibe:'cozy'},{emoji:'🌅',label:t('ctx.freshstart',lang as any),vibe:'energetic'},{emoji:'🚶',label:t('ctx.quietwalk',lang as any),vibe:'calm'}];
  if(tod==='sunset'||tod==='evening') return [{emoji:'🌇',label:t('ctx.golden',lang as any),vibe:'aesthetic'},{emoji:'🌃',label:t('ctx.evening',lang as any),vibe:'cinematic'},{emoji:'🍸',label:t('vibe.nightlife',lang as any),vibe:'nightlife'}];
  return [{emoji:'☀️',label:t('ctx.sunny',lang as any),vibe:'energetic'},{emoji:'🌿',label:t('vibe.calm',lang as any),vibe:'calm'},{emoji:'📸',label:t('vibe.aesthetic',lang as any),vibe:'aesthetic'}];
}

export default function HomeScreen() {
  const { weather, setWeather, weatherCity, setWeatherCity, lang, theme, setShowCreateFlow, setSelectedVibe } = useStore();
  const [phrase, setPhrase] = useState('');
  const [pv, setPv] = useState(true);
  const [ci, setCi] = useState('');
  const [showCi, setShowCi] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const tod = getTimeOfDay();
  const dk = theme === 'dark';

  const load = useCallback(async (c: string) => {
    const d = await fetchWeather(c);
    if (d) { setWeather(d); setWeatherCity(d.cityName); }
  }, [setWeather, setWeatherCity]);

  // On mount: try geolocation first, fallback to stored city or 'London'
  useEffect(() => {
    if (weatherCity) {
      load(weatherCity);
      return;
    }
    setGeoLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const res = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&appid=ad09675fceb85c37c197e8e7a41ba81a&units=metric`
            );
            if (res.ok) {
              const data = await res.json();
              const wd = {
                temp: Math.round(data.main.temp),
                feelsLike: Math.round(data.main.feels_like),
                description: data.weather[0]?.description || '',
                icon: data.weather[0]?.icon || '01d',
                windSpeed: data.wind?.speed || 0,
                humidity: data.main?.humidity || 0,
                clouds: data.clouds?.all || 0,
                main: data.weather[0]?.main || '',
                cityName: data.name,
                sunrise: data.sys?.sunrise || 0,
                sunset: data.sys?.sunset || 0,
              };
              setWeather(wd);
              setWeatherCity(wd.cityName);
            } else {
              load('London');
            }
          } catch {
            load('London');
          }
          setGeoLoading(false);
        },
        () => { load('London'); setGeoLoading(false); },
        { timeout: 5000 }
      );
    } else {
      load('London');
      setGeoLoading(false);
    }
  }, []);

  useEffect(() => {
    const u = () => { setPv(false); setTimeout(() => { setPhrase(getAtmosphericPhrase(weather?.main||'clear',tod,lang)); setPv(true); },400); };
    u(); const i = setInterval(u,12000); return ()=>clearInterval(i);
  }, [weather, lang, tod]);

  const gk = `home.greeting.${tod==='sunset'?'evening':tod}`;
  const ctx = getCtx(weather?.main||null,tod,lang);
  const submitCity = () => { if(ci.trim()){load(ci.trim());setCi('');setShowCi(false);} };

  const accent = dk ? 'text-[#d4a574]' : 'text-[#8b6347]';
  const card = dk ? 'bg-[#231f1d] border border-[#3a3230]' : 'bg-white border border-[#ede5dc] shadow-sm shadow-black/3';
  const muted = dk ? 'text-white/40' : 'text-[#b5a99e]';
  const txt = dk ? 'text-[#f5efe9]' : 'text-[#2d2420]';
  const sub2 = dk ? 'text-white/55' : 'text-[#8a7d74]';

  return (
    <div className="relative h-full overflow-y-auto pb-28">
      <div className="relative z-10 px-6 pt-14">
        {/* Top row: Brand + City selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-start justify-between mb-1"
        >
          {/* Brand Name — Big & Bold */}
          <h2
            className={`text-[42px] font-bold leading-none tracking-[0.01em] ${accent}`}
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Life Road
          </h2>

          {/* City selector — top right */}
          <button
            onClick={() => setShowCi(!showCi)}
            className={`flex items-center gap-1.5 mt-1 px-3 py-1.5 rounded-full transition-all ${
              dk ? 'bg-white/8 hover:bg-white/12' : 'bg-[#ede5dc] hover:bg-[#e4dbd2]'
            }`}
          >
            <MapPin size={12} strokeWidth={2} className={accent} />
            <span className={`text-[12px] font-semibold ${dk ? 'text-white/70' : 'text-[#8a7d74]'}`}>
              {geoLoading ? '...' : (weather?.cityName || '—')}
            </span>
          </button>
        </motion.div>

        {/* City search dropdown */}
        <AnimatePresence>
          {showCi && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-4"
            >
              <div className={`rounded-2xl p-4 mt-2 ${card}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Search size={14} strokeWidth={2} className={muted} />
                  <span className={`text-[12px] font-semibold ${sub2}`}>
                    {lang === 'ru' ? 'Найти город' : 'Find your city'}
                  </span>
                  <button onClick={() => setShowCi(false)} className={`ml-auto p-1 rounded-full ${dk ? 'hover:bg-white/10' : 'hover:bg-[#ede5dc]'}`}>
                    <X size={14} className={muted} />
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    value={ci}
                    onChange={e => setCi(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && submitCity()}
                    placeholder={t('create.city.placeholder', lang)}
                    className={`flex-1 rounded-xl px-3 py-2.5 text-sm outline-none ${
                      dk
                        ? 'bg-white/6 border border-white/10 text-white placeholder-white/30'
                        : 'bg-[#f5efe9] border border-[#ede5dc] text-[#2d2420] placeholder-[#b5a99e]'
                    }`}
                    autoFocus
                  />
                  <button
                    onClick={submitCity}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#c9956b] to-[#a3705a] text-white"
                  >
                    OK
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <h1 className={`text-[26px] font-light leading-tight ${txt}`} style={{ fontFamily: "'Playfair Display', serif" }}>
            {t(gk, lang)}
          </h1>
        </motion.div>

        {/* AI Phrase */}
        <div className="mt-2.5 mb-6 h-5">
          <AnimatePresence mode="wait">
            {pv && (
              <motion.p
                key={phrase}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className={`text-[13px] italic ${sub2}`}
              >
                "{phrase}"
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Weather Card — no city header inside, just data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`rounded-2xl p-5 mb-5 ${card}`}
        >
          {weather ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-[32px] leading-none">{getWeatherEmoji(weather.main)}</span>
                <div>
                  <span className={`text-[32px] font-light leading-none ${txt}`}>{weather.temp}°</span>
                  <p className={`text-xs capitalize mt-1 ${muted}`}>{weather.description}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className={`flex items-center gap-2 justify-end ${muted}`}>
                  <Wind size={12} strokeWidth={2} />
                  <span className="text-xs">{weather.windSpeed} m/s</span>
                </div>
                <div className={`flex items-center gap-2 justify-end ${muted}`}>
                  <Droplets size={12} strokeWidth={2} />
                  <span className="text-xs">{weather.humidity}%</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center py-8">
              <div className={`w-5 h-5 border-2 rounded-full animate-spin ${dk ? 'border-white/20 border-t-[#c9956b]' : 'border-[#ede5dc] border-t-[#c9956b]'}`} />
            </div>
          )}
        </motion.div>

        {/* CTA — Big */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowCreateFlow(true)}
          className="w-full rounded-3xl py-6 px-6 flex flex-col items-center gap-3 group transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-[#c9956b] via-[#b8845e] to-[#a3705a] shadow-xl shadow-[#c9956b]/25"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
            <Sparkles size={26} strokeWidth={2} className="text-white" />
          </div>
          <p className="text-white font-bold text-[18px]">{t('home.start', lang)}</p>
          <p className="text-white/60 text-[13px]">{t('home.start.sub', lang)}</p>
        </motion.button>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-5 mt-4"
        >
          {(lang === 'ru'
            ? [
                { emoji: '🗺️', word: 'Маршруты' },
                { emoji: '🌤️', word: 'Погода' },
                { emoji: '✨', word: 'Атмосфера' },
              ]
            : [
                { emoji: '🗺️', word: 'Routes' },
                { emoji: '🌤️', word: 'Weather' },
                { emoji: '✨', word: 'Atmosphere' },
              ]
          ).map((b, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="text-[15px]">{b.emoji}</span>
              <span className={`text-[12px] font-medium ${sub2}`}>{b.word}</span>
            </div>
          ))}
        </motion.div>

        {/* Context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6"
        >
          <p className={`text-[10px] uppercase tracking-[0.2em] font-bold mb-3 ${muted}`}>
            {t('home.contextual', lang)}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {ctx.map((b, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setSelectedVibe(b.vibe); setShowCreateFlow(true); }}
                className={`rounded-xl py-3.5 flex flex-col items-center gap-2 transition-all ${
                  dk
                    ? 'bg-[#231f1d] border border-[#3a3230] hover:bg-[#2a2524]'
                    : 'bg-white border border-[#ede5dc] hover:shadow-md'
                }`}
              >
                <span className="text-[22px] leading-none">{b.emoji}</span>
                <span className={`text-[11px] font-medium leading-none ${sub2}`}>{b.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
