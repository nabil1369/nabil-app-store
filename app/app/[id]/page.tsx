import Link from "next/link";
import { notFound } from "next/navigation";
import { ensureSchema,getSql } from "@/lib/db";
export const dynamic="force-dynamic";
export default async function AppDetail({params}:{params:Promise<{id:string}>}) {
  const {id}=await params; const appId=Number(id); if(!Number.isInteger(appId)||appId<1) notFound();
  await ensureSchema(); const sql=getSql(); const rows=await sql`SELECT * FROM apps WHERE id=${appId} LIMIT 1`;
  const item=rows[0] as any; if(!item) notFound();
  return <><Link className="back" href="/">← Back to apps</Link><section className="detail"><div className="bigicon">{item.name.slice(0,1).toUpperCase()}</div><span className="tag">{item.category}</span><h1>{item.name}</h1><p className="muted">Version {item.version} · {new Date(item.created_at).toLocaleDateString()}</p><p className="description">{item.description}</p><div className="stats"><div><b>{item.downloads}</b><small>Downloads</small></div><div><b>{item.version}</b><small>Version</small></div><div><b>Android</b><small>Platform</small></div></div><a className="button download" href={`/api/download/${item.id}`}>↓ Download APK</a><p className="tiny">Install apps only from developers you trust. Android may ask permission to install unknown apps.</p></section></>;
}
