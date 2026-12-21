import bcrypt from 'bcryptjs'; import {db,ensureSchema} from '@/lib/db'; import {loginSchema,err,zodErr} from '@/lib/validate'; import {setSession} from '@/lib/auth';
export async function POST(req){ try{ await ensureSchema();
  const p=loginSchema.safeParse(await req.json()); if(!p.success) return zodErr(p.error);
  const [user]=await db()`SELECT * FROM credex_users WHERE email=${p.data.email.toLowerCase()}`;
  if(!user||!(await bcrypt.compare(p.data.password,user.password_hash))) return err(401,'Invalid email or password');
  await setSession(user); return Response.json({user:{id:user.id,name:user.name,email:user.email}});
}catch(e){ console.error(e); return err(500,'Login failed'); } }
