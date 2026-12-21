import crypto from 'crypto'; import { cookies } from 'next/headers';
const secret=()=>process.env.JWT_SECRET||'dev-secret-change-me';
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
export function signToken(user){
  const head=b64({alg:'HS256',typ:'JWT'}), body=b64({sub:user.id,name:user.name,email:user.email,exp:Math.floor(Date.now()/1000)+7*86400});
  const sig=crypto.createHmac('sha256',secret()).update(`${head}.${body}`).digest('base64url');
  return `${head}.${body}.${sig}`;
}
export function verifyToken(token){
  try{ const [h,b,s]=token.split('.');
    const exp=crypto.createHmac('sha256',secret()).update(`${h}.${b}`).digest('base64url');
    if(!crypto.timingSafeEqual(Buffer.from(s),Buffer.from(exp))) return null;
    const p=JSON.parse(Buffer.from(b,'base64url').toString());
    return p.exp>Math.floor(Date.now()/1000)?p:null;
  }catch{return null;}
}
export async function currentUser(){ const c=await cookies(); return verifyToken(c.get('credex_token')?.value||''); }
export async function setSession(user){ const c=await cookies(); c.set('credex_token',signToken(user),{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:7*86400}); }
export async function clearSession(){ const c=await cookies(); c.delete('credex_token'); }
