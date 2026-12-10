export const API=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
export function token(){return localStorage.getItem('mv_token')||''}
export async function api(path,options={}){const headers={...(options.body instanceof FormData?{}:{'Content-Type':'application/json'}),...(options.auth?{Authorization:`Bearer ${token()}`} :{}),...options.headers};const res=await fetch(`${API}${path}`,{...options,headers});const type=res.headers.get('content-type')||'';const data=type.includes('application/json')?await res.json():await res.blob();if(!res.ok)throw new Error(data?.message||'Something went wrong');return data;}
export function saveSession(data){localStorage.setItem('mv_token',data.token);localStorage.setItem('mv_user',JSON.stringify(data.user));}
export function currentUser(){try{return JSON.parse(localStorage.getItem('mv_user')||'null')}catch{return null}}
