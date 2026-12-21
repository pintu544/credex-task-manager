import { neon } from '@neondatabase/serverless';
let sql, ready;
export function db(){ if(!sql) sql=neon(process.env.DATABASE_URL); return sql; }
export async function ensureSchema(){
  if(!ready) ready=(async()=>{ const s=db();
    await s`CREATE TABLE IF NOT EXISTS credex_users(id SERIAL PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT now())`;
    await s`CREATE TABLE IF NOT EXISTS credex_tasks(id SERIAL PRIMARY KEY,user_id INT NOT NULL REFERENCES credex_users(id) ON DELETE CASCADE,title TEXT NOT NULL,description TEXT DEFAULT '',priority TEXT NOT NULL DEFAULT 'medium',status TEXT NOT NULL DEFAULT 'todo',due_date DATE,created_at TIMESTAMPTZ DEFAULT now(),updated_at TIMESTAMPTZ DEFAULT now())`;
  })();
  return ready;
}
