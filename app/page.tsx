import Link from "next/link";
import { getSql, ensureSchema } from "@/lib/db";

export const dynamic = "force-dynamic";
export default async function Home({searchParams}:{searchParams:Promise<{q?:string}>}) {
  const {q=""}=await searchParams;
  let apps:any[]=[];
  try {
    await ensureSchema();
    const sql=getSql();
    if(q.trim()) { const term=`%${q.trim()}%`; apps=await sql`SELECT * FROM apps WHERE name ILIKE ${term} OR category ILIKE ${term} ORDER BY id DESC`; }
    else apps=await sql`SELECT * FROM apps ORDER BY id DESC`;
  } catch(e) { console.error(e); }
  return <>
    <section className="hero"><div className="eyebrow">YOUR APPS. ONE PLACE.</div><h1>Discover apps<br/><span>made to move you.</span></h1><p>Explore useful Android apps, read their details and download directly.</p>
      <form className="search" action="/"><input name="q" defaultValue={q} placeholder="Search apps or categories..."/><button>Search</button></form>
    </section>
    <div className="sectionhead"><div><div className="eyebrow">THE COLLECTION</div><h2>Latest apps</h2></div><span className="muted">{apps.length} apps</span></div>
    {apps.length ? <div className="cards">{apps.map(a=><Link className="appcard" href={`/app/${a.id}`} key={a.id}><div className="appicon">{a.name.slice(0,1).toUpperCase()}</div><div className="cardmain"><span className="tag">{a.category}</span><h3>{a.name}</h3><p>Version {a.version}</p><div className="cardfoot"><span>↓ {a.downloads} downloads</span><b>View app →</b></div></div></Link>)}</div>
    : <div className="empty"><div className="eyebrow">COMING SOON</div><h3>{q ? "No matching apps" : "No apps published yet"}</h3><p className="muted">New apps will appear here after the admin publishes them.</p></div>}
  </>;
}
