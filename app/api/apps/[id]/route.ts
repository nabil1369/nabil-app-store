import {NextResponse} from "next/server";
import {del} from "@vercel/blob";
import {adminGuard} from "@/lib/guards";
import {ensureSchema,getSql} from "@/lib/db";
export async function DELETE(_req:Request,{params}:{params:Promise<{id:string}>}){const guard=await adminGuard();if(guard.response)return guard.response;try{const {id}=await params;const appId=Number(id);if(!Number.isInteger(appId)||appId<1)return NextResponse.json({error:"Invalid app id"},{status:400});await ensureSchema();const sql=getSql();const rows=await sql`SELECT blob_url FROM apps WHERE id=${appId} LIMIT 1`;if(!rows.length)return NextResponse.json({error:"App not found"},{status:404});await del(rows[0].blob_url);await sql`DELETE FROM apps WHERE id=${appId}`;return NextResponse.json({ok:true});}catch(e){console.error(e);return NextResponse.json({error:"Could not delete app."},{status:500});}}
