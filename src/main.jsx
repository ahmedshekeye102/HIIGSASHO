import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Flame, CalendarDays, ChartNoAxesColumnIncreasing, Target, Settings, Plus, Bell, BellRing,
  Check, ChevronLeft, ChevronRight, Menu, X, Trash2, Sparkles, Trophy,
  Circle, Languages, ListTodo, Clock3, ArrowUpRight, Sun, Moon
} from 'lucide-react';
import './style.css';

const todayKey = () => new Date().toISOString().slice(0,10);
const initialPlans = [
  { id: 1, title: 'Baro programming', titleSo: 'Baro programming', category: 'Learning', date: todayKey(), done: false },
  { id: 2, title: 'Read for 20 minutes', titleSo: 'Akhri buug 20 daqiiqo', category: 'Personal', date: todayKey(), done: false },
  { id: 3, title: 'Plan tomorrow', titleSo: 'Qorshee berri', category: 'Planning', date: todayKey(), done: false }
];
const words = {
  so: {
    overview:'Guudmar', today:'Qorshayaasha Maanta', calendar:'Jadwalka', progress:'Horumarka',
    goals:'Yoolalka', settings:'Dejinta', greeting:'Ku soo dhawoow', subtitle:'Maalin kasta tallaabo u qaad hiigsigaaga.',
    current:'Joogteynta Hadda', longest:'Joogteyntii Ugu Dheerayd', completion:'Dhammaystirka',
    add:'Qorshe cusub', addTitle:'Ku dar qorshe', planName:'Magaca qorshaha', category:'Qaybta',
    save:'Kaydi qorshaha', cancel:'Ka noqo', done:'Dhammaystiran', pending:'Hadhsan',
    empty:'Weli qorshe ma lihid. Ku dar qorshahaaga koowaad.', allDone:'Dhammaan qorshayaashii maanta waa la dhammaystiray!',
    streakNote:'Dhammaystir qorshayaasha maanta si aad u ilaaliso joogteyntaada.',
    days:'Maalmood', best:'Ugu fiican', plans:'Qorshayaal', thisWeek:'Toddobaadkan',
    language:'Luuqadda', somali:'Af-Soomaali', english:'English', theme:'Muuqaalka',
    reminders:'Xusuusin maalinle ah', reminderText:'Hel ogeysiis ku xusuusinaya qorshayaashaada.', enableReminder:'Daar ogeysiisyada', disableReminder:'Demi ogeysiisyada', reminderTime:'Waqtiga xusuusinta', permissionNeeded:'Oggolaanshaha ogeysiiska ayaa loo baahan yahay.', reminderOn:'Xusuusintu way shidan tahay', reminderOff:'Xusuusintu way dansan tahay', testReminder:'Tijaabi ogeysiiska',
    dark:'Madow', light:'Iftiin', reset:'Tirtir dhammaan xogta', resetAsk:'Ma hubtaa inaad tirtirayso qorshayaasha oo dhan?',
    learning:'Waxbarasho', personal:'Shakhsi', work:'Shaqo', health:'Caafimaad', planning:'Qorshayn',
    delete:'Tirtir', todayLabel:'Maanta', noCalendar:'Ma jiraan qorshayaal maalintan.',
    quote:'Guushu waxay ka bilaabataa tallaabo yar oo joogto ah.', welcome:'Diyaar ma u tahay maalin wax-ku-ool ah?'
  },
  en: {
    overview:'Overview', today:"Today's Plans", calendar:'Calendar', progress:'Progress',
    goals:'Goals', settings:'Settings', greeting:'Welcome back', subtitle:'Take one step toward your goals every day.',
    current:'Current Streak', longest:'Longest Streak', completion:'Completion',
    add:'New plan', addTitle:'Add a plan', planName:'Plan name', category:'Category',
    save:'Save plan', cancel:'Cancel', done:'Completed', pending:'Remaining',
    empty:'No plans yet. Add your first plan.', allDone:"All of today's plans are complete!",
    streakNote:'Complete today’s plans to keep your streak alive.',
    days:'Days', best:'Best', plans:'Plans', thisWeek:'This week',
    language:'Language', somali:'Somali', english:'English', theme:'Appearance',
    reminders:'Daily reminders', reminderText:'Get a notification reminding you about your plans.', enableReminder:'Enable notifications', disableReminder:'Turn off notifications', reminderTime:'Reminder time', permissionNeeded:'Notification permission is required.', reminderOn:'Reminders are enabled', reminderOff:'Reminders are off', testReminder:'Test notification',
    dark:'Dark', light:'Light', reset:'Clear all data', resetAsk:'Are you sure you want to clear all plans?',
    learning:'Learning', personal:'Personal', work:'Work', health:'Health', planning:'Planning',
    delete:'Delete', todayLabel:'Today', noCalendar:'No plans for this day.',
    quote:'Success begins with one small, consistent step.', welcome:'Ready to make today count?'
  }
};

function App() {
  const [lang,setLang] = useState(()=>localStorage.getItem('hiigasho-lang') || 'so');
  const [plans,setPlans] = useState(()=>JSON.parse(localStorage.getItem('hiigasho-plans') || 'null') || initialPlans);
  const [page,setPage] = useState('home');
  const [modal,setModal] = useState(false);
  const [name,setName] = useState('');
  const [category,setCategory] = useState('learning');
  const [selectedDate,setSelectedDate] = useState(todayKey());
  const [light,setLight] = useState(false);
  const [reminderEnabled,setReminderEnabled] = useState(()=>localStorage.getItem('hiigasho-reminder-enabled')==='true');
  const [reminderTime,setReminderTime] = useState(()=>localStorage.getItem('hiigasho-reminder-time') || '20:00');
  const [notice,setNotice] = useState('');
  const t = words[lang];
  useEffect(()=>localStorage.setItem('hiigasho-plans',JSON.stringify(plans)),[plans]);
  useEffect(()=>localStorage.setItem('hiigasho-lang',lang),[lang]);
  useEffect(()=>localStorage.setItem('hiigasho-reminder-enabled',String(reminderEnabled)),[reminderEnabled]);
  useEffect(()=>localStorage.setItem('hiigasho-reminder-time',reminderTime),[reminderTime]);

  const sendReminder = async (test=false) => {
    if (!('Notification' in window)) { setNotice(lang==='so'?'Browser-kan ma taageero notifications.':'This browser does not support notifications.'); return; }
    let permission = Notification.permission;
    if (permission !== 'granted') permission = await Notification.requestPermission();
    if (permission !== 'granted') { setNotice(t.permissionNeeded); return; }
    if ('serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready;
        await reg.showNotification('HIIGSASHO', {
          body: test ? (lang==='so'?'Tani waa ogeysiis tijaabo ah.':'This is a test notification.') : t.streakNote,
          icon: import.meta.env.BASE_URL + 'icon.svg',
          badge: import.meta.env.BASE_URL + 'icon.svg',
          tag: test ? 'hiigasho-test' : 'hiigasho-daily',
          data: { url: import.meta.env.BASE_URL }
        });
      } catch {
        new Notification('HIIGSASHO', { body: test ? 'Test reminder' : t.streakNote });
      }
    } else {
      new Notification('HIIGSASHO', { body: test ? 'Test reminder' : t.streakNote });
    }
    setNotice(test ? (lang==='so'?'Ogeysiiska tijaabada waa la diray.':'Test notification sent.') : '');
  };

  useEffect(()=>{
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(()=>{});
  },[]);
  useEffect(()=>{
    if (!reminderEnabled) return;
    const check = () => {
      const now = new Date();
      const current = String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
      const last = localStorage.getItem('hiigasho-reminder-last');
      const today = todayKey();
      if (current===reminderTime && last!==today) {
        sendReminder(false);
        localStorage.setItem('hiigasho-reminder-last',today);
      }
    };
    check();
    const timer = window.setInterval(check,15000);
    return ()=>window.clearInterval(timer);
  },[reminderEnabled,reminderTime,lang]);

  const completedDates = useMemo(()=>{
    const grouped = {};
    plans.forEach(p=>{ (grouped[p.date] ||= []).push(p); });
    return Object.keys(grouped).filter(d=>grouped[d].length && grouped[d].every(p=>p.done)).sort();
  },[plans]);
  const streak = useMemo(()=>{
    let count=0, d=new Date(); d.setHours(0,0,0,0);
    // A streak can include today if complete, otherwise it is measured from yesterday.
    const todayDone = completedDates.includes(todayKey());
    if(!todayDone) d.setDate(d.getDate()-1);
    while(completedDates.includes(d.toISOString().slice(0,10))){ count++; d.setDate(d.getDate()-1); }
    return count;
  },[completedDates]);
  const longest = useMemo(()=>{
    let best=0, run=0, prev=null;
    completedDates.forEach(key=>{
      const d=new Date(key+'T00:00:00');
      if(prev){ const diff=(d-prev)/86400000; run=diff===1?run+1:1; } else run=1;
      best=Math.max(best,run); prev=d;
    });
    return best;
  },[completedDates]);
  const todayPlans = plans.filter(p=>p.date===todayKey());
  const completedToday = todayPlans.filter(p=>p.done).length;
  const percent = todayPlans.length ? Math.round(completedToday/todayPlans.length*100) : 0;
  const togglePlan = id => setPlans(old=>old.map(p=>p.id===id?{...p,done:!p.done}:p));
  const addPlan = e => {
    e.preventDefault(); if(!name.trim()) return;
    setPlans(old=>[...old,{id:Date.now(),title:name.trim(),titleSo:name.trim(),category,date:selectedDate,done:false}]);
    setName(''); setModal(false); setPage('home');
  };
  const deletePlan = id => setPlans(old=>old.filter(p=>p.id!==id));
  const nav = [
    ['home',t.overview, Sparkles],['calendar',t.calendar,CalendarDays],
    ['progress',t.progress,ChartNoAxesColumnIncreasing],['settings',t.settings,Settings]
  ];
  const categoryName = c => t[c] || c;

  return <div className={light?'app light':'app'}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">H<span>✦</span></div><div><b>HIIGSASHO</b><small>PLAN · FOCUS · ACHIEVE</small></div></div>
      <div className="side-label">{lang==='so'?'MENU':'MENU'}</div>
      {nav.map(([id,label,Icon])=><button key={id} className={'nav-item '+(page===id?'active':'')} onClick={()=>setPage(id)}><Icon size={18}/><span>{label}</span>{page===id&&<i/>}</button>)}
      <div className="sidebar-bottom"><div className="quote-mark">“</div><p>{t.quote}</p><span>HIIGSASHO MINDSET</span></div>
    </aside>

    <main className="main">
      <header className="topbar">
        <div className="mobile-brand"><div className="brand-mark small">H</div><b>HIIGSASHO</b></div>
        <div className="top-right"><span className="date-pill"><CalendarDays size={15}/>{new Date().toLocaleDateString(lang==='so'?'so-SO':'en-US',{weekday:'short',month:'short',day:'numeric'})}</span><button className="icon-btn" onClick={()=>setLang(lang==='so'?'en':'so')} title="Change language"><Languages size={18}/><small>{lang.toUpperCase()}</small></button><button className="icon-btn" onClick={()=>setLight(!light)} title="Toggle theme">{light?<Moon size={18}/>:<Sun size={18}/>}</button></div>
      </header>

      {page==='home'&&<section className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="gold-dot"/> {t.greeting}</div><h1>{t.welcome}</h1><p className="muted">{t.subtitle}</p></div><button className="gold-btn" onClick={()=>{setSelectedDate(todayKey());setModal(true)}}><Plus size={18}/>{t.add}</button></div>
        <div className="hero-streak">
          <div className="hero-glow"/><div className="streak-top"><span className="eyebrow gold-text"><Flame size={15}/> {t.current}</span><span className="live-chip">● LIVE</span></div>
          <div className="streak-number"><strong>{streak}</strong><span>{t.days}</span><Flame className="big-flame" size={46}/></div>
          <p>{t.streakNote}</p>
          <div className="streak-track"><span style={{width:`${Math.min(100,(streak%7)/7*100)}%`}}/></div>
          <div className="streak-foot"><span>{lang==='so'?'Joogtee dadaalka':'Keep showing up'}</span><span>{streak} / 7 {t.days}</span></div>
        </div>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-icon"><Trophy size={18}/></div><span>{t.longest}</span><b>{longest} <small>{t.days}</small></b></div>
          <div className="stat-card"><div className="stat-icon"><ChartNoAxesColumnIncreasing size={18}/></div><span>{t.completion}</span><b>{percent}%</b><div className="mini-progress"><i style={{width:percent+'%'}}/></div></div>
          <div className="stat-card"><div className="stat-icon"><ListTodo size={18}/></div><span>{t.today}</span><b>{completedToday}<small> / {todayPlans.length}</small></b></div>
        </div>
        <div className="section-heading"><div><span className="eyebrow">{t.todayLabel.toUpperCase()}</span><h2>{t.today}</h2></div><span className="count-pill">{completedToday}/{todayPlans.length} {t.done}</span></div>
        <div className="plan-list">
          {todayPlans.length===0?<div className="empty"><div className="empty-icon"><Sparkles/></div><b>{t.empty}</b><button className="text-btn" onClick={()=>setModal(true)}>{t.add} <ArrowUpRight size={15}/></button></div>:todayPlans.map(p=><div className={'plan-row '+(p.done?'is-done':'')} key={p.id}><button className="check-btn" onClick={()=>togglePlan(p.id)}>{p.done?<Check size={16}/>:<Circle size={16}/>}</button><div className="plan-copy"><b>{lang==='so'?p.titleSo:p.title}</b><small>{categoryName(p.category)}</small></div><span className={'status '+(p.done?'complete':'')}>{p.done?t.done:t.pending}</span><button className="delete-btn" onClick={()=>deletePlan(p.id)} title={t.delete}><Trash2 size={15}/></button></div>)}
          {todayPlans.length>0&&completedToday===todayPlans.length&&<div className="all-done"><Trophy size={18}/>{t.allDone}</div>}
        </div>
      </section>}

      {page==='calendar'&&<section className="content"><div className="page-heading"><span className="eyebrow">HIIGSASHO / {t.calendar.toUpperCase()}</span><h1>{t.calendar}</h1><p className="muted">{lang==='so'?'La soco maalmaha aad qorshayaasha dhammaystirtay.':'Track the days you completed your plans.'}</p></div><Calendar plans={plans} selectedDate={selectedDate} setSelectedDate={setSelectedDate} lang={lang}/><div className="section-heading"><h2>{selectedDate}</h2><button className="gold-btn compact" onClick={()=>setModal(true)}><Plus size={16}/>{t.add}</button></div><div className="plan-list">{plans.filter(p=>p.date===selectedDate).map(p=><div className={'plan-row '+(p.done?'is-done':'')} key={p.id}><button className="check-btn" onClick={()=>togglePlan(p.id)}>{p.done?<Check size={16}/>:<Circle size={16}/>}</button><div className="plan-copy"><b>{p.title}</b><small>{categoryName(p.category)}</small></div><button className="delete-btn" onClick={()=>deletePlan(p.id)}><Trash2 size={15}/></button></div>)}{!plans.some(p=>p.date===selectedDate)&&<div className="empty">{t.noCalendar}</div>}</div></section>}

      {page==='progress'&&<section className="content"><div className="page-heading"><span className="eyebrow">HIIGSASHO / INSIGHTS</span><h1>{t.progress}</h1><p className="muted">{lang==='so'?'Dadaalkaaga iyo joogteyntaada guud.':'Your consistency at a glance.'}</p></div><div className="progress-hero"><div className="ring" style={{'--pct':`${completedDates.length?Math.min(100,Math.round(completedDates.length/30*100)):0}%`}}><div><b>{completedDates.length}</b><small>{t.days}</small></div></div><div><span className="eyebrow gold-text">{t.current}</span><h2>{streak} {t.days}</h2><p className="muted">{t.longest}: {longest} {t.days}</p></div></div><div className="stats-grid"><div className="stat-card"><div className="stat-icon"><Trophy size={18}/></div><span>{t.longest}</span><b>{longest} {t.days}</b></div><div className="stat-card"><div className="stat-icon"><Check size={18}/></div><span>{lang==='so'?'Maalmo guul leh':'Successful days'}</span><b>{completedDates.length}</b></div></div><div className="section-heading"><h2>{t.thisWeek}</h2></div><div className="week-bars">{Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-(6-i));let k=d.toISOString().slice(0,10);let ok=completedDates.includes(k);return <div className="week-day" key={k}><div className={'bar '+(ok?'filled':'')}><span>{ok?'✓':''}</span></div><small>{d.toLocaleDateString(lang==='so'?'so-SO':'en-US',{weekday:'short'})}</small></div>})}</div></section>}

      {page==='settings'&&<section className="content"><div className="page-heading"><span className="eyebrow">HIIGSASHO / PREFERENCES</span><h1>{t.settings}</h1><p className="muted">{lang==='so'?'Habee khibraddaada HIIGSASHO.':'Make HIIGSASHO feel like yours.'}</p></div><div className="settings-card"><div className="setting-row"><div className="setting-icon"><Languages/></div><div className="setting-copy"><b>{t.language}</b><small>{lang==='so'?'Dooro luuqadda app-ka':'Choose your app language'}</small></div><select value={lang} onChange={e=>setLang(e.target.value)}><option value="so">🇸🇴 {t.somali}</option><option value="en">🇬🇧 English</option></select></div><div className="setting-row"><div className="setting-icon"><Sun/></div><div className="setting-copy"><b>{t.theme}</b><small>{lang==='so'?'Dooro muuqaalka aad jeceshahay':'Choose your preferred appearance'}</small></div><button className="outline-btn" onClick={()=>setLight(!light)}>{light?t.light:t.dark}</button></div><div className="setting-row"><div className="setting-icon"><BellRing/></div><div className="setting-copy"><b>{t.reminders}</b><small>{t.reminderText}</small></div><button className={'outline-btn '+(reminderEnabled?'enabled':'')} onClick={async()=>{if(!reminderEnabled){if(!('Notification' in window)){setNotice(lang==='so'?'Browser-kan ma taageero notifications.':'This browser does not support notifications.');return;}const p=await Notification.requestPermission();if(p!=='granted'){setNotice(t.permissionNeeded);return;}setReminderEnabled(true);setNotice(t.reminderOn);}else{setReminderEnabled(false);setNotice(t.reminderOff);}}}>{reminderEnabled?t.disableReminder:t.enableReminder}</button></div><div className="setting-row"><div className="setting-icon"><Clock3/></div><div className="setting-copy"><b>{t.reminderTime}</b><small>{reminderEnabled?t.reminderOn:t.reminderOff}</small></div><input className="time-input" aria-label={t.reminderTime} type="time" value={reminderTime} onChange={e=>setReminderTime(e.target.value)}/><button className="outline-btn" onClick={()=>sendReminder(true)}><Bell size={14}/></button></div>{notice&&<div className="notice-line">{notice}</div>}<div className="setting-row danger-row"><div className="setting-icon"><Trash2/></div><div className="setting-copy"><b>{t.reset}</b><small>{lang==='so'?'Ka saar dhammaan qorshayaasha kaydsan':'Remove all saved plans'}</small></div><button className="outline-btn danger" onClick={()=>{if(confirm(t.resetAsk))setPlans([])}}>{t.delete}</button></div></div><div className="about"><div className="brand-mark">H<span>✦</span></div><b>HIIGSASHO</b><p>Qorshee. Joogtee. Guulayso.</p><small>VERSION 1.0 · MADE FOR YOUR NEXT CHAPTER</small></div></section>}
      <footer className="footer">© 2027 HIIGSASHO <span>•</span> {lang==='so'?'Tallaabo kasta waa muhiim.':'Every step matters.'}</footer>
    </main>

    <nav className="mobile-nav">{nav.map(([id,label,Icon])=><button key={id} className={page===id?'active':''} onClick={()=>setPage(id)}><Icon size={19}/><small>{label}</small></button>)}</nav>

    {modal&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="modal" onSubmit={addPlan}><div className="modal-head"><div><span className="eyebrow gold-text">HIIGSASHO / NEW</span><h2>{t.addTitle}</h2></div><button type="button" className="icon-btn" onClick={()=>setModal(false)}><X/></button></div><label>{t.planName}</label><input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder={lang==='so'?'Tusaale: Akhri 10 bog':'e.g. Read 10 pages'} required/><label>{t.category}</label><select value={category} onChange={e=>setCategory(e.target.value)}><option value="learning">{t.learning}</option><option value="personal">{t.personal}</option><option value="work">{t.work}</option><option value="health">{t.health}</option><option value="planning">{t.planning}</option></select><label>{lang==='so'?'Taariikh':'Date'}</label><input type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)}/><div className="modal-actions"><button type="button" className="outline-btn" onClick={()=>setModal(false)}>{t.cancel}</button><button className="gold-btn" type="submit"><Plus size={17}/>{t.save}</button></div></form></div>}
  </div>;
}

function Calendar({plans,selectedDate,setSelectedDate,lang}) {
  const [month,setMonth]=useState(new Date());
  const year=month.getFullYear(), m=month.getMonth();
  const first=new Date(year,m,1).getDay(), count=new Date(year,m+1,0).getDate();
  const completed = plans.reduce((a,p)=>{if(p.done)a.add(p.date);return a},new Set());
  const monthName=month.toLocaleDateString(lang==='so'?'so-SO':'en-US',{month:'long',year:'numeric'});
  const days=lang==='so'?['Ax','Is','Tl','Ar','Kh','Ju','Sa']:['Su','Mo','Tu','We','Th','Fr','Sa'];
  return <div className="calendar-card"><div className="calendar-head"><button className="icon-btn" onClick={()=>setMonth(new Date(year,m-1,1))}><ChevronLeft/></button><h2>{monthName}</h2><button className="icon-btn" onClick={()=>setMonth(new Date(year,m+1,1))}><ChevronRight/></button></div><div className="calendar-grid">{days.map(d=><b className="weekday" key={d}>{d}</b>)}{Array.from({length:first},(_,i)=><span key={'blank'+i}/>)}{Array.from({length:count},(_,i)=>{let n=i+1,k=`${year}-${String(m+1).padStart(2,'0')}-${String(n).padStart(2,'0')}`;let done=completed.has(k),active=selectedDate===k;return <button key={k} onClick={()=>setSelectedDate(k)} className={'cal-day '+(done?'marked ':'')+(active?'selected':'')}>{n}{done&&<i/>}</button>})}</div><div className="calendar-legend"><span><i className="legend-gold"/> {lang==='so'?'Qorshe la dhammaystiray':'Completed plan'}</span><span><i className="legend-outline"/> {lang==='so'?'Maalinta la doortay':'Selected day'}</span></div></div>
}

createRoot(document.getElementById('root')).render(<App/>);
