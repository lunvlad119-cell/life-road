import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Clock, Sparkles, Lock } from 'lucide-react';
import { useStore, MAX_FREE_MEMORIES } from '../store';
import { t } from '../i18n';
import { calculatePoints, isLongRoute, generateRouteTitle } from '../routeGenerator';
import { getWeatherEmoji } from '../weather';

export default function ScenarioScreen() {
  const s=useStore();const{activeRoute,setActiveRoute,showRoute,setShowRoute,routeCity,weather,lang,theme,isGenerating,memories,canSaveMemory,showLimitWarning,setShowLimitWarning}=s;
  const[exp,setExp]=useState<number>(0);const[pa,setPa]=useState<{show:boolean;amount:number}>({show:false,amount:0});
  const dk=theme==='dark';const lr=isLongRoute(s.selectedTime);
  const txt=dk?'text-[#f5efe9]':'text-[#2d2420]';const sub=dk?'text-white/55':'text-[#8a7d74]';const muted=dk?'text-white/30':'text-[#c0b5aa]';

  useEffect(()=>{if(!activeRoute)return;const fi=activeRoute.findIndex(x=>!x.completed);if(fi!==-1&&fi!==exp)setTimeout(()=>setExp(fi),400);},[activeRoute]);
  useEffect(()=>{if(showLimitWarning){const t=setTimeout(()=>setShowLimitWarning(false),4000);return()=>clearTimeout(t);}},[showLimitWarning,setShowLimitWarning]);
  if(!showRoute)return null;

  const comp=(id:number)=>{if(!activeRoute)return;setActiveRoute(activeRoute.map(x=>x.id===id?{...x,completed:true}:x));const p=lr?20:10;setPa({show:true,amount:p});setTimeout(()=>setPa({show:false,amount:0}),1500);};
  const finish=()=>{if(!activeRoute)return;if(!canSaveMemory()){setShowLimitWarning(true);return;}
    const pts=calculatePoints(activeRoute,lr);const cc=activeRoute.filter(x=>x.completed).length;
    const saved=s.addMemory({id:Date.now().toString(),city:routeCity,date:new Date().toLocaleDateString(),weather:weather?.main||'',temp:weather?.temp||0,vibe:s.selectedVibe,routeTitle:s.routeTitle||generateRouteTitle(s.selectedVibe,lang),steps:activeRoute,points:pts});
    if(!saved){setShowLimitWarning(true);return;}
    s.addPoints(pts);s.incrementRoutes();s.setLastEarnedPoints(pts);if(cc>=3)s.addDiscovery();
    const h=new Date().getHours();if(h>=21||h<5)s.unlockAchievement('nightexplorer');if(weather?.main?.toLowerCase().includes('rain'))s.unlockAchievement('rainwalker');if(s.selectedVibe==='cozy')s.unlockAchievement('coffeelover');if(s.routesCompleted>=4)s.unlockAchievement('citydiscoverer');
    s.setShowCompletion(true);s.setShowRoute(false);};
  const cls=()=>{setShowRoute(false);setActiveRoute(null);s.resetCreateFlow();};

  const cc=activeRoute?.filter(x=>x.completed).length||0;const ts=activeRoute?.length||0;const prog=ts>0?(cc/ts)*100:0;const atL=memories.length>=MAX_FREE_MEMORIES;

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[100] flex flex-col" style={{isolation:'isolate'}}>
      <div className="absolute inset-0" style={{backgroundColor:dk?'#1a1614':'#faf7f4'}}/>
      {dk&&<div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none" style={{background:'radial-gradient(ellipse,rgba(201,149,107,0.1) 0%,transparent 70%)'}}/>}

      {/* Limit Modal */}
      <AnimatePresence>{showLimitWarning&&(
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[110] flex items-center justify-center px-8 bg-black/60">
          <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className={`w-full max-w-sm rounded-3xl p-6 text-center ${dk?'bg-[#231f1d] border border-[#3a3230]':'bg-white border border-[#ede5dc]'} shadow-2xl`}>
            <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${dk?'bg-amber-500/20':'bg-amber-100'}`}><Lock size={28} className="text-amber-500"/></div>
            <h3 className={`text-lg font-semibold mb-2 ${txt}`}>{lang==='ru'?'Достигнут лимит':'Limit Reached'}</h3>
            <p className={`text-sm mb-5 ${sub}`}>{lang==='ru'?`Можно сохранить ${MAX_FREE_MEMORIES} маршрута. Удалите старый.`:`You can save ${MAX_FREE_MEMORIES} routes. Delete an old one.`}</p>
            <div className="flex gap-3">
              <button onClick={()=>setShowLimitWarning(false)} className={`flex-1 py-3 rounded-xl font-medium ${dk?'bg-white/10 text-white':'bg-[#f5efe9] text-[#8a7d74]'}`}>OK</button>
              <button onClick={()=>{setShowLimitWarning(false);cls();s.setActiveTab('library');}} className="flex-1 py-3 rounded-xl font-medium bg-[#c9956b] text-white">{lang==='ru'?'Открыть':'View'}</button>
            </div>
          </motion.div>
        </motion.div>
      )}</AnimatePresence>

      <AnimatePresence>{pa.show&&(
        <motion.div initial={{opacity:0,y:20,scale:0.8}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-30}} className="fixed top-1/3 left-1/2 -translate-x-1/2 z-[110] pointer-events-none">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-2xl shadow-xl font-bold text-lg">+{pa.amount} pts</div>
        </motion.div>
      )}</AnimatePresence>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-14 pb-3">
        <motion.button whileTap={{scale:0.9}} onClick={cls} className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${dk?'bg-white/10 text-white':'bg-[#f5efe9] text-[#8a7d74]'}`}><X size={18} strokeWidth={2}/></motion.button>
        <div className="text-center flex-1 px-4">
          <p className={`font-semibold text-[15px] ${txt}`}>{routeCity}</p>
          {weather&&<p className={`text-[13px] flex items-center justify-center gap-1.5 mt-0.5 ${sub}`}>{getWeatherEmoji(weather.main)} {weather.temp}°</p>}
        </div>
        <div className="w-10 flex-shrink-0"/>
      </div>

      {/* Ring */}
      <div className="relative z-10 flex justify-center py-3">
        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="40" cy="40" r="36" fill="none" strokeWidth="5" className={dk?'stroke-white/10':'stroke-[#ede5dc]'}/>
            <motion.circle cx="40" cy="40" r="36" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-[#c9956b]" strokeDasharray={226} animate={{strokeDashoffset:226-(226*prog)/100}} transition={{duration:0.6,ease:'easeOut'}}/>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center"><span className={`text-xl font-bold ${txt}`}>{cc}/{ts}</span></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-32">
        {isGenerating?(
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:2,ease:'linear'}} className="w-14 h-14 rounded-full bg-gradient-to-r from-[#c9956b] to-[#a3705a] flex items-center justify-center shadow-lg"><Sparkles size={24} strokeWidth={2} className="text-white"/></motion.div>
            <p className={`text-[15px] font-medium ${sub}`}>{t('scenario.generating',lang)}</p>
          </div>
        ):(
          <div className="relative pt-2">
            <div className={`absolute left-[8px] top-10 bottom-10 w-[2px] rounded-full ${dk?'bg-white/8':'bg-[#ede5dc]'}`}>
              <motion.div className="w-full bg-gradient-to-b from-[#c9956b] to-[#a3705a] rounded-full origin-top" animate={{height:`${prog}%`}} transition={{duration:0.6}}/>
            </div>
            {activeRoute?.map((st,i)=>{const isA=exp===i;const done=st.completed;return(
              <motion.div key={st.id} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:i*0.08,duration:0.4}} className="relative mb-4 last:mb-0">
                <div className="absolute left-0 top-[18px] z-10">
                  <motion.div animate={{scale:done?1:(isA?1.15:0.9)}} transition={{duration:0.3}}
                    className={`w-[18px] h-[18px] rounded-full flex items-center justify-center border-[3px] ${done?'bg-emerald-500 border-emerald-500 shadow-lg shadow-emerald-500/40':isA?'bg-[#c9956b] border-[#c9956b] shadow-lg shadow-[#c9956b]/40':(dk?'bg-white/10 border-white/20':'bg-white border-[#d4ccc4]')}`}>
                    {done&&<Check size={10} className="text-white" strokeWidth={3}/>}
                  </motion.div>
                  {isA&&!done&&<motion.div animate={{scale:[1,2,1],opacity:[0.4,0,0.4]}} transition={{repeat:Infinity,duration:2}} className="absolute inset-0 rounded-full bg-[#c9956b]/40"/>}
                </div>
                <motion.div animate={{scale:isA?1.01:1}} className={`ml-8 rounded-2xl overflow-hidden transition-all duration-300 ${done?(dk?'bg-emerald-500/10 border-2 border-emerald-500/30':'bg-emerald-50 border-2 border-emerald-300'):isA?(dk?'bg-[#231f1d] border-2 border-[#3a3230] shadow-xl':'bg-white border-2 border-[#ede5dc] shadow-xl'):(dk?'bg-[#231f1d]/50 border border-[#3a3230]/50':'bg-white/90 border border-[#ede5dc]')}`}>
                  <button onClick={()=>setExp(isA?-1:i)} className="w-full p-4 text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-[22px] leading-none flex-shrink-0">{st.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-[14px] ${done?(dk?'text-emerald-400':'text-emerald-700'):txt}`}>{st.title}</p>
                        <div className={`flex items-center gap-1.5 mt-1 ${muted}`}><Clock size={12} strokeWidth={2}/><span className="text-[12px]">{st.duration}</span></div>
                      </div>
                      {done&&<div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0"><Check size={14} className="text-white" strokeWidth={2.5}/></div>}
                    </div>
                  </button>
                  <AnimatePresence>{isA&&(
                    <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.3}}>
                      <div className={`px-4 pb-4 pt-2 border-t ${dk?'border-white/8':'border-[#ede5dc]'}`}>
                        <p className={`text-sm leading-relaxed mb-3 ${sub}`}>{st.description}</p>
                        {st.tip&&<p className={`text-xs mb-3 px-3 py-2 rounded-lg ${dk?'bg-[#c9956b]/15 text-[#e8cdb5]':'bg-[#c9956b]/10 text-[#8b6347]'}`}>{st.tip}</p>}
                        {!done&&<motion.button whileTap={{scale:0.95}} onClick={e=>{e.stopPropagation();comp(st.id);}}
                          className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30">
                          <Check size={16}/>{t('scenario.visited',lang)}</motion.button>}
                      </div>
                    </motion.div>
                  )}</AnimatePresence>
                </motion.div>
              </motion.div>
            );})}
          </div>
        )}
      </div>

      {!isGenerating&&activeRoute&&cc>0&&(
        <div className="fixed bottom-0 left-0 right-0 z-20 px-6 pt-5 pb-8" style={{background:dk?'linear-gradient(to top,#1a1614 0%,#1a1614 60%,transparent 100%)':'linear-gradient(to top,#faf7f4 0%,#faf7f4 60%,transparent 100%)'}}>
          <motion.button whileTap={{scale:0.97}} onClick={finish} disabled={atL}
            className={`w-full py-4 rounded-2xl font-semibold text-base shadow-xl flex items-center justify-center gap-2 transition-all ${atL?(dk?'bg-white/10 text-white/40':'bg-[#ede5dc] text-[#c0b5aa]'):'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-emerald-500/30'}`}>
            {atL?<><Lock size={16}/>{lang==='ru'?'Лимит достигнут':'Limit Reached'}</>:<><Check size={18}/>{t('scenario.complete',lang)}</>}
          </motion.button>
          {atL&&<p className={`text-xs text-center mt-2 ${muted}`}>{lang==='ru'?'Удалите старый маршрут':'Delete an old route'}</p>}
        </div>
      )}
    </motion.div>
  );
}
