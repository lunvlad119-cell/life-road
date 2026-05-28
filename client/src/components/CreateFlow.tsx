import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, Sparkles, Search } from 'lucide-react';
import { useStore } from '../store';
import { t } from '../i18n';
import { generateRoute } from '../routeGenerator';
import { fetchWeather } from '../weather';

const CITIES=['Prague','Paris','London','Berlin','Barcelona','Rome','Amsterdam','Vienna','Lisbon','Moscow','Madrid','Munich','Budapest','Milan','Stockholm','Copenhagen','Tokyo','New York','Istanbul','Dubai'];
const TIME=[{id:'25min',emoji:'⚡'},{id:'1h',emoji:'⏰'},{id:'2h',emoji:'🕐'},{id:'evening',emoji:'🌆'},{id:'day',emoji:'☀️'}];
const ENERGY=[{id:'low',emoji:'🧘'},{id:'medium',emoji:'🚶'},{id:'high',emoji:'🏃'}];
const COMPANY=[{id:'solo',emoji:'🎧'},{id:'friends',emoji:'👥'},{id:'family',emoji:'👨‍👩‍👧'},{id:'date',emoji:'💝'}];
const BUDGET=[{id:'free',emoji:'🆓'},{id:'10',emoji:'💰'},{id:'40',emoji:'💳'},{id:'50',emoji:'💎'}];
const VIBE=[{id:'cozy',emoji:'🕯️'},{id:'cinematic',emoji:'🎬'},{id:'calm',emoji:'🍃'},{id:'aesthetic',emoji:'✨'},{id:'energetic',emoji:'⚡'},{id:'nightlife',emoji:'🌃'},{id:'cultural',emoji:'🏛️'},{id:'exploration',emoji:'🗺️'}];

export default function CreateFlow() {
  const s=useStore();const{lang,theme,createStep,setCreateStep,showCreateFlow,setShowCreateFlow}=s;
  const[cs,setCs]=useState('');const[fc,setFc]=useState(CITIES.slice(0,8));
  const dk=theme==='dark';
  const txt=dk?'text-[#f5efe9]':'text-[#2d2420]';const sub=dk?'text-white/50':'text-[#8a7d74]';
  useEffect(()=>{if(cs){setFc(CITIES.filter(c=>c.toLowerCase().includes(cs.toLowerCase())));}else{setFc(CITIES.slice(0,8));};},[cs]);
  const steps=[{key:'create.city'},{key:'create.time'},{key:'create.energy'},{key:'create.company'},{key:'create.budget'},{key:'create.vibe'}];
  const ok=()=>{switch(createStep){case 0:return s.selectedCity.length>0;case 1:return s.selectedTime.length>0;case 2:return s.selectedEnergy.length>0;case 3:return s.selectedCompany.length>0;case 4:return s.selectedBudget.length>0;case 5:return s.selectedVibe.length>0;default:return false;}};
  const next=async()=>{if(createStep<steps.length-1){setCreateStep(createStep+1);}else{s.setIsGenerating(true);s.setShowCreateFlow(false);s.setShowRoute(true);s.setRouteCity(s.selectedCity);const w=await fetchWeather(s.selectedCity);if(w)s.setWeather(w);setTimeout(()=>{const r=generateRoute({city:s.selectedCity,time:s.selectedTime,energy:s.selectedEnergy,company:s.selectedCompany,budget:s.selectedBudget,vibe:s.selectedVibe,weather:w});s.setActiveRoute(r);s.setIsGenerating(false);},1800);}};
  const back=()=>{if(createStep>0)setCreateStep(createStep-1);else setShowCreateFlow(false);};
  const close=()=>{setShowCreateFlow(false);s.resetCreateFlow();};
  if(!showCreateFlow)return null;
  const prog=((createStep+1)/steps.length)*100;
  const opt=(id:string,emoji:string,lk:string,sel:string,fn:(v:string)=>void)=>(
    <motion.button key={id} whileTap={{scale:0.95}} onClick={()=>fn(id)}
      className={`rounded-2xl p-4 flex flex-col items-center gap-2 transition-all duration-300 ${sel===id
        ?(dk?'bg-[#c9956b]/20 border-2 border-[#c9956b]/60 shadow-lg shadow-[#c9956b]/10':'bg-[#c9956b]/10 border-2 border-[#c9956b]/50 shadow-lg shadow-[#c9956b]/10')
        :(dk?'bg-[#231f1d] border-2 border-[#3a3230] hover:bg-[#2a2524]':'bg-white border-2 border-[#ede5dc] hover:shadow-md')}`}>
      <span className="text-2xl">{emoji}</span>
      <span className={`text-sm font-semibold ${sel===id?(dk?'text-[#e8cdb5]':'text-[#8b6347]'):(dk?'text-white/70':'text-[#8a7d74]')}`}>{t(lk,lang)}</span>
    </motion.button>
  );
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[100] flex flex-col" style={{isolation:'isolate'}}>
      <div className="absolute inset-0" style={{backgroundColor:dk?'#1a1614':'#faf7f4'}}/>
      <div className="relative z-10 flex items-center justify-between px-6 pt-14 pb-3">
        <motion.button whileTap={{scale:0.9}} onClick={back} className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${dk?'bg-white/10 text-white':'bg-[#f5efe9] text-[#8a7d74]'}`}><ArrowLeft size={18} strokeWidth={2}/></motion.button>
        <p className={`text-[13px] font-semibold ${sub}`}>{createStep+1} / {steps.length}</p>
        <motion.button whileTap={{scale:0.9}} onClick={close} className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${dk?'bg-white/10 text-white':'bg-[#f5efe9] text-[#8a7d74]'}`}><X size={18} strokeWidth={2}/></motion.button>
      </div>
      <div className="relative z-10 px-6 mb-6">
        <div className={`h-1.5 rounded-full overflow-hidden ${dk?'bg-white/10':'bg-[#ede5dc]'}`}>
          <motion.div className="h-full bg-gradient-to-r from-[#c9956b] to-[#a3705a] rounded-full" animate={{width:`${prog}%`}} transition={{duration:0.4,ease:'easeOut'}}/>
        </div>
      </div>
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-32">
        <AnimatePresence mode="wait">
          <motion.div key={createStep} initial={{opacity:0,x:25}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-25}} transition={{duration:0.25}}>
            <h2 className={`text-[20px] font-semibold mb-5 ${txt}`}>{t(steps[createStep].key,lang)}</h2>
            {createStep===0&&(<div>
              <div className="relative mb-4"><Search size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 ${dk?'text-white/35':'text-[#c0b5aa]'}`}/>
                <input value={cs} onChange={e=>{setCs(e.target.value);s.setSelectedCity(e.target.value);}} placeholder={t('create.city.placeholder',lang)}
                  className={`w-full rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none ${dk?'bg-white/8 border-2 border-white/10 text-white placeholder-white/30':'bg-white border-2 border-[#ede5dc] text-[#2d2420] placeholder-[#c0b5aa]'}`} autoFocus/>
              </div>
              <div className="grid grid-cols-2 gap-2">{fc.map(c=>(
                <motion.button key={c} whileTap={{scale:0.95}} onClick={()=>{s.setSelectedCity(c);setCs(c);}}
                  className={`rounded-xl p-3.5 text-left transition-all ${s.selectedCity===c?(dk?'bg-[#c9956b]/20 border-2 border-[#c9956b]/60':'bg-[#c9956b]/10 border-2 border-[#c9956b]/50'):(dk?'bg-[#231f1d] border-2 border-[#3a3230]':'bg-white border-2 border-[#ede5dc]')}`}>
                  <span className={`text-sm font-semibold ${s.selectedCity===c?(dk?'text-[#e8cdb5]':'text-[#8b6347]'):(dk?'text-white/70':'text-[#8a7d74]')}`}>{c}</span>
                </motion.button>
              ))}</div>
            </div>)}
            {createStep===1&&<div className="grid grid-cols-2 gap-3">{TIME.map(o=>opt(o.id,o.emoji,`time.${o.id}`,s.selectedTime,s.setSelectedTime))}</div>}
            {createStep===2&&<div className="grid grid-cols-3 gap-3">{ENERGY.map(o=>opt(o.id,o.emoji,`energy.${o.id}`,s.selectedEnergy,s.setSelectedEnergy))}</div>}
            {createStep===3&&<div className="grid grid-cols-2 gap-3">{COMPANY.map(o=>opt(o.id,o.emoji,`company.${o.id}`,s.selectedCompany,s.setSelectedCompany))}</div>}
            {createStep===4&&<div className="grid grid-cols-2 gap-3">{BUDGET.map(o=>opt(o.id,o.emoji,`budget.${o.id}`,s.selectedBudget,s.setSelectedBudget))}</div>}
            {createStep===5&&<div className="grid grid-cols-2 gap-3">{VIBE.map(o=>opt(o.id,o.emoji,`vibe.${o.id}`,s.selectedVibe,s.setSelectedVibe))}</div>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-20 px-6 pt-5 pb-8" style={{background:dk?'linear-gradient(to top,#1a1614 0%,#1a1614 60%,transparent 100%)':'linear-gradient(to top,#faf7f4 0%,#faf7f4 60%,transparent 100%)'}}>
        <motion.button whileTap={{scale:0.97}} onClick={next} disabled={!ok()}
          className={`w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-all ${ok()?'bg-gradient-to-r from-[#c9956b] to-[#a3705a] text-white shadow-lg shadow-[#c9956b]/25':(dk?'bg-white/8 text-white/30':'bg-[#ede5dc] text-[#c0b5aa]')}`}>
          {createStep===steps.length-1?<><Sparkles size={17}/>{t('create.generate',lang)}</>:<>{t('create.next',lang)}<ArrowRight size={15}/></>}
        </motion.button>
      </div>
    </motion.div>
  );
}
