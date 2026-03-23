import type { Metadata } from "next";
import { surahs } from "@/lib/quran-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> {
  const { slug } = await params;
  const s = surahs.find(x => x.slug === slug);
  if (!s) return { title: "Not Found" };
  return { title: `Surah ${s.transliteration} (${s.id}) — NurulQuran`, description: `${s.translation} · ${s.versesCount} verses · ${s.revelationPlace}` };
}
export function generateStaticParams() { return surahs.map(s => ({ slug: s.slug })); }

export default async function SurahPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  const s = surahs.find(x => x.slug === slug);
  if (!s) notFound();
  const idx = surahs.findIndex(x => x.slug === slug);
  const prev = idx > 0 ? surahs[idx-1] : null;
  const next = idx < surahs.length-1 ? surahs[idx+1] : null;
  return (
    <div style={{background:"#0b0b0f",minHeight:"100vh",color:"#f5f3ee"}}>
      <style>{`body{background:#0b0b0f} .arabic{font-family:'Amiri',serif;direction:rtl}`}</style>
      <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet"/>
      <div style={{maxWidth:800,margin:"0 auto",padding:"32px 16px"}}>
        <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:8,color:"rgba(245,243,238,.5)",textDecoration:"none",marginBottom:32,fontSize:14}}>
          <ArrowLeft size={16}/> Back to all Surahs
        </Link>
        <div style={{background:"rgba(255,255,255,.035)",border:"1px solid rgba(196,152,0,.2)",borderRadius:24,padding:"40px 32px",textAlign:"center",marginBottom:24}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 16px",borderRadius:100,background:"rgba(196,152,0,.1)",border:"1px solid rgba(196,152,0,.2)",marginBottom:24}}>
            <span style={{color:"rgba(196,152,0,.7)",fontSize:11,fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase"}}>Surah {s.id} · {s.revelationPlace.charAt(0).toUpperCase()+s.revelationPlace.slice(1)}</span>
          </div>
          <p className="arabic" style={{fontSize:64,color:"#c49800",marginBottom:16,lineHeight:1.3}}>{s.name}</p>
          <h1 style={{fontSize:28,fontWeight:800,color:"#f5f3ee",marginBottom:8}}>{s.transliteration}</h1>
          <p style={{color:"rgba(245,243,238,.5)",fontSize:16,marginBottom:16}}>{s.translation}</p>
          <p style={{color:"rgba(245,243,238,.35)",fontSize:13}}>{s.versesCount} verses</p>
          {s.id!==1&&s.id!==9&&(
            <div style={{marginTop:32,paddingTop:32,borderTop:"1px solid rgba(255,255,255,.06)"}}>
              <p className="arabic" style={{fontSize:28,color:"rgba(196,152,0,.8)"}}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
              <p style={{color:"rgba(245,243,238,.45)",fontSize:13,marginTop:8,fontStyle:"italic"}}>In the name of Allah, the Most Gracious, the Most Merciful.</p>
            </div>
          )}
        </div>
        <div style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.08)",borderRadius:16,padding:24,textAlign:"center",marginBottom:24}}>
          <BookOpen size={28} style={{color:"rgba(245,243,238,.2)",margin:"0 auto 12px"}}/>
          <p style={{color:"rgba(245,243,238,.4)",fontSize:14,marginBottom:8}}>Full verse content loads from the Quran API.</p>
          <p style={{color:"rgba(245,243,238,.25)",fontSize:12}}>
            Connect to <a href="https://alquran.cloud/api" target="_blank" rel="noopener noreferrer" style={{color:"#c49800"}}>alquran.cloud/api</a> for live verse data.
          </p>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
          {prev ? (
            <Link href={`/surah/${prev.slug}`} style={{display:"flex",alignItems:"center",gap:10,padding:"14px 20px",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:14,textDecoration:"none",flex:1}}>
              <ArrowLeft size={15} style={{color:"#c49800",flexShrink:0}}/>
              <div><p style={{color:"rgba(245,243,238,.35)",fontSize:11}}>Previous</p><p style={{color:"rgba(245,243,238,.8)",fontSize:13,fontWeight:600}}>{prev.transliteration}</p></div>
            </Link>
          ) : <div/>}
          {next && (
            <Link href={`/surah/${next.slug}`} style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:10,padding:"14px 20px",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:14,textDecoration:"none",flex:1,textAlign:"right"}}>
              <div><p style={{color:"rgba(245,243,238,.35)",fontSize:11}}>Next</p><p style={{color:"rgba(245,243,238,.8)",fontSize:13,fontWeight:600}}>{next.transliteration}</p></div>
              <ArrowLeft size={15} style={{color:"#c49800",transform:"rotate(180deg)",flexShrink:0}}/>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
