import {NextResponse} from "next/server";
import {head} from "@vercel/blob";
import {adminGuard} from "@/lib/guards";
import {ensureSchema,getSql} from "@/lib/db";
export async function POST(req:Request){const guard=await adminGuard();if(guard.response)return guard.response;
try{const body=await req.json();const name=String(body.name||"").trim(),version=String(body.version||"").trim(),category=String(body.category||"Other").trim()||"Other",description=String(body.description||"").trim(),url=String(body.url||""),pathname=String(body.pathname||""),size=Number(body.size);
if(!name||!version||!description||name.length>100||description.length>5000||!url||!pathname.startsWith("apk/")||!pathname.endsWith(".apk")||!Number.isFinite(size)||size<=0||size>500*1024*1024)return NextResponse.json({error:"Invalid app details or APK file."},{status:400});
const blob=await head(url);if(blob.pathname!==pathname||blob.size!==size||!blob.pathname.startsWith("apk/"))return NextResponse.json({error:"Uploaded APK verification failed."},{status:400});
await ensureSchema();const sql=getSql();const rows=await sql`INSERT INTO apps(name,version,category,description,blob_url,blob_pathname,file_size) VALUES(${name},${version},${category},${description},${url},${pathname},${size}) RETURNING id,name,version,category,downloads`;
return NextResponse.json({app:rows[0]});}catch(e){console.error(e);return NextResponse.json({error:"Could not publish app. Verify Blob and database setup."},{status:500});}}
