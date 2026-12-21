'use client'; import {useEffect,useState,useCallback} from 'react'; import {useRouter} from 'next/navigation';
const empty={title:'',description:'',priority:'medium',status:'todo',dueDate:''};
export default function Dashboard(){ const r=useRouter();
 const [user,setUser]=useState(null),[tasks,setTasks]=useState([]),[stats,setStats]=useState(null),[loading,setLoading]=useState(true),[err,setErr]=useState('');
 const [q,setQ]=useState({search:'',status:'',priority:'',sort:'new',page:1}),[pages,setPages]=useState(1);
 const [form,setForm]=useState(empty),[editing,setEditing]=useState(null);
 const load=useCallback(async()=>{ setLoading(true);
   const p=new URLSearchParams({...q,limit:10}); const res=await fetch('/api/tasks?'+p);
   if(res.status===401){r.push('/login');return;}
   const d=await res.json(); setTasks(d.tasks||[]); setStats(d.stats); setPages(d.pages||1); setLoading(false);
 },[q,r]);
 useEffect(()=>{fetch('/api/auth/me').then(async res=>{if(!res.ok){r.push('/login');return;} setUser((await res.json()).user);});},[r]);
 useEffect(()=>{load();},[load]);
 async function save(e){ e.preventDefault(); setErr('');
   if(!form.title.trim()) return setErr('Title required');
   const res=await fetch(editing?`/api/tasks/${editing}`:'/api/tasks',{method:editing?'PATCH':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,dueDate:form.dueDate||null})});
   const d=await res.json(); if(!res.ok) return setErr(d.details?.[0]?.message||d.error);
   setForm(empty); setEditing(null); load(); }
 async function del(id){ if(!confirm('Delete this task?'))return; await fetch(`/api/tasks/${id}`,{method:'DELETE'}); load(); }
 async function toggle(t){ await fetch(`/api/tasks/${t.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:t.status==='done'?'todo':'done'})}); load(); }
 async function logout(){ await fetch('/api/auth/logout',{method:'POST'}); r.push('/login'); }
 return <main className="wrap">
  <div className="row between"><div><h1>Task Dashboard</h1><p className="muted">{user?`Hi ${user.name} (${user.email})`:'Loading…'}</p></div>
  <div className="row"><button className="ghost" onClick={()=>document.body.classList.toggle('dark')}>🌙 Dark</button><button className="ghost" onClick={logout}>Logout</button></div></div>
  {stats&&<section className="grid">{[['Total',stats.total],['To do',stats.todo],['In progress',stats.in_progress],['Done',stats.done],['Overdue',stats.overdue]].map(([k,v])=><div className="card" key={k}><div className="muted">{k}</div><h2>{v}</h2></div>)}</section>}
  <section className="card" style={{marginTop:18}}><h2>{editing?'Edit task':'New task'}</h2>
   <form onSubmit={save}><input placeholder="Title *" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/>
   <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
   <div className="grid"><select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
   <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="todo">To do</option><option value="in_progress">In progress</option><option value="done">Done</option></select>
   <input type="date" value={form.dueDate||''} onChange={e=>setForm({...form,dueDate:e.target.value})}/></div>
   {err&&<p className="err">{err}</p>}<div className="row"><button>{editing?'Update':'Create'} task</button>
   {editing&&<button type="button" className="ghost" onClick={()=>{setEditing(null);setForm(empty);}}>Cancel</button>}</div></form></section>
  <section className="card" style={{marginTop:18}}><div className="grid">
   <input placeholder="Search tasks…" value={q.search} onChange={e=>setQ({...q,search:e.target.value,page:1})}/>
   <select value={q.status} onChange={e=>setQ({...q,status:e.target.value,page:1})}><option value="">All status</option><option value="todo">To do</option><option value="in_progress">In progress</option><option value="done">Done</option></select>
   <select value={q.priority} onChange={e=>setQ({...q,priority:e.target.value,page:1})}><option value="">All priority</option><option>low</option><option>medium</option><option>high</option></select>
   <select value={q.sort} onChange={e=>setQ({...q,sort:e.target.value})}><option value="new">Newest first</option><option value="due">Due date</option></select></div>
   {loading?<p>Loading tasks…</p>:tasks.length===0?<p className="muted">No tasks found. Create your first task above.</p>:
   tasks.map(t=><article className="card task" key={t.id}><div className="row between"><h3 style={{textDecoration:t.status==='done'?'line-through':'none'}}>{t.title}</h3>
    <div className="row"><span className={`badge ${t.priority}`}>{t.priority}</span><span className={`badge ${t.status}`}>{t.status.replace('_',' ')}</span></div></div>
    {t.description&&<p>{t.description}</p>}<p className="muted">{t.due_date?`Due ${String(t.due_date).slice(0,10)}`:'No due date'}</p>
    <div className="row"><button className="ghost" onClick={()=>toggle(t)}>{t.status==='done'?'Reopen':'Mark done'}</button>
    <button className="ghost" onClick={()=>{setEditing(t.id);setForm({title:t.title,description:t.description||'',priority:t.priority,status:t.status,dueDate:t.due_date?String(t.due_date).slice(0,10):''});window.scrollTo(0,0);}}>Edit</button>
    <button className="danger" onClick={()=>del(t.id)}>Delete</button></div></article>)}
   <div className="row between"><button className="ghost" disabled={q.page<=1} onClick={()=>setQ({...q,page:q.page-1})}>← Prev</button>
   <span>Page {q.page} / {pages}</span><button className="ghost" disabled={q.page>=pages} onClick={()=>setQ({...q,page:q.page+1})}>Next →</button></div>
  </section></main>; }
