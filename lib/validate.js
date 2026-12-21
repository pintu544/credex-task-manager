import { z } from 'zod';
export const registerSchema=z.object({name:z.string().trim().min(2,'Name needs 2+ characters'),email:z.string().trim().email('Valid email required'),password:z.string().min(6,'Password needs 6+ characters')});
export const loginSchema=z.object({email:z.string().trim().email(),password:z.string().min(1)});
export const taskSchema=z.object({title:z.string().trim().min(1,'Title required').max(200),description:z.string().trim().max(2000).optional().default(''),priority:z.enum(['low','medium','high']).default('medium'),status:z.enum(['todo','in_progress','done']).default('todo'),dueDate:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional()});
export function err(status,message,details){ return Response.json({error:message,...(details?{details}:{})},{status}); }
export function zodErr(e){ return err(400,'Validation failed',e.errors.map(x=>({field:x.path.join('.'),message:x.message}))); }
