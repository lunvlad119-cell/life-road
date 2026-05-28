import { motion } from 'framer-motion';
import { Trophy, MapPin, Star, Home, Sparkles } from 'lucide-react';
import { useStore } from '../store';
import { t, getAtmosphericPhrase } from '../i18n';
import { getWeatherEmoji, getTimeOfDay } from '../weather';

export default function CompletionScreen() {
  const s=useStore();const{showCompletion,setShowCompletion,activeRoute,routeCity,weather,lang,theme,lastEarnedPoints}=s;
  const dk=theme==='dark';if(!showCompletion)return null;
  const cc=activeRoute?.filter(x=>x.completed).length||0;const ts=activeRoute?.length||0;
  const phrase=getAtmosphericPhrase(weather?.main||'clear',getTimeOfDay(),lang);
  const txt=dk?'text-[#f5efe9]':'text-[#2d2420]';const sub=dk?'text-white/50':'text-[#8a7d74]';const muted=dk?'text-white/30':'text-[#c0b5aa]';
  const cls=()=>{setShowCompletion(false);s.setActiveRoute(null);s.setActiveTab('home');s.resetCreateFlow();};

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-8" style={{isolation:'isolate'}}>
      <div className="absolute inset-0" style={{backgroundColor:dk?'#1a1614':'#faf7f4'}}/>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none" style={{background:`radial-gradient(circle,${dk?'rgba(16,185,129,0.12)':'rgba(16,185,129,0.1)'} 0%,transparent 60%)`}}/>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_,i)=>(
          <motion.div key={i} initial={{y:'100vh',x:`${Math.random()*100}vw`,opacity:0}} animate={{y:'-10vh',opacity:[0,1,0]}} transition={{duration:3+Math.random()*2,delay:Math.random()*2,repeat:Infinity}}
            className="absolute w-1.5 h-1.5 rounded-full" style={{background:`hsl(${140+Math.random()*40},60%,${50+Math.random()*20}%)`}}/>
        ))}
      </div>

      <motion.div initial={{scale:0,rotate:-180}} animate={{scale:1,rotate:0}} transition={{type:'spring',stiffness:200,damping:15,delay:0.15}} className="relative z-10">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-2xl shadow-emerald-500/40"><Trophy size={44} className="text-white"/></div>
        <motion.div initial={{scale:0}} animate={{scale:1}} transition={{delay:0.5}} className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg"><Sparkles size={18} className="text-white"/></motion.div>
      </motion.div>

      <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.35}} className={`relative z-10 text-2xl font-semibold mt-6 mb-2 ${txt}`}>{t('complete.title',lang)}</motion.h1>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} className={`relative z-10 text-sm italic text-center mb-8 ${sub}`}>"{phrase}"</motion.p>

      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.6}} className={`relative z-10 w-full max-w-sm rounded-3xl p-6 ${dk?'bg-[#231f1d] border-2 border-[#3a3230]':'bg-white border-2 border-[#ede5dc] shadow-xl'}`}>
        <div className={`flex items-center gap-2.5 mb-5 pb-5 border-b ${dk?'border-white/10':'border-[#ede5dc]'}`}>
          <MapPin size={16} className="text-emerald-500"/><span className={`font-medium ${txt}`}>{routeCity}</span>
          {weather&&<span className={`text-sm ml-auto ${muted}`}>{getWeatherEmoji(weather.main)} {weather.temp}°</span>}
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center"><motion.div initial={{scale:0}} animate={{scale:1}} transition={{delay:0.8,type:'spring'}} className="flex items-center justify-center gap-2 mb-1"><Star size={20} className="text-amber-400"/><span className={`text-3xl font-bold ${txt}`}>{lastEarnedPoints}</span></motion.div><p className={`text-xs font-medium ${muted}`}>{t('complete.points',lang)}</p></div>
          <div className="text-center"><motion.div initial={{scale:0}} animate={{scale:1}} transition={{delay:0.9,type:'spring'}} className="flex items-center justify-center gap-2 mb-1"><MapPin size={18} className="text-emerald-400"/><span className={`text-3xl font-bold ${txt}`}>{cc}/{ts}</span></motion.div><p className={`text-xs font-medium ${muted}`}>{t('scenario.checkpoints',lang)}</p></div>
        </div>
      </motion.div>

      <motion.button initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}} whileTap={{scale:0.97}} onClick={cls}
        className={`relative z-10 mt-8 flex items-center gap-2 px-8 py-3.5 rounded-2xl font-semibold transition-all ${dk?'bg-white/10 text-white':'bg-[#f5efe9] text-[#8a7d74]'}`}>
        <Home size={16}/>{t('complete.home',lang)}
      </motion.button>
    </motion.div>
  );
}
