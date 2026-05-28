import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, MapPin, Star, Camera, X, Trash2, Check, Loader } from 'lucide-react';
import { useStore, Memory, MAX_FREE_MEMORIES } from '../store';
import { t } from '../i18n';
import { getWeatherEmoji } from '../weather';

export default function LibraryScreen() {
  const { memories, deleteMemory, updateMemoryPhoto, lang, theme } = useStore();
  const [sel, setSel] = useState<string|null>(null);
  const [delC, setDelC] = useState<string|null>(null);
  const [uId, setUId] = useState<string|null>(null);
  const [uOk, setUOk] = useState<string|null>(null);
  const fRef = useRef<HTMLInputElement>(null);
  const [uTgt, setUTgt] = useState<string|null>(null);
  const dk = theme === 'dark';
  const txt=dk?'text-[#f5efe9]':'text-[#2d2420]';const sub=dk?'text-white/45':'text-[#8a7d74]';const muted=dk?'text-white/30':'text-[#c0b5aa]';
  const card=dk?'bg-[#231f1d] border border-[#3a3230]':'bg-white border border-[#ede5dc] shadow-sm shadow-black/3';

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    if(!e.target.files||!uTgt)return; const f=e.target.files[0]; if(!f)return;
    setUId(uTgt);
    const r=new FileReader(); r.onload=ev=>{setTimeout(()=>{updateMemoryPhoto(uTgt,ev.target?.result as string);setUId(null);setUOk(uTgt);setTimeout(()=>setUOk(null),2000);},500);}; r.readAsDataURL(f); e.target.value='';
  };
  const del=(id:string)=>{deleteMemory(id);setDelC(null);setSel(null);};
  const selD = memories.find((m:Memory)=>m.id===sel);

  return (
    <div className="relative h-full overflow-y-auto pb-28">
      <div className="relative z-10 px-6 pt-14">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <h1 className={`text-[26px] font-light mb-1 ${txt}`} style={{fontFamily:"'Playfair Display',serif"}}>{t('library.title',lang)}</h1>
          <p className={`text-[13px] mb-6 ${sub}`}>{memories.length} / {MAX_FREE_MEMORIES}</p>
        </motion.div>
        {memories.length===0?(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col items-center justify-center pt-20">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${dk?'bg-white/6':'bg-[#f5efe9]'}`}><BookOpen size={28} className={muted}/></div>
            <p className={`text-base font-medium mb-1 ${sub}`}>{t('library.empty',lang)}</p>
            <p className={`text-sm ${muted}`}>{t('library.empty.sub',lang)}</p>
          </motion.div>
        ):(
          <div className="space-y-4">
            {memories.map((m:Memory,i:number)=>(
              <motion.div key={m.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} className={`rounded-2xl overflow-hidden ${card}`}>
                {m.photo?(
                  <div className="h-40 bg-cover bg-center cursor-pointer relative group" style={{backgroundImage:`url(${m.photo})`}} onClick={()=>setSel(m.id)}>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"/>
                    {uOk===m.id&&<motion.div initial={{scale:0}} animate={{scale:1}} className="absolute inset-0 flex items-center justify-center bg-emerald-500/80"><Check size={40} className="text-white"/></motion.div>}
                  </div>
                ):(
                  <motion.button whileTap={{scale:0.98}} onClick={()=>{setUTgt(m.id);fRef.current?.click();}} disabled={uId===m.id}
                    className={`w-full h-36 flex flex-col items-center justify-center gap-3 transition-all ${dk?'bg-white/3 hover:bg-white/6':'bg-[#f5efe9] hover:bg-[#ede5dc]'}`}>
                    {uId===m.id?<motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:'linear'}}><Loader size={32} className={dk?'text-[#c9956b]':'text-[#c9956b]'}/></motion.div>
                    :<><div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${dk?'bg-white/8':'bg-white'}`}><Camera size={24} className={muted}/></div>
                      <span className={`text-sm font-medium ${sub}`}>{t('library.addphoto',lang)}</span></>}
                  </motion.button>
                )}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div><p className={`font-semibold ${txt}`}>{m.routeTitle}</p>
                      <div className="flex items-center gap-1.5 mt-1"><MapPin size={12} className={dk?'text-[#d4a574]':'text-[#8b6347]'}/><span className={`text-sm ${sub}`}>{m.city}</span></div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400"><Star size={12}/><span className="text-sm font-medium">{m.points}</span></div>
                  </div>
                  <div className={`flex items-center gap-3 text-xs ${muted}`}>
                    <span>{m.date}</span>{m.weather&&<span>{getWeatherEmoji(m.weather)} {m.temp}°</span>}<span>{m.steps.length} {t('scenario.checkpoints',lang)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      {/* Detail */}
      <AnimatePresence>{selD&&(
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 overflow-y-auto" style={{backgroundColor:dk?'#1a1614':'#faf7f4'}}>
          {selD.photo&&<div className="h-56 bg-cover bg-center relative" style={{backgroundImage:`url(${selD.photo})`}}><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"/></div>}
          <div className="px-6 py-6 relative">
            <button onClick={()=>setSel(null)} className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center ${dk?'bg-white/10 text-white':'bg-black/5 text-[#8a7d74]'}`}><X size={18}/></button>
            <h2 className={`text-xl font-semibold mb-1 ${txt}`}>{selD.routeTitle}</h2>
            <div className="flex items-center gap-2 mb-4"><MapPin size={13} className={dk?'text-[#d4a574]':'text-[#8b6347]'}/><span className={`text-sm ${sub}`}>{selD.city}</span><span className={muted}>•</span><span className={`text-sm ${sub}`}>{selD.date}</span></div>
            <div className={`flex items-center gap-4 mb-6 p-3 rounded-xl ${dk?'bg-white/5':'bg-[#f5efe9]'}`}>
              {selD.weather&&<span className={`text-sm ${sub}`}>{getWeatherEmoji(selD.weather)} {selD.temp}°</span>}
              <span className="flex items-center gap-1 text-amber-400 text-sm"><Star size={13}/>{selD.points} pts</span>
            </div>
            <div className="space-y-2 mb-8">
              {selD.steps.map((st,i)=><div key={i} className={`rounded-xl p-3 flex items-center gap-3 ${dk?'bg-white/5':'bg-[#f5efe9]'}`}><span className="text-lg">{st.icon}</span><div className="flex-1"><p className={`text-sm font-medium ${txt}`}>{st.title}</p><p className={`text-xs ${muted}`}>{st.duration}</p></div>{st.completed&&<span className="text-emerald-400 text-xs">✓</span>}</div>)}
            </div>
            <button onClick={()=>setDelC(selD.id)} className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 ${dk?'bg-red-500/10 text-red-400':'bg-red-50 text-red-600'}`}><Trash2 size={16}/>{t('library.delete',lang)}</button>
          </div>
        </motion.div>
      )}</AnimatePresence>
      {/* Del confirm */}
      <AnimatePresence>{delC&&(
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[60] flex items-center justify-center px-8 bg-black/60">
          <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className={`w-full max-w-sm rounded-2xl p-6 ${dk?'bg-[#231f1d]':'bg-white'} shadow-xl`}>
            <p className={`text-lg font-semibold mb-2 ${txt}`}>{t('library.deleteconfirm',lang)}</p>
            <div className="flex gap-3 mt-6">
              <button onClick={()=>setDelC(null)} className={`flex-1 py-3 rounded-xl font-medium ${dk?'bg-white/10 text-white':'bg-[#f5efe9] text-[#8a7d74]'}`}>Cancel</button>
              <button onClick={()=>del(delC)} className="flex-1 py-3 rounded-xl font-medium bg-red-500 text-white">{t('library.delete',lang)}</button>
            </div>
          </motion.div>
        </motion.div>
      )}</AnimatePresence>
      <input ref={fRef} type="file" accept="image/*" className="hidden" onChange={onPhoto}/>
    </div>
  );
}
