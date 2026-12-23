"use client";
import {useState} from "react";
export default function LoginForm(){const [error,setError]=useState("");const [busy,setBusy]=useState(false);
async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");const fd=new FormData(e.currentTarget);const r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:fd.get("username"),password:fd.get("password")})});const d=await r.json();setBusy(false);if(r.ok)location.href="/admin";else setError(d.error||"Login failed");}
return <form className="form" onSubmit={submit}><label>Username</label><input name="username" required autoComplete="username"/><label>Password</label><input name="password" type="password" required autoComplete="current-password"/><button className="button" disabled={busy}>{busy?"Signing in...":"Sign in"}</button>{error&&<p className="alert error">{error}</p>}</form>}
