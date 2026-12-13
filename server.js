// Express backend: team login (JWT), Connect Circle applications, and serves the Vite build from /dist.
import express from 'express';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url)),app=express(),SECRET=process.env.JWT_SECRET;
if(!SECRET){console.error('Set JWT_SECRET');process.exit(1)}
// TEAM_USERS = [{"email","name","role","password"}] (ya "hash" agar pehle se bcrypt hash hai). Password server start par hash ho jata hai.
const USERS=JSON.parse(process.env.TEAM_USERS||'[]').map(u=>({...u,hash:u.hash||bcrypt.hashSync(String(u.password||''),10)}));
const FILE=path.join(process.env.DATA_DIR||D,'applications.json');
const read=()=>{try{return JSON.parse(fs.readFileSync(FILE,'utf8'))}catch{return []}};
app.set('trust proxy',1);app.use(express.json({limit:'20kb'}));
const hits=new Map(),limit=(max,ms)=>(q,r,n)=>{const k=q.ip+q.path,now=Date.now(),a=(hits.get(k)||[]).filter(t=>now-t<ms);if(a.length>=max)return r.status(429).json({error:'Too many attempts. Try again later.'});a.push(now);hits.set(k,a);n()};
app.post('/api/login',limit(8,600000),(q,r)=>{const{email='',password=''}=q.body||{},u=USERS.find(x=>x.email.toLowerCase()===String(email).toLowerCase());
 if(!u||!bcrypt.compareSync(String(password),u.hash))return r.status(401).json({error:'Wrong email or password'});
 r.json({token:jwt.sign({email:u.email,name:u.name,role:u.role},SECRET,{expiresIn:'8h'})})});
const auth=(q,r,n)=>{try{q.user=jwt.verify((q.headers.authorization||'').slice(7),SECRET);n()}catch{r.status(401).json({error:'Login required'})}};
app.post('/api/apply',limit(5,600000),(q,r)=>{const b=q.body||{};if(!b.name||!b.phone)return r.status(400).json({error:'Name and phone are required'});
 const row={id:Date.now(),at:new Date().toISOString(),...Object.fromEntries(Object.entries(b).slice(0,20).map(([k,v])=>[k.slice(0,30),String(v).slice(0,500)]))};
 fs.writeFileSync(FILE,JSON.stringify([row,...read()].slice(0,2000)));r.json({ok:true})});
app.get('/api/me',auth,(q,r)=>r.json(q.user));
app.get('/api/applications',auth,(q,r)=>r.json(read()));
app.use(express.static(path.join(D,'dist')));
app.get('*',(q,r)=>r.sendFile(path.join(D,'dist','index.html')));
app.listen(process.env.PORT||3000,()=>console.log('up'));
