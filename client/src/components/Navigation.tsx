import { motion } from 'framer-motion';
import { Home, Compass, BookOpen, Waves, User } from 'lucide-react';
import { useStore } from '../store';
import { t } from '../i18n';

const tabs = [
  { id: 'explore' as const, icon: Compass, key: 'nav.explore' },
  { id: 'library' as const, icon: BookOpen, key: 'nav.library' },
  { id: 'home' as const, icon: Home, key: 'nav.home', isCenter: true },
  { id: 'vibe' as const, icon: Waves, key: 'nav.vibe' },
  { id: 'profile' as const, icon: User, key: 'nav.profile' },
];

export default function Navigation() {
  const { activeTab, setActiveTab, lang, theme } = useStore();
  const dk = theme === 'dark';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4">
      <div className="mx-auto max-w-md">
        <div className={`rounded-[22px] px-1 py-1.5 ${dk ? 'bg-[#262220]/95 backdrop-blur-xl border border-white/8' : 'bg-white/95 backdrop-blur-xl border border-[#e8e0d8] shadow-lg shadow-black/5'}`}>
          <div className="flex items-end justify-around">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              if (tab.isCenter) {
                return (
                  <div key={tab.id} className="flex flex-col items-center -mt-6 px-1">
                    <motion.button onClick={() => setActiveTab(tab.id)} whileTap={{ scale: 0.9 }} className="relative">
                      <motion.div
                        animate={{ scale: isActive ? 1.05 : 1 }}
                        transition={{ duration: 0.3 }}
                        className="w-[52px] h-[52px] rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#c9956b] to-[#a3705a] shadow-lg shadow-[#c9956b]/30"
                      >
                        <Icon size={22} strokeWidth={2} className="text-white" />
                      </motion.div>
                    </motion.button>
                    <span className={`text-[10px] font-semibold mt-1 ${isActive ? (dk ? 'text-[#e8cdb5]' : 'text-[#8b6347]') : (dk ? 'text-white/35' : 'text-[#b5a99e]')}`}>
                      {t(tab.key, lang)}
                    </span>
                  </div>
                );
              }
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className="relative flex flex-col items-center w-14 py-1 rounded-xl transition-all duration-300">
                  {isActive && (
                    <motion.div layoutId="nav-pill"
                      className={`absolute -top-0.5 w-5 h-[3px] rounded-full ${dk ? 'bg-[#c9956b]' : 'bg-[#c9956b]'}`}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                  <Icon size={22} strokeWidth={2} className={`transition-colors duration-300 ${isActive ? (dk ? 'text-[#e8cdb5]' : 'text-[#8b6347]') : (dk ? 'text-white/40' : 'text-[#c0b5aa]')}`} />
                  <span className={`text-[10px] font-semibold mt-0.5 transition-colors duration-300 ${isActive ? (dk ? 'text-[#e8cdb5]' : 'text-[#8b6347]') : (dk ? 'text-white/30' : 'text-[#c0b5aa]')}`}>
                    {t(tab.key, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
