'use client'; import {useState} from 'react'; import {useRouter} from 'next/navigation'; import Link from 'next/link';
export default function AuthForm({mode}){ const r=useRouter(); const [f,setF]=useState({name:'',email:'',password:''}); const [e,setE]=useState(''); const [busy,setBusy]=useState(false);
 async function submit(ev){ ev.preventDefault(); setE('');
  if(mode==='register'&&f.name.trim().length<2) return setE('Name needs 2+ characters');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) return setE('Valid email required');
  if(f.password.length<6) return setE('Password needs 6+ characters');
  setBusy(true); const res=await fetch(`/api/auth/${mode}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});
  const d=await res.json(); setBusy(false);
  if(!res.ok) return setE(d.details?.[0]?.message||d.error||'Failed');
  r.push('/dashboard'); }
 return <main className="auth"><div className="card"><h1>{mode==='register'?'Create account':'Welcome back'}</h1>
 <p className="muted">Credex Task Manager</p><form onSubmit={submit}>
 {mode==='register'&&<><label>Name</label><input value={f.name} onChange={e=>setF({...f,name:e.target.value})} required/></>}
 <label>Email</label><input type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} required/>
 <label>Password</label><input type="password" value={f.password} onChange={e=>setF({...f,password:e.target.value})} required/>
 {e&&<p className="err">{e}</p>}<button disabled={busy} style={{width:'100%'}}>{busy?'Please wait…':mode==='register'?'Register':'Login'}</button></form>
 <p>{mode==='register'?<>Already registered? <Link href="/login">Login</Link></>:<>New here? <Link href="/register">Register</Link></>}</p></div></main>; }
