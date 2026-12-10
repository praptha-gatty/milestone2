import sqlite3 from 'sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const dataDir=path.join(here,'..','data'); fs.mkdirSync(dataDir,{recursive:true});
export const db=new sqlite3.Database(path.join(dataDir,'medivault.db'));
export const run=(sql,params=[])=>new Promise((resolve,reject)=>db.run(sql,params,function(err){if(err)reject(err);else resolve({id:this.lastID,changes:this.changes});}));
export const get=(sql,params=[])=>new Promise((resolve,reject)=>db.get(sql,params,(e,row)=>e?reject(e):resolve(row)));
export const all=(sql,params=[])=>new Promise((resolve,reject)=>db.all(sql,params,(e,rows)=>e?reject(e):resolve(rows)));
export async function initDb(){
 const statements=[
 `PRAGMA foreign_keys=ON`,
 `CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT,role TEXT NOT NULL,full_name TEXT NOT NULL,mobile TEXT,email TEXT UNIQUE,medical_id TEXT UNIQUE,password_hash TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP)`,
 `CREATE TABLE IF NOT EXISTS profiles(user_id INTEGER PRIMARY KEY REFERENCES users(id),dob TEXT,gender TEXT,blood_group TEXT,address TEXT,emergency_contact TEXT,allergies TEXT,conditions TEXT)`,
 `CREATE TABLE IF NOT EXISTS records(id INTEGER PRIMARY KEY AUTOINCREMENT,patient_id INTEGER NOT NULL REFERENCES users(id),record_type TEXT NOT NULL,title TEXT NOT NULL,description TEXT,record_date TEXT,hospital TEXT,department TEXT,file_name TEXT,file_path TEXT,mime_type TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP)`,
 `CREATE TABLE IF NOT EXISTS qr_tokens(id INTEGER PRIMARY KEY AUTOINCREMENT,patient_id INTEGER NOT NULL REFERENCES users(id),token TEXT UNIQUE NOT NULL,active INTEGER DEFAULT 1,created_at TEXT DEFAULT CURRENT_TIMESTAMP)`,
 `CREATE TABLE IF NOT EXISTS access_requests(id INTEGER PRIMARY KEY AUTOINCREMENT,patient_id INTEGER NOT NULL REFERENCES users(id),doctor_id INTEGER NOT NULL REFERENCES users(id),categories TEXT NOT NULL,status TEXT DEFAULT 'pending',duration_minutes INTEGER,expires_at TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP,responded_at TEXT)`,
 `CREATE TABLE IF NOT EXISTS consultations(id INTEGER PRIMARY KEY AUTOINCREMENT,patient_id INTEGER NOT NULL REFERENCES users(id),doctor_id INTEGER NOT NULL REFERENCES users(id),request_id INTEGER NOT NULL REFERENCES access_requests(id),diagnosis TEXT NOT NULL,notes TEXT,prescription TEXT,visit_date TEXT DEFAULT CURRENT_TIMESTAMP,created_at TEXT DEFAULT CURRENT_TIMESTAMP)`
 ];
 for(const s of statements) await run(s);
}
