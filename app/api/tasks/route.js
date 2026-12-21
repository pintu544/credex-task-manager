import {db,ensureSchema} from '@/lib/db'; import {currentUser} from '@/lib/auth'; import {taskSchema,err,zodErr} from '@/lib/validate';
export async function GET(req){ const u=await currentUser(); if(!u) return err(401,'Not signed in');
  await ensureSchema(); const q=new URL(req.url).searchParams;
  const search=(q.get('search')||'').toLowerCase(), status=q.get('status')||'', priority=q.get('priority')||'';
  const sort=q.get('sort')==='due'?'due':'new', page=Math.max(1,+q.get('page')||1), limit=Math.min(50,Math.max(1,+q.get('limit')||10));
  let rows=await db()`SELECT * FROM credex_tasks WHERE user_id=${u.sub} ORDER BY created_at DESC`;
  const stats={total:rows.length,todo:rows.filter(t=>t.status==='todo').length,in_progress:rows.filter(t=>t.status==='in_progress').length,done:rows.filter(t=>t.status==='done').length,overdue:rows.filter(t=>t.due_date&&new Date(t.due_date)<new Date(new Date().toDateString())&&t.status!=='done').length};
  if(search) rows=rows.filter(t=>(t.title+' '+t.description).toLowerCase().includes(search));
  if(status) rows=rows.filter(t=>t.status===status);
  if(priority) rows=rows.filter(t=>t.priority===priority);
  if(sort==='due') rows.sort((a,b)=>(a.due_date||'9999')<(b.due_date||'9999')?-1:1);
  const total=rows.length;
  return Response.json({tasks:rows.slice((page-1)*limit,page*limit),total,page,pages:Math.max(1,Math.ceil(total/limit)),stats});
}
export async function POST(req){ const u=await currentUser(); if(!u) return err(401,'Not signed in');
  await ensureSchema(); const p=taskSchema.safeParse(await req.json()); if(!p.success) return zodErr(p.error);
  const {title,description,priority,status,dueDate}=p.data;
  const [task]=await db()`INSERT INTO credex_tasks(user_id,title,description,priority,status,due_date) VALUES(${u.sub},${title},${description},${priority},${status},${dueDate||null}) RETURNING *`;
  return Response.json({task},{status:201});
}
