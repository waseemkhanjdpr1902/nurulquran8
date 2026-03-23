import Link from "next/link";
export default function NotFound() {
  return (
    <div style={{background:"#0b0b0f",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:"#f5f3ee",textAlign:"center",padding:24}}>
      <div>
        <p style={{fontSize:80,marginBottom:16,opacity:.3}}>٤٠٤</p>
        <h1 style={{fontSize:28,fontWeight:800,marginBottom:12}}>Page Not Found</h1>
        <p style={{color:"rgba(245,243,238,.5)",marginBottom:32,maxWidth:360}}>"And He found you lost and guided you." — Ad-Duhaa 93:7</p>
        <Link href="/" style={{background:"#c49800",color:"#000",fontWeight:700,padding:"12px 28px",borderRadius:12,textDecoration:"none"}}>Go Home</Link>
      </div>
    </div>
  );
}
