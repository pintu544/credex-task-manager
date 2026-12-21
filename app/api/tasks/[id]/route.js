import {db,ensureSchema} from '@/lib/db'; import {currentUser} from '@/lib/auth'; import {taskSchema,err,zodErr} from '@/lib/validate';
export async function PATCH(req,{params}){ const u=await currentUser(); if(!u) return err(401,'Not signed in');
  await ensureSchema(); const p=taskSchema.partial().safeParse(await req.json()); if(!p.success) return zodErr(p.error);
  const {id}=await params; const [cur]=await db()`SELECT * FROM credex_tasks WHERE id=${id} AND user_id=${u.sub}`;
  if(!cur) return err(404,'Task not found');
  const t={title:p.data.title??cur.title,description:p.data.description??cur.description,priority:p.data.priority??cur.priority,status:p.data.status??cur.status,dueDate:p.data.dueDate!==undefined?p.data.dueDate:cur.due_date};
  const [task]=await db()`UPDATE credex_tasks SET title=${t.title},description=${t.description},priority=${t.priority},status=${t.status},due_date=${t.dueDate||null},updated_at=now() WHERE id=${id} AND user_id=${u.sub} RETURNING *`;
  return Response.json({task});
}
export async function DELETE(req,{params}){ const u=await currentUser(); if(!u) return err(401,'Not signed in');
  await ensureSchema(); const {id}=await params;
  const rows=await db()`DELETE FROM credex_tasks WHERE id=${id} AND user_id=${u.sub} RETURNING id`;
  if(!rows.length) return err(404,'Task not found');
  return Response.json({ok:true});
}
