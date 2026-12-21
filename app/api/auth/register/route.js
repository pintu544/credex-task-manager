import bcrypt from 'bcryptjs'; import {db,ensureSchema} from '@/lib/db'; import {registerSchema,err,zodErr} from '@/lib/validate'; import {setSession} from '@/lib/auth';
export async function POST(req){ try{ await ensureSchema();
  const p=registerSchema.safeParse(await req.json()); if(!p.success) return zodErr(p.error);
  const {name,email,password}=p.data, s=db();
  const exists=await s`SELECT id FROM credex_users WHERE email=${email.toLowerCase()}`;
  if(exists.length) return err(409,'Email already registered');
  const hash=await bcrypt.hash(password,10);
  const [user]=await s`INSERT INTO credex_users(name,email,password_hash) VALUES(${name},${email.toLowerCase()},${hash}) RETURNING id,name,email`;
  await setSession(user); return Response.json({user},{status:201});
}catch(e){ console.error(e); return err(500,'Registration failed'); } }
