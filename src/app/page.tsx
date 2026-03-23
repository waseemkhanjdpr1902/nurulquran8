"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  BookOpen, Menu, X, Search, ChevronDown, ChevronLeft, ChevronRight,
  Copy, Check, RotateCcw, Plus, Send, Bot, User, Loader2,
  Sparkles, Heart, Shield, Star, ChevronUp, ExternalLink
} from "lucide-react";
import { surahs, featuredVerses } from "@/lib/quran-data";
import { hadiths, hadithBooks, duas, duaCategories, azkar, azkarCategories, lessons, lessonCategories } from "@/lib/islamic-data";

// ─── SCROLL HELPER ──────────────────────────────────────────────────────────
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    {label:"Quran",id:"quran"},{label:"Hadith",id:"hadith"},
    {label:"Duas",id:"duas"},{label:"Azkar",id:"azkar"},
    {label:"Lessons",id:"lessons"},{label:"AI Guide",id:"ai"},
    {label:"Donate",id:"donate"},
  ];
  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/90 backdrop-blur-xl border-b border-white/5" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <button onClick={() => scrollTo("hero")} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-yellow-500 flex items-center justify-center">
            <BookOpen size={16} className="text-black" strokeWidth={2.5}/>
          </div>
          <span className="font-bold text-white text-base">NurulQuran</span>
        </button>
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <button key={l.id} onClick={() => scrollTo(l.id)}
              className="px-3 py-2 text-sm text-white/60 hover:text-yellow-400 transition-colors rounded-lg hover:bg-white/5">
              {l.label}
            </button>
          ))}
        </div>
        <div className="hidden lg:block">
          <button onClick={() => scrollTo("quran")} className="btn-gold px-5 py-2 text-sm">
            Start Reading
          </button>
        </div>
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-white/70">
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-black/95 border-t border-white/5 px-4 py-4 space-y-1">
          {links.map(l => (
            <button key={l.id} onClick={() => { scrollTo(l.id); setOpen(false); }}
              className="block w-full text-left px-3 py-3 text-white/70 hover:text-yellow-400 hover:bg-white/5 rounded-lg transition-colors text-sm font-medium">
              {l.label}
            </button>
          ))}
          <button onClick={() => { scrollTo("quran"); setOpen(false); }} className="btn-gold w-full py-3 mt-2 text-sm">
            Start Reading
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ───────────────────────────────────────────────────────────────────
function Hero({ search, setSearch }: { search: string; setSearch: (s: string) => void }) {
  const [vi, setVi] = useState(0);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setFade(true);
      setTimeout(() => { setVi(v => (v + 1) % featuredVerses.length); setFade(false); }, 300);
    }, 6000);
    return () => clearInterval(t);
  }, []);
  const v = featuredVerses[vi];
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-4 pt-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"/>
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl"/>
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage:"linear-gradient(rgba(196,152,0,1) 1px,transparent 1px),linear-gradient(90deg,rgba(196,152,0,1) 1px,transparent 1px)",backgroundSize:"50px 50px"}}/>
      </div>
      <div className="relative z-10 text-center max-w-4xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-8 text-xs font-semibold text-yellow-400 uppercase tracking-widest">
          <Sparkles size={12}/> Complete Islamic Companion <Sparkles size={12}/>
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-[1.05]">
          <span className="text-white">Read. Learn.</span><br/>
          <span className="text-yellow-400">Connect.</span>
        </h1>
        <p className="text-white/55 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Quran in 50+ languages · 6 Hadith books · Daily Duas &amp; Azkar · Islamic lessons · AI guide
        </p>
        {/* Rotating verse */}
        <div className={`card-gold p-6 md:p-8 max-w-2xl mx-auto mb-10 transition-opacity duration-300 ${fade ? "opacity-0" : "opacity-100"}`}>
          <p className="arabic text-3xl text-yellow-400 leading-loose mb-3">{v.arabic}</p>
          <p className="text-white/75 italic mb-2">"{v.translation}"</p>
          <p className="text-yellow-500/60 text-sm">{v.reference}</p>
        </div>
        {/* Search */}
        <div className="relative max-w-lg mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-500/50" size={18}/>
          <input value={search} onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && scrollTo("quran")}
            placeholder="Search surahs, hadiths, topics…"
            className="input w-full pl-11 pr-28 py-3.5 text-sm"/>
          <button onClick={() => scrollTo("quran")} className="absolute right-2 top-1/2 -translate-y-1/2 btn-gold px-4 py-2 text-sm">
            Search
          </button>
        </div>
        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {[{id:"quran",e:"📖",l:"Quran"},{id:"hadith",e:"📜",l:"Hadith"},{id:"duas",e:"🤲",l:"Duas"},
            {id:"azkar",e:"📿",l:"Azkar"},{id:"lessons",e:"📚",l:"Lessons"},{id:"ai",e:"🤖",l:"AI Guide"}].map(x => (
            <button key={x.id} onClick={() => scrollTo(x.id)}
              className="px-4 py-2 card hover:border-yellow-500/30 text-white/60 hover:text-yellow-400 text-xs font-medium transition-all rounded-xl">
              {x.e} {x.l}
            </button>
          ))}
        </div>
        <button onClick={() => scrollTo("quran")} className="text-white/30 text-xs flex items-center gap-1 mx-auto hover:text-white/60 transition-colors">
          Scroll to explore <ChevronDown size={14}/>
        </button>
      </div>
    </section>
  );
}

// ─── QURAN SECTION ──────────────────────────────────────────────────────────
function QuranSection({ search }: { search: string }) {
  const [filter, setFilter] = useState<"all"|"makkah"|"madinah">("all");
  const filtered = surahs.filter(s => {
    const ok = filter === "all" || s.revelationPlace === filter;
    const q = search.toLowerCase();
    return ok && (!q || s.transliteration.toLowerCase().includes(q) || s.translation.toLowerCase().includes(q) || String(s.id).includes(q) || s.name.includes(q));
  });
  return (
    <section id="quran" className="py-20 px-4 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="section-label"><div className="w-6 h-px bg-yellow-500/50"/>114 Chapters</div>
            <h2 className="section-title">The Noble Quran</h2>
            <p className="text-white/40 text-sm">{filtered.length} surahs · Click any to read</p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            {(["all","makkah","madinah"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all capitalize ${filter===f ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/20" : "card text-white/60 hover:text-white"}`}>
                {f==="all"?"All":f.charAt(0).toUpperCase()+f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map(s => (
            <a key={s.id} href={`/surah/${s.slug}`}
              className="card group p-4 hover:border-yellow-500/30 hover:bg-yellow-500/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-yellow-500/10 rounded-2xl">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 font-bold text-xs group-hover:bg-yellow-500/20 transition-colors">
                  {s.id}
                </div>
                <div className="text-right">
                  <div className="text-xs bg-yellow-500/10 border border-yellow-500/20 text-yellow-500/80 px-2 py-0.5 rounded-full">{s.versesCount}v</div>
                  <div className={`text-xs mt-1 ${s.revelationPlace==="makkah"?"text-yellow-500/50":"text-emerald-400/60"}`}>
                    {s.revelationPlace==="makkah"?"Makki":"Madani"}
                  </div>
                </div>
              </div>
              <p className="arabic text-xl text-yellow-400 mb-1 text-right">{s.name}</p>
              <p className="font-semibold text-white/85 text-sm">{s.transliteration}</p>
              <p className="text-white/45 text-xs">{s.translation}</p>
            </a>
          ))}
        </div>
        {filtered.length===0 && (
          <div className="text-center py-16 text-white/35">
            <BookOpen size={32} className="mx-auto mb-3 opacity-30"/>
            <p>No surahs match "{search}"</p>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── HADITH SECTION ─────────────────────────────────────────────────────────
function HadithSection() {
  const [expanded, setExpanded] = useState<number|null>(null);
  const [bookFilter, setBookFilter] = useState("all");
  const [topicFilter, setTopicFilter] = useState("all");
  const topics = ["all", ...Array.from(new Set(hadiths.map(h => h.topic)))];
  const filtered = hadiths.filter(h => topicFilter==="all" || h.topic===topicFilter);
  return (
    <section id="hadith" className="py-20 px-4 scroll-mt-20 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-label justify-center"><div className="w-6 h-px bg-yellow-500/50"/>Prophetic Traditions</div>
          <h2 className="section-title">Hadith Collections 📜</h2>
          <p className="text-white/45 max-w-xl mx-auto text-sm">Authentic sayings and actions of Prophet Muhammad ﷺ from the six major Hadith books.</p>
        </div>
        {/* Book cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {hadithBooks.map(b => (
            <button key={b.id} onClick={() => setBookFilter(b.id===bookFilter?"all":b.id)}
              className={`p-3 rounded-xl text-left transition-all ${bookFilter===b.id ? "bg-yellow-500/15 border border-yellow-500/40" : "card hover:border-white/15"}`}>
              <p className="arabic text-lg text-yellow-400 mb-1">{b.arabic}</p>
              <p className="text-white/70 text-xs font-semibold leading-snug">{b.name}</p>
              <p className="text-white/35 text-xs mt-1">{b.total.toLocaleString()} hadiths</p>
            </button>
          ))}
        </div>
        {/* Topic filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {topics.map(t => (
            <button key={t} onClick={() => setTopicFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${topicFilter===t ? "bg-yellow-500 text-black" : "card text-white/55 hover:text-white"}`}>
              {t==="all"?"All Topics":t}
            </button>
          ))}
        </div>
        {/* Hadiths */}
        <div className="space-y-3">
          {filtered.map(h => (
            <div key={h.id} className={`card rounded-2xl overflow-hidden transition-all ${expanded===h.id ? "border-yellow-500/25" : ""}`}>
              <button className="w-full text-left px-5 py-4 flex items-start gap-4"
                onClick={() => setExpanded(expanded===h.id ? null : h.id)}>
                <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold text-xs flex-shrink-0 mt-0.5">
                  {h.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${h.grade==="Sahih"?"bg-emerald-500/10 border-emerald-500/30 text-emerald-400":"bg-blue-500/10 border-blue-500/30 text-blue-400"}`}>{h.grade}</span>
                    <span className="text-xs text-yellow-500/60 bg-yellow-500/10 px-2 py-0.5 rounded-full">{h.topic}</span>
                  </div>
                  <p className="arabic text-base text-yellow-300 mb-2 leading-relaxed">{h.arabic}</p>
                  <p className="text-white/75 text-sm leading-relaxed line-clamp-2">{h.text}</p>
                </div>
                {expanded===h.id ? <ChevronUp size={16} className="text-yellow-500 flex-shrink-0 mt-2"/> : <ChevronDown size={16} className="text-white/30 flex-shrink-0 mt-2"/>}
              </button>
              {expanded===h.id && (
                <div className="px-5 pb-5 border-t border-white/5 pt-4">
                  <p className="text-white/80 text-sm leading-relaxed mb-4">{h.text}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-white/45">
                    <span>Narrator: <span className="text-yellow-400">{h.narrator}</span></span>
                    <span>Source: <span className="text-white/65">{h.source}</span></span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── DUAS SECTION ───────────────────────────────────────────────────────────
function DuasSection() {
  const [cat, setCat] = useState("all");
  const [expanded, setExpanded] = useState<number|null>(null);
  const [copied, setCopied] = useState<number|null>(null);
  const filtered = cat==="all" ? duas : duas.filter(d => d.category===cat);
  const copy = (d: typeof duas[0]) => {
    navigator.clipboard.writeText(`${d.arabic}\n\n${d.transliteration}\n\n"${d.translation}"\n\n— ${d.source}`);
    setCopied(d.id); setTimeout(() => setCopied(null), 2000);
  };
  return (
    <section id="duas" className="py-20 px-4 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-label justify-center"><div className="w-6 h-px bg-yellow-500/50"/>Supplications</div>
          <h2 className="section-title">Daily Duas 🤲</h2>
          <p className="text-white/45 max-w-xl mx-auto text-sm">Authentic duas from Quran and Sunnah for every occasion.</p>
        </div>
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {duaCategories.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${cat===c.id ? "bg-yellow-500 text-black font-bold shadow-lg shadow-yellow-500/20" : "card text-white/55 hover:text-white"}`}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map(d => (
            <div key={d.id} className="card rounded-2xl overflow-hidden hover:border-yellow-500/20 transition-all">
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-semibold text-white text-sm">{d.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-yellow-400/70 bg-yellow-500/8 px-2 py-0.5 rounded-full border border-yellow-500/15">{d.occasion}</span>
                    </div>
                  </div>
                  <button onClick={() => copy(d)} title="Copy dua"
                    className="p-2 rounded-lg bg-white/5 hover:bg-yellow-500/10 text-white/35 hover:text-yellow-400 transition-all flex-shrink-0">
                    {copied===d.id ? <Check size={14} className="text-emerald-400"/> : <Copy size={14}/>}
                  </button>
                </div>
                <p className="arabic text-2xl text-yellow-400 leading-loose text-right">{d.arabic}</p>
              </div>
              <button className="w-full px-5 py-3 border-t border-white/5 flex items-center justify-between text-white/40 hover:text-white/60 transition-colors text-xs"
                onClick={() => setExpanded(expanded===d.id ? null : d.id)}>
                <span>Show translation &amp; transliteration</span>
                {expanded===d.id ? <ChevronUp size={13}/> : <ChevronDown size={13}/>}
              </button>
              {expanded===d.id && (
                <div className="px-5 pb-5 border-t border-white/5 pt-4 space-y-3">
                  <div>
                    <p className="text-white/35 text-xs uppercase tracking-wide mb-1">Transliteration</p>
                    <p className="text-white/65 text-sm italic">{d.transliteration}</p>
                  </div>
                  <div>
                    <p className="text-white/35 text-xs uppercase tracking-wide mb-1">Translation</p>
                    <p className="text-white/80 text-sm leading-relaxed">"{d.translation}"</p>
                  </div>
                  <p className="text-yellow-500/60 text-xs font-medium">{d.source}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── AZKAR SECTION ──────────────────────────────────────────────────────────
function AzkarSection() {
  const [cat, setCat] = useState("all");
  const [counters, setCounters] = useState<Record<number,number>>({});
  const filtered = cat==="all" ? azkar : azkar.filter(z => z.category===cat);
  const inc = (id: number, max: number) => setCounters(p => ({...p, [id]: Math.min((p[id]||0)+1, max)}));
  const reset = (id: number) => setCounters(p => ({...p, [id]: 0}));
  const total = Object.values(counters).reduce((a,b) => a+b, 0);
  return (
    <section id="azkar" className="py-20 px-4 scroll-mt-20 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-label justify-center"><div className="w-6 h-px bg-yellow-500/50"/>Remembrance of Allah</div>
          <h2 className="section-title">Azkar &amp; Tasbeeh 📿</h2>
          <p className="text-white/45 max-w-xl mx-auto text-sm">Interactive counter — tap the button to count your tasbeeh. Track your daily dhikr.</p>
          {total > 0 && (
            <div className="inline-flex items-center gap-3 mt-4 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20">
              <span className="text-yellow-400 font-bold text-lg">{total}</span>
              <span className="text-white/50 text-sm">total today</span>
              <button onClick={() => setCounters({})} className="text-white/30 hover:text-white/60 text-xs underline transition-colors">Reset all</button>
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {azkarCategories.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${cat===c.id ? "bg-yellow-500 text-black font-bold" : "card text-white/55 hover:text-white"}`}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(z => {
            const cur = counters[z.id]||0;
            const done = cur >= z.count;
            const pct = Math.min((cur/z.count)*100, 100);
            return (
              <div key={z.id} className={`card rounded-2xl overflow-hidden transition-all ${done ? "border-emerald-500/30 bg-emerald-500/5" : "hover:border-yellow-500/20"}`}>
                <div className="h-1 bg-white/5"><div className={`h-full transition-all duration-300 ${done?"bg-emerald-500":"bg-yellow-500"}`} style={{width:`${pct}%`}}/></div>
                <div className="p-5">
                  <p className="arabic text-2xl text-yellow-400 leading-loose mb-2 text-right">{z.arabic}</p>
                  <p className="text-white/75 text-sm font-medium mb-0.5">{z.translation}</p>
                  <p className="text-white/40 text-xs italic mb-3">{z.transliteration.slice(0,55)}{z.transliteration.length>55?"…":""}</p>
                  <p className="text-white/45 text-xs leading-relaxed mb-4 line-clamp-2">{z.virtue}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => reset(z.id)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/60 transition-all">
                        <RotateCcw size={13}/>
                      </button>
                      <span className="text-white/35 text-xs">{z.source.slice(0,20)}</span>
                    </div>
                    <button onClick={() => inc(z.id, z.count)} disabled={done}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all active:scale-95 ${done ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 cursor-default" : "bg-yellow-500 hover:bg-yellow-400 text-black shadow-lg shadow-yellow-500/20 hover:-translate-y-0.5"}`}>
                      {done ? "✓ Done" : <><span className="text-base">{cur}</span><span className="text-black/40">/</span><span className="text-black/60">{z.count}</span><Plus size={13}/></>}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── LESSONS SECTION ────────────────────────────────────────────────────────
function LessonsSection() {
  const [cat, setCat] = useState("all");
  const [active, setActive] = useState<number|null>(null);
  const filtered = cat==="all" ? lessons : lessons.filter(l => l.category===cat);
  const lesson = active !== null ? lessons.find(l => l.id===active) : null;
  return (
    <section id="lessons" className="py-20 px-4 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-label justify-center"><div className="w-6 h-px bg-yellow-500/50"/>Islamic Knowledge</div>
          <h2 className="section-title">Learning Lessons 📚</h2>
          <p className="text-white/45 max-w-xl mx-auto text-sm">12 comprehensive lessons covering the fundamentals of Islam — from Aqeedah to Character.</p>
        </div>
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {lessonCategories.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${cat===c.id ? "bg-yellow-500 text-black font-bold" : "card text-white/55 hover:text-white"}`}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
        {/* Lesson modal */}
        {lesson && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActive(null)}>
            <div className="bg-[#0f0f17] border border-yellow-500/20 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-white/5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{lesson.emoji}</span>
                    <span className="text-xs bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full">{lesson.category}</span>
                    <span className="text-xs text-white/35 bg-white/5 px-2 py-0.5 rounded-full">{lesson.level}</span>
                    <span className="text-xs text-white/35">⏱ {lesson.duration}</span>
                  </div>
                  <h3 className="text-white font-bold text-xl">{lesson.title}</h3>
                </div>
                <button onClick={() => setActive(null)} className="p-2 hover:bg-white/10 rounded-lg text-white/50 flex-shrink-0 transition-colors"><X size={18}/></button>
              </div>
              <div className="p-6 space-y-6">
                <p className="text-white/65 leading-relaxed">{lesson.description}</p>
                {lesson.verse && (
                  <div className="card-gold p-4 rounded-xl">
                    <p className="arabic text-xl text-yellow-400 text-right leading-loose mb-2">{lesson.verse}</p>
                    <p className="text-yellow-500/70 text-sm font-medium">{lesson.verseRef}</p>
                  </div>
                )}
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2"><Star size={14} className="text-yellow-500"/> Key Points</h4>
                  <ul className="space-y-3">
                    {lesson.points.map((p, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/70 leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-yellow-500/15 border border-yellow-500/25 text-yellow-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                {lesson.hadith && (
                  <div className="card p-4 rounded-xl border-l-2 border-yellow-500/50">
                    <p className="text-white/75 italic text-sm mb-2">"{lesson.hadith}"</p>
                    <p className="text-yellow-500/60 text-xs font-medium">— {lesson.hadithSource}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        {/* Lessons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(l => (
            <button key={l.id} onClick={() => setActive(l.id)}
              className="card rounded-2xl p-5 text-left hover:border-yellow-500/25 hover:bg-yellow-500/3 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-yellow-500/10 group">
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">{l.emoji}</span>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs bg-yellow-500/10 border border-yellow-500/20 text-yellow-400/80 px-2 py-0.5 rounded-full">{l.category}</span>
                  <span className="text-xs text-white/30">{l.duration}</span>
                </div>
              </div>
              <h3 className="font-bold text-white text-sm mb-2 leading-snug">{l.title}</h3>
              <p className="text-white/45 text-xs leading-relaxed line-clamp-2">{l.description}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-yellow-400/0 group-hover:text-yellow-400/70 transition-colors font-medium">
                <span>Read lesson</span><ChevronDown size={11} className="-rotate-90"/>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── AI GUIDE ───────────────────────────────────────────────────────────────
interface Msg { role:"user"|"assistant"; content:string; }
const HINTS = [
  "What is the meaning of Surah Al-Fatiha?",
  "Tell me about the story of Prophet Yusuf",
  "What does Islam say about patience?",
  "Explain Tawakkul in Islam",
];

function AISection() {
  const [msgs, setMsgs] = useState<Msg[]>([{role:"assistant",content:"As-salamu alaykum! 🌙 I'm your NurulQuran AI guide. Ask me about the Quran, Hadith, Islamic history, or how to apply Quranic wisdom in daily life."}]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => { bottom.current?.scrollIntoView({behavior:"smooth"}); }, [msgs]);

  const send = useCallback(async (text?: string) => {
    const msg = (text||input).trim();
    if (!msg||loading) return;
    setInput(""); setError(""); setLoading(true);
    const next: Msg[] = [...msgs, {role:"user",content:msg}];
    setMsgs(next);
    try {
      const res = await fetch("/api/chat", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({message:msg, history:msgs.slice(-6)}),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error||"Failed");
      setMsgs([...next, {role:"assistant",content:data.reply}]);
    } catch(e:any) {
      setError(e.message||"Something went wrong. Please try again.");
    } finally { setLoading(false); }
  }, [input, msgs, loading]);

  return (
    <section id="ai" className="py-20 px-4 scroll-mt-20 bg-white/[0.01]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-label justify-center"><div className="w-6 h-px bg-yellow-500/50"/>Claude AI</div>
          <h2 className="section-title">AI Islamic Guide 🤖</h2>
          <p className="text-white/45 max-w-xl mx-auto text-sm">Ask anything about Quran, Hadith, or Islamic knowledge. Powered by Claude AI (requires API key).</p>
        </div>
        <div className="card rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <Sparkles size={16} className="text-white"/>
            </div>
            <div>
              <div className="text-white font-semibold text-sm">NurulQuran AI</div>
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/>Online · Powered by Claude
              </div>
            </div>
          </div>
          {/* Messages */}
          <div className="h-80 overflow-y-auto px-4 py-5 space-y-4">
            {msgs.map((m,i) => (
              <div key={i} className={`flex gap-2.5 ${m.role==="user"?"justify-end":"justify-start"}`}>
                {m.role==="assistant" && (
                  <div className="w-7 h-7 rounded-lg bg-blue-700 flex items-center justify-center flex-shrink-0 mt-1"><Bot size={13} className="text-white"/></div>
                )}
                <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role==="user" ? "bg-yellow-500/12 border border-yellow-500/20 text-white/90 rounded-tr-sm" : "bg-blue-500/10 border border-blue-500/18 text-white/80 rounded-tl-sm"}`}>
                  {m.content.split("\n").map((l,j) => <span key={j}>{l}{j<m.content.split("\n").length-1&&<br/>}</span>)}
                </div>
                {m.role==="user" && (
                  <div className="w-7 h-7 rounded-lg bg-yellow-500/20 border border-yellow-500/25 flex items-center justify-center flex-shrink-0 mt-1"><User size={13} className="text-yellow-400"/></div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-700 flex items-center justify-center"><Bot size={13} className="text-white"/></div>
                <div className="bg-blue-500/10 border border-blue-500/18 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1.5">{[0,150,300].map(d => <div key={d} className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{animationDelay:`${d}ms`}}/>)}</div>
                </div>
              </div>
            )}
            {error && <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
            <div ref={bottom}/>
          </div>
          {/* Hints */}
          {msgs.length<=1 && (
            <div className="px-4 pb-3">
              <p className="text-white/25 text-xs mb-2">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {HINTS.map(q => (
                  <button key={q} onClick={() => send(q)} className="text-xs px-3 py-1.5 rounded-full card text-white/55 hover:text-yellow-400 hover:border-yellow-500/25 transition-all">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
          {/* Input */}
          <div className="px-4 pb-4 pt-3 border-t border-white/5">
            <div className="flex gap-2.5">
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key==="Enter"&&!e.shiftKey&&send()}
                placeholder="Ask about any verse, surah, or Islamic topic…"
                className="input flex-1 px-4 py-3 text-sm rounded-xl"/>
              <button onClick={() => send()} disabled={!input.trim()||loading}
                className={`px-4 rounded-xl transition-all flex-shrink-0 flex items-center justify-center ${input.trim()&&!loading ? "bg-yellow-500 hover:bg-yellow-400 text-black shadow-lg shadow-yellow-500/25" : "bg-white/5 text-white/20 cursor-not-allowed"}`}>
                {loading ? <Loader2 size={18} className="animate-spin"/> : <Send size={18}/>}
              </button>
            </div>
            <p className="text-white/20 text-xs text-center mt-2">For educational purposes only. Requires ANTHROPIC_API_KEY.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── DONATE SECTION ─────────────────────────────────────────────────────────
declare global { interface Window { Razorpay: any } }
function DonateSection() {
  const PRESETS = [100,500,1000,2500];
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const final = isCustom ? (parseFloat(custom)||0) : amount;

  const loadRzp = () => new Promise<boolean>(res => {
    if (window.Razorpay) return res(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => res(true); s.onerror = () => res(false);
    document.body.appendChild(s);
  });

  const donate = async () => {
    if (final < 1) { setError("Minimum ₹1"); return; }
    setError(""); setLoading(true);
    try {
      const ok = await loadRzp();
      if (!ok) throw new Error("Could not load payment gateway");
      const res = await fetch("/api/payment", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({amount:final, currency:"INR", notes:{donor:name||"Anonymous"}}),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error||"Order failed");
      new window.Razorpay({
        key:data.keyId, amount:data.order.amount, currency:data.order.currency,
        name:"NurulQuran", description:"Sadaqah Jariyah", order_id:data.order.id,
        prefill:{name,email}, theme:{color:"#c49800"},
        modal:{ondismiss:() => setLoading(false)},
        handler: async (r:any) => {
          const v = await fetch("/api/payment",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});
          const vd = await v.json();
          if (vd.success) setSuccess(true); else setError("Verification failed.");
          setLoading(false);
        },
      }).open();
    } catch(e:any) { setError(e.message); setLoading(false); }
  };

  if (success) return (
    <section id="donate" className="py-20 px-4 scroll-mt-20"><div className="max-w-lg mx-auto text-center">
      <div className="card-gold rounded-2xl p-10">
        <div className="text-5xl mb-4">🤲</div>
        <h3 className="text-2xl font-bold text-white mb-3">JazakAllahu Khayran!</h3>
        <p className="text-white/60 mb-6">Your donation of <span className="text-yellow-400 font-bold">₹{final}</span> was received. May Allah accept it as Sadaqah Jariyah.</p>
        <button onClick={() => { setSuccess(false); setAmount(500); }} className="btn-ghost px-6 py-3 text-sm">Make Another Donation</button>
      </div>
    </div></section>
  );

  return (
    <section id="donate" className="py-20 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="section-label"><div className="w-6 h-px bg-yellow-500/50"/>Sadaqah Jariyah</div>
          <h2 className="section-title">Support NurulQuran<br/><span className="text-yellow-400">Keep It Free For All</span></h2>
          <p className="text-white/55 mb-8 leading-relaxed">NurulQuran is completely free. Every rupee donated helps us maintain servers, improve features, and keep the Quran accessible to millions worldwide.</p>
          <div className="card p-5 rounded-xl border-l-2 border-yellow-500/60 mb-8">
            <p className="text-white/75 italic mb-2">"When a person dies, his deeds come to an end except for three: Sadaqah Jariyah, knowledge by which people benefit, or a pious son who prays for him."</p>
            <p className="text-yellow-500/60 text-sm font-medium">— Sahih Muslim 1631</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[{v:"5M+",l:"Visitors/year"},{v:"114",l:"Surahs"},{v:"100%",l:"Free"}].map(s => (
              <div key={s.l} className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{s.v}</div>
                <div className="text-white/40 text-xs mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card-gold rounded-2xl p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/15 flex items-center justify-center">
              <Heart className="text-yellow-500 fill-yellow-500/30" size={20}/>
            </div>
            <div>
              <p className="font-bold text-white">Donate via Razorpay</p>
              <p className="text-white/40 text-xs">100% goes to platform</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {PRESETS.map(a => (
              <button key={a} onClick={() => { setAmount(a); setIsCustom(false); setCustom(""); }}
                className={`py-3 rounded-xl text-sm font-bold transition-all ${!isCustom&&amount===a ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/20" : "card text-white/65 hover:text-white"}`}>
                ₹{a}
              </button>
            ))}
          </div>
          <button onClick={() => setIsCustom(true)} className={`w-full py-2.5 rounded-xl text-sm mb-4 transition-all border ${isCustom ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-400" : "card text-white/50 hover:text-white"}`}>
            Custom Amount
          </button>
          {isCustom && (
            <div className="relative mb-4">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-yellow-500 font-bold">₹</span>
              <input type="number" min="1" placeholder="Enter amount" value={custom} onChange={e => setCustom(e.target.value)} autoFocus
                className="input w-full pl-7 pr-4 py-3 text-sm"/>
            </div>
          )}
          <div className="space-y-2.5 mb-5">
            <input placeholder="Your name (optional)" value={name} onChange={e => setName(e.target.value)} className="input w-full px-4 py-3 text-sm"/>
            <input type="email" placeholder="Email for receipt (optional)" value={email} onChange={e => setEmail(e.target.value)} className="input w-full px-4 py-3 text-sm"/>
          </div>
          {error && <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
          <button onClick={donate} disabled={loading||final<1}
            className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2.5 transition-all ${final>=1&&!loading ? "btn-gold shadow-xl shadow-yellow-500/20" : "bg-white/5 text-white/25 cursor-not-allowed"}`}>
            {loading ? <><Loader2 size={18} className="animate-spin"/>Processing…</> : <><Heart size={18} className="fill-black/20"/>Donate ₹{final||0}</>}
          </button>
          <div className="flex items-center justify-center gap-4 mt-4 text-white/20 text-xs">
            <span className="flex items-center gap-1"><Shield size={11}/>Secure</span>
            <span className="flex items-center gap-1"><Star size={11}/>Sadaqah Jariyah</span>
            <span>Razorpay</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    {title:"Explore", items:[{l:"Quran",id:"quran"},{l:"Hadith",id:"hadith"},{l:"Daily Duas",id:"duas"},{l:"Azkar",id:"azkar"},{l:"Lessons",id:"lessons"}]},
    {title:"Tools",   items:[{l:"AI Guide",id:"ai"},{l:"Donate",id:"donate"},{l:"Search",id:"quran"}]},
  ];
  return (
    <footer className="border-t border-white/5 pt-14 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-500 flex items-center justify-center"><BookOpen size={15} className="text-black" strokeWidth={2.5}/></div>
              <span className="font-bold text-white">NurulQuran</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-4">Your complete Islamic companion. Quran, Hadith, Duas, Azkar &amp; Lessons — all free, forever.</p>
            <p className="text-white/25 text-xs italic">"Indeed, it is We who sent down the Quran and indeed, We will be its guardian." — Al-Hijr 15:9</p>
          </div>
          {cols.map(c => (
            <div key={c.title}>
              <h4 className="font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.items.map(i => (
                  <li key={i.l}><button onClick={() => scrollTo(i.id)} className="text-white/40 hover:text-yellow-400 text-sm transition-colors">{i.l}</button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="divider mb-6"/>
        <p className="text-center text-white/20 text-xs">© 2026 NurulQuran · Built with ❤️ for the Ummah · Free forever</p>
      </div>
    </footer>
  );
}

// ─── PAYMENT API ─────────────────────────────────────────────────────────────
// (Lives in src/app/api/payment/route.ts — see that file)

// ─── ROOT PAGE ───────────────────────────────────────────────────────────────
export default function Page() {
  const [search, setSearch] = useState("");
  return (
    <>
      <Navbar/>
      <Hero search={search} setSearch={setSearch}/>
      <QuranSection search={search}/>
      <HadithSection/>
      <DuasSection/>
      <AzkarSection/>
      <LessonsSection/>
      <AISection/>
      <DonateSection/>
      <Footer/>
    </>
  );
}
