import {currentUser} from '@/lib/auth'; import {err} from '@/lib/validate';
export async function GET(){ const u=await currentUser(); if(!u) return err(401,'Not signed in'); return Response.json({user:{id:u.sub,name:u.name,email:u.email}}); }
