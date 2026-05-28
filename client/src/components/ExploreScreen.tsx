import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, Lock, RefreshCw, Check } from 'lucide-react';
import { useStore } from '../store';
import { t } from '../i18n';
import { MiniRoute, pickDailyRoutes, getCycleStart, getTimeRemaining, formatTimeRemaining } from '../miniRoutes';
import { getTimeOfDay } from '../weather';

export default function ExploreScreen() {
  const { lang, theme, weather, setShowRoute, setActiveRoute, setRouteCity, setRouteTitle, setSelectedVibe, dailyCycleStart, setDailyCycleStart, dailySelectedId, setDailySelectedId } = useStore();
  const dk = theme === 'dark';
  const txt = dk ? 'text-[#f5efe9]' : 'text-[#2d2420]';
  const sub = dk ? 'text-white/45' : 'text-[#8a7d74]';
  const muted = dk ? 'text-white/25' : 'text-[#c0b5aa]';

  const [remaining, setRemaining] = useState('');
  const [dailyRoutes, setDailyRoutes] = useState<MiniRoute[]>([]);

  // Initialize and refresh cycle
  useEffect(() => {
    const refresh = () => {
      const currentCycleStart = getCycleStart();
      // New cycle? Reset selection
      if (currentCycleStart !== dailyCycleStart) {
        setDailyCycleStart(currentCycleStart);
        setDailySelectedId(null);
      }
      const tod = getTimeOfDay();
      const routes = pickDailyRoutes(currentCycleStart, weather?.main || null, tod);
      setDailyRoutes(routes);
      setRemaining(formatTimeRemaining(getTimeRemaining(currentCycleStart)));
    };
    refresh();
    const interval = setInterval(refresh, 30000); // Update timer every 30s
    return () => clearInterval(interval);
  }, [weather, dailyCycleStart, setDailyCycleStart, setDailySelectedId]);

  const handleSelect = (route: MiniRoute) => {
    if (dailySelectedId && dailySelectedId !== route.id) return; // locked
    setDailySelectedId(route.id);
    setActiveRoute(route.steps.map(s => ({ ...s, completed: false })));
    setRouteCity(weather?.cityName || route.city);
    setRouteTitle(route.title[lang] || route.title.en);
    setSelectedVibe(route.vibe);
    setShowRoute(true);
  };

  return (
    <div className="relative h-full overflow-y-auto pb-28">
      <div className="relative z-10 px-6 pt-14">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className={`text-[26px] font-light mb-1 ${txt}`} style={{ fontFamily: "'Playfair Display', serif" }}>
            {t('explore.title', lang)}
          </h1>
          <p className={`text-[13px] mb-2 ${sub}`}>{t('explore.subtitle', lang)}</p>
        </motion.div>

        {/* Timer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`flex items-center gap-2 mb-6 px-3 py-2 rounded-xl self-start inline-flex ${dk ? 'bg-white/5' : 'bg-[#f0ebe5]'}`}
        >
          <RefreshCw size={12} strokeWidth={2} className={dk ? 'text-[#c9956b]' : 'text-[#a3705a]'} />
          <span className={`text-[11px] font-medium ${dk ? 'text-[#d4a574]' : 'text-[#8b6347]'}`}>
            {t('explore.refresh', lang)} {remaining}
          </span>
        </motion.div>

        {/* Route Cards */}
        <div className="space-y-4">
          {dailyRoutes.map((route, i) => {
            const isSelected = dailySelectedId === route.id;
            const isLocked = dailySelectedId !== null && !isSelected;

            return (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                className="relative"
              >
                {/* Lock Overlay */}
                {isLocked && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className={`absolute inset-0 z-10 rounded-2xl flex flex-col items-center justify-center gap-2 ${
                      dk ? 'bg-[#1a1614]/80 backdrop-blur-sm' : 'bg-[#faf7f4]/80 backdrop-blur-sm'
                    }`}
                  >
                    <Lock size={20} strokeWidth={2} className={dk ? 'text-white/20' : 'text-[#c0b5aa]'} />
                    <span className={`text-[11px] font-medium ${dk ? 'text-white/20' : 'text-[#c0b5aa]'}`}>
                      {t('explore.locked', lang)}
                    </span>
                  </motion.div>
                )}

                {/* Card */}
                <motion.button
                  whileTap={isLocked ? {} : { scale: 0.98 }}
                  onClick={() => handleSelect(route)}
                  disabled={isLocked}
                  className={`w-full rounded-2xl overflow-hidden text-left transition-all duration-300 ${
                    isSelected
                      ? (dk
                          ? 'bg-[#c9956b]/15 border-2 border-[#c9956b]/40'
                          : 'bg-[#c9956b]/8 border-2 border-[#c9956b]/30')
                      : (dk
                          ? 'bg-[#231f1d] border border-[#3a3230] hover:bg-[#2a2524]'
                          : 'bg-white border border-[#ede5dc] shadow-sm shadow-black/3 hover:shadow-md')
                  }`}
                >
                  <div className="p-5">
                    {/* Top Row */}
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-[26px] flex-shrink-0 ${
                        isSelected
                          ? (dk ? 'bg-[#c9956b]/20' : 'bg-[#c9956b]/15')
                          : (dk ? 'bg-white/6' : 'bg-[#f5efe9]')
                      }`}>
                        {route.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-[15px] ${txt}`}>
                          {route.title[lang] || route.title.en}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock size={12} strokeWidth={2} className={dk ? 'text-white/30' : 'text-[#c0b5aa]'} />
                          <span className={`text-[12px] ${sub}`}>
                            {route.subtitle[lang] || route.subtitle.en}
                          </span>
                        </div>
                      </div>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-emerald-500/20'
                          : (dk ? 'bg-[#c9956b]/15' : 'bg-[#c9956b]/10')
                      }`}>
                        {isSelected
                          ? <Check size={16} strokeWidth={2.5} className="text-emerald-500" />
                          : <Zap size={14} strokeWidth={2} className={dk ? 'text-[#d4a574]' : 'text-[#8b6347]'} />
                        }
                      </div>
                    </div>

                    {/* Steps preview */}
                    <div className="flex items-center gap-1.5 mt-4">
                      {route.steps.map((step, j) => (
                        <div key={j} className="flex items-center gap-1.5">
                          <span className="text-[13px]">{step.icon}</span>
                          {j < route.steps.length - 1 && (
                            <div className={`w-3 h-px ${dk ? 'bg-white/15' : 'bg-[#ede5dc]'}`} />
                          )}
                        </div>
                      ))}
                      <span className={`ml-auto text-[11px] font-medium ${muted}`}>
                        {route.steps.length} stops
                      </span>
                    </div>

                    {/* Selected badge */}
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-3 text-[11px] font-semibold text-center py-1.5 rounded-lg ${
                          dk ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                        }`}
                      >
                        ✓ {t('explore.selected', lang)}
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className={`text-[11px] text-center mt-6 leading-relaxed ${muted}`}
        >
          {lang === 'ru'
            ? '1 маршрут за цикл • Новые каждые 12 часов'
            : '1 route per cycle • Refreshes every 12 hours'}
        </motion.p>
      </div>
    </div>
  );
}
