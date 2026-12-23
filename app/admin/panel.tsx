"use client";
import {useState} from "react";
import {upload} from "@vercel/blob/client";
type AppItem={id:number;name:string;version:string;category:string;downloads:number};
export default function AdminPanel({initialApps}:{initialApps:AppItem[]}){const [apps,setApps]=useState(initialApps);const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [error,setError]=useState("");
async function publish(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMessage("");setError("");const form=e.currentTarget;const fd=new FormData(form);const file=fd.get("apk") as File;
try{
 if(!file||!file.name.toLowerCase().endsWith(".apk"))throw new Error("Please choose an .apk file.");
 if(file.size===0)throw new Error("Selected file is empty.");
 const blob=await upload(`apk/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,"_")}`,file,{access:"public",handleUploadUrl:"/api/blob/upload",multipart:true});
 const response=await fetch("/api/apps",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:fd.get("name"),version:fd.get("version"),category:fd.get("category"),description:fd.get("description"),url:blob.url,pathname:blob.pathname,size:file.size})});
 const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not save app details.");
 setApps([data.app,...apps]);setMessage("App published successfully.");form.reset();
}catch(err){setError(err instanceof Error?err.message:"Upload failed");}finally{setBusy(false);}
}
async function remove(id:number){if(!confirm("Delete this app and its APK?"))return;const r=await fetch(`/api/apps/${id}`,{method:"DELETE"});const d=await r.json();if(!r.ok){setError(d.error||"Delete failed");return;}setApps(apps.filter(a=>a.id!==id));setMessage("App deleted.");}
return <><section className="panel"><h2>Publish a new app</h2><form className="form" onSubmit={publish}><div className="two"><div><label>App name</label><input name="name" required maxLength={100} placeholder="My Awesome App"/></div><div><label>Version</label><input name="version" required maxLength={30} placeholder="1.0.0"/></div></div><label>Category</label><input name="category" maxLength={50} placeholder="Tools, Education, Games..."/><label>Description</label><textarea name="description" rows={4} required maxLength={5000} placeholder="What does your app do?"/><label>APK file (up to 500 MB)</label><input type="file" name="apk" accept=".apk,application/vnd.android.package-archive" required/><button className="button" disabled={busy}>{busy?"Uploading and publishing...":"↑ Publish app"}</button>{busy&&<p className="progress">Uploading directly to Vercel Blob. Keep this page open.</p>}{message&&<p className="alert">{message}</p>}{error&&<p className="alert error">{error}</p>}</form></section><section className="panel"><h2>Your published apps</h2>{apps.length?<div>{apps.map(a=><div className="manageitem" key={a.id}><div className="appicon">{a.name.slice(0,1).toUpperCase()}</div><div className="manageinfo"><b>{a.name}</b><small>v{a.version} · {a.downloads} downloads</small></div><a href={`/app/${a.id}`}>View</a><button className="delete" onClick={()=>remove(a.id)}>Delete</button></div>)}</div>:<p className="muted">No apps published yet.</p>}</section></>}
