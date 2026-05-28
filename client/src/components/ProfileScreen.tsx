import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Compass, BookOpen, Award, Globe, Check, Edit3, Moon, Sun, Camera } from 'lucide-react';
import { useStore } from '../store';
import { t } from '../i18n';
import type { Lang } from '../i18n';

const LANGS: {id:Lang;label:string;flag:string}[] = [
  {id:'en',label:'English',flag:'🇬🇧'},{id:'ru',label:'Русский',flag:'🇷🇺'},{id:'de',label:'Deutsch',flag:'🇩🇪'},
  {id:'es',label:'Español',flag:'🇪🇸'},{id:'pt',label:'Português',flag:'🇧🇷'},{id:'cs',label:'Čeština',flag:'🇨🇿'},
];
const ACH_ICO: Record<string,string> = {nightexplorer:'🌙',rainwalker:'🌧️',sunsethunter:'🌇',coffeelover:'☕',citydiscoverer:'🏙️'};

export default function ProfileScreen() {
  const s = useStore();
  const {lang,setLang,theme,setTheme,profileName,setProfileName,profileAvatar,setProfileAvatar,totalPoints,routesCompleted,discoveries,memories,achievements}=s;
  const [ed,setEd]=useState(false);const [ni,setNi]=useState(profileName);const [lp,setLp]=useState(false);
  const avRef=useRef<HTMLInputElement>(null);
  const dk=theme==='dark';
  const txt=dk?'text-[#f5efe9]':'text-[#2d2420]';const sub=dk?'text-white/55':'text-[#8a7d74]';const muted=dk?'text-white/30':'text-[#c0b5aa]';
  const card=dk?'bg-[#231f1d] border border-[#3a3230]':'bg-white border border-[#ede5dc] shadow-sm shadow-black/3';
  const accent=dk?'text-[#d4a574]':'text-[#8b6347]';

  const save=()=>{if(ni.trim())setProfileName(ni.trim());setEd(false);};
  const avUp=(e:React.ChangeEvent<HTMLInputElement>)=>{if(!e.target.files)return;const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setProfileAvatar(ev.target?.result as string);r.readAsDataURL(f);};

  return (
    <div className="relative h-full overflow-y-auto pb-28">
      <div className="relative z-10 px-6 pt-14">
        <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className={`text-[26px] font-light mb-5 ${txt}`} style={{fontFamily:"'Playfair Display',serif"}}>{t('profile.title',lang)}</motion.h1>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.05}} className={`rounded-2xl p-5 mb-4 flex items-center gap-4 ${card}`}>
          <button onClick={()=>avRef.current?.click()} className="relative group">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-[#c9956b] to-[#a3705a] flex items-center justify-center shadow-lg shadow-[#c9956b]/20">
              {profileAvatar?<img src={profileAvatar} alt="" className="w-full h-full object-cover"/>:<span className="text-2xl">🧭</span>}
            </div>
            <div className="absolute inset-0 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40"><Camera size={20} className="text-white"/></div>
          </button>
          <div className="flex-1">
            {ed?(
              <div className="flex items-center gap-2">
                <input value={ni} onChange={e=>setNi(e.target.value)} onKeyDown={e=>e.key==='Enter'&&save()}
                  className={`rounded-lg px-2.5 py-1.5 text-sm outline-none flex-1 ${dk?'bg-white/8 border border-white/10 text-white':'bg-[#f5efe9] border border-[#ede5dc] text-[#2d2420]'}`} autoFocus/>
                <button onClick={save} className="p-1.5 text-emerald-400"><Check size={16}/></button>
              </div>
            ):(
              <div className="flex items-center gap-2">
                <p className={`font-semibold text-lg ${txt}`}>{profileName}</p>
                <button onClick={()=>setEd(true)} className={`p-1 ${muted}`}><Edit3 size={13}/></button>
              </div>
            )}
            <p className={`text-xs mt-0.5 ${muted}`}>{t('profile.avatar',lang)}</p>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="grid grid-cols-4 gap-2 mb-4">
          {[{icon:MapPin,val:routesCompleted,lbl:'profile.routes',col:'text-emerald-400'},{icon:Star,val:totalPoints,lbl:'profile.points',col:'text-amber-400'},
            {icon:Compass,val:discoveries,lbl:'profile.discoveries',col:'text-blue-400'},{icon:BookOpen,val:memories.length,lbl:'profile.memories_count',col:'text-purple-400'}
          ].map((x,i)=>{const I=x.icon;return(
            <div key={i} className={`rounded-xl p-3 text-center ${dk?'bg-[#231f1d]':'bg-[#f5efe9]'}`}>
              <I size={14} className={`${x.col} mx-auto mb-1`}/><p className={`text-lg font-bold ${txt}`}>{x.val}</p>
              <p className={`text-[9px] uppercase tracking-wide ${muted}`}>{t(x.lbl,lang)}</p>
            </div>
          );})}
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.15}} className={`rounded-2xl p-4 mb-3 ${card}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {dk?<Moon size={15} className={accent}/>:<Sun size={15} className="text-amber-500"/>}
              <span className={`text-sm font-medium ${txt}`}>{t('profile.theme',lang)}</span>
            </div>
            <div className={`flex rounded-xl p-1 ${dk?'bg-white/8':'bg-[#f5efe9]'}`}>
              <button onClick={()=>setTheme('light')} className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${!dk?'bg-white shadow text-[#2d2420]':'text-white/50'}`}><Sun size={11}/>{t('profile.theme.light',lang)}</button>
              <button onClick={()=>setTheme('dark')} className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${dk?'bg-white/15 text-white':'text-[#8a7d74]'}`}><Moon size={11}/>{t('profile.theme.dark',lang)}</button>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className={`rounded-2xl p-4 mb-3 ${card}`}>
          <button onClick={()=>setLp(!lp)} className="flex items-center gap-2.5 w-full">
            <Globe size={15} className={muted}/><span className={`text-sm font-medium flex-1 text-left ${txt}`}>{t('profile.language',lang)}</span>
            <span className={`text-sm ${sub}`}>{LANGS.find(l=>l.id===lang)?.flag} {LANGS.find(l=>l.id===lang)?.label}</span>
          </button>
          {lp&&<div className={`mt-4 pt-4 grid grid-cols-2 gap-1.5 border-t ${dk?'border-white/8':'border-[#ede5dc]'}`}>
            {LANGS.map(l=>(
              <button key={l.id} onClick={()=>{setLang(l.id);setLp(false);}}
                className={`flex items-center gap-2 p-2.5 rounded-xl ${lang===l.id?(dk?'bg-[#c9956b]/20 text-[#e8cdb5]':'bg-[#c9956b]/10 text-[#8b6347]'):(dk?'text-white/60':'text-[#8a7d74]')}`}>
                <span className="text-base">{l.flag}</span><span className="text-xs font-medium">{l.label}</span>
              </button>
            ))}
          </div>}
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.25}} className={`rounded-2xl p-4 ${card}`}>
          <div className="flex items-center gap-2 mb-3"><Award size={15} className="text-amber-400"/><p className={`text-sm font-medium ${txt}`}>{t('profile.achievements',lang)}</p></div>
          <div className="grid grid-cols-5 gap-2">
            {achievements.map(a=>(
              <motion.div key={a.id} whileTap={{scale:0.9}} title={t(`achievement.${a.id}`,lang)}
                className={`aspect-square rounded-xl flex items-center justify-center text-xl ${a.unlocked?(dk?'bg-[#c9956b]/20':'bg-[#c9956b]/10'):(dk?'bg-white/3 opacity-35':'bg-[#f5efe9] opacity-50')}`}>
                {ACH_ICO[a.id]||'🏆'}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <input ref={avRef} type="file" accept="image/*" className="hidden" onChange={avUp}/>
    </div>
  );
}
