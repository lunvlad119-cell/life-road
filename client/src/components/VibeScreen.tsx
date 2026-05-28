import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { t, getAtmosphericPhrase } from '../i18n';
import { getTimeOfDay, getWeatherEmoji } from '../weather';

const MOODS = [
  { emoji: '🌅', mood: 'Serene' },{ emoji: '🌃', mood: 'Mysterious' },{ emoji: '☕', mood: 'Cozy' },
  { emoji: '⚡', mood: 'Electric' },{ emoji: '🌿', mood: 'Peaceful' },{ emoji: '🎭', mood: 'Dramatic' },
];

export default function VibeScreen() {
  const { weather, lang, theme } = useStore();
  const [phrase, setPhrase] = useState('');
  const [pk, setPk] = useState(0);
  const [sel, setSel] = useState(0);
  const tod = getTimeOfDay();
  const dk = theme === 'dark';
  const txt = dk ? 'text-[#f5efe9]' : 'text-[#2d2420]';
  const sub = dk ? 'text-white/45' : 'text-[#8a7d74]';
  const muted = dk ? 'text-white/30' : 'text-[#c0b5aa]';
  const card = dk ? 'bg-[#231f1d] border border-[#3a3230]' : 'bg-white border border-[#ede5dc] shadow-sm shadow-black/3';

  useEffect(() => { const u=()=>{setPk(k=>k+1);setPhrase(getAtmosphericPhrase(weather?.main||'clear',tod,lang));}; u(); const i=setInterval(u,10000); return ()=>clearInterval(i); }, [weather,lang,tod]);

  return (
    <div className="relative h-full overflow-y-auto pb-28">
      <div className="relative z-10 px-6 pt-14">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <h1 className={`text-[26px] font-light mb-1 ${txt}`} style={{fontFamily:"'Playfair Display',serif"}}>{t('vibe.title',lang)}</h1>
          <p className={`text-[13px] mb-6 ${sub}`}>{t('vibe.current',lang)}</p>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className={`rounded-2xl p-5 mb-6 ${card}`}>
          <div className="flex items-center gap-3 mb-4">
            {weather && (<>
              <span className="text-[36px] leading-none">{getWeatherEmoji(weather.main)}</span>
              <div>
                <p className={`text-[28px] font-light leading-none ${txt}`}>{weather.temp}°</p>
                <p className={`text-xs capitalize mt-1 ${muted}`}>{weather.description}</p>
              </div>
            </>)}
          </div>
          <div className="h-10 flex items-center">
            <AnimatePresence mode="wait">
              <motion.p key={pk} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:0.4}}
                className={`italic text-sm leading-relaxed ${sub}`}>"{phrase}"</motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        <p className={`text-[10px] uppercase tracking-[0.2em] font-bold mb-3 ${muted}`}>{t('vibe.citymoods',lang)}</p>
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          {MOODS.map((m,i)=>(
            <motion.button key={i} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:0.15+i*0.04}}
              whileTap={{scale:0.95}} onClick={()=>setSel(i)}
              className={`rounded-xl p-4 text-center transition-all duration-400 ${sel===i
                ?(dk?'bg-[#c9956b]/15 border border-[#c9956b]/40':'bg-[#c9956b]/10 border border-[#c9956b]/30')
                :(dk?'bg-[#231f1d] border border-[#3a3230] hover:bg-[#2a2524]':'bg-white border border-[#ede5dc] hover:shadow-md')
              }`}>
              <span className="text-2xl block mb-1.5">{m.emoji}</span>
              <p className={`text-xs font-semibold ${sel===i?(dk?'text-[#e8cdb5]':'text-[#8b6347]'):(dk?'text-white/50':'text-[#8a7d74]')}`}>{m.mood}</p>
            </motion.button>
          ))}
        </div>

        <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className={`rounded-2xl p-4 ${card}`}>
          <p className={`text-[10px] uppercase tracking-[0.2em] font-bold mb-3 ${muted}`}>{t('vibe.pulse',lang)}</p>
          <div className="flex gap-1 items-end h-16 mb-2">
            {[45,70,40,85,60,75,50,90,65,55,80,70].map((h,i)=>(
              <motion.div key={i} initial={{height:0}} animate={{height:`${h}%`}} transition={{delay:0.5+i*0.04,duration:0.5,ease:'easeOut'}}
                className="flex-1 rounded-full bg-gradient-to-t from-[#c9956b]/40 to-[#c9956b]/70"/>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
