import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ensureSchema,getSql } from "@/lib/db";
import AdminPanel from "./panel";
export const dynamic="force-dynamic";
export default async function AdminPage(){const session=await getSession();if(!session)redirect("/login");await ensureSchema();const sql=getSql();const apps=await sql`SELECT * FROM apps ORDER BY id DESC`;const totals=await sql`SELECT COALESCE(SUM(downloads),0)::int AS total FROM apps`;return <><div className="adminhead"><div><div className="eyebrow">CONTROL CENTER</div><h1>App dashboard</h1><p className="muted">Publish and manage your Android apps.</p></div><div style={{display:"flex",gap:10}}><Link className="button secondary" href="/">View store ↗</Link><form action="/api/logout" method="post"><button className="button secondary">Logout</button></form></div></div><div className="metrics"><div className="metric"><small>Published apps</small><b>{apps.length}</b></div><div className="metric"><small>Total downloads</small><b>{totals[0]?.total||0}</b></div></div><AdminPanel initialApps={apps as any[]}/></>}
