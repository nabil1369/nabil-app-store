import {NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {ensureSchema,getSql} from "@/lib/db";
import {createSession} from "@/lib/auth";
export async function POST(req:Request){try{await ensureSchema();const {username,password}=await req.json();const sql=getSql();const rows=await sql`SELECT id,password_hash FROM admins WHERE username=${String(username||"").trim()} LIMIT 1`;if(!rows.length||!await bcrypt.compare(String(password||""),rows[0].password_hash))return NextResponse.json({error:"Username or password is incorrect."},{status:401});await createSession(Number(rows[0].id));return NextResponse.json({ok:true});}catch(e){console.error(e);return NextResponse.json({error:"Login failed."},{status:500});}}
