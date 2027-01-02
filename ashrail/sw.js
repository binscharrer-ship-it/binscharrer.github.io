const nameOfCache="ashrail-abda4ced1b61", entries=["heavy.woff2","numeral.woff2","train.mp3","battle.mp3","icon-192.png","icon-512.png","manifest.webmanifest","index.html","art/b0.webp","art/b1.webp","art/b2.webp","art/c0.webp","art/c1.webp","art/c2.webp","art/c3.webp","art/c4.webp","art/c5.webp","art/c6.webp","art/c7.webp","art/cover.webp","art/i0.webp","art/i1.webp","art/i10.webp","art/i11.webp","art/i12.webp","art/i13.webp","art/i14.webp","art/i15.webp","art/i2.webp","art/i3.webp","art/i4.webp","art/i5.webp","art/i6.webp","art/i7.webp","art/i8.webp","art/i9.webp","art/m0.webp","art/m1.webp","art/m2.webp","art/m3.webp","art/m4.webp","art/m5.webp","art/m6.webp","art/m7.webp","art/m8.webp","art/m9.webp","art/q0.webp","art/q1.webp","art/q2.webp","art/q3.webp","art/q4.webp","art/q5.webp","art/q6.webp","art/q7.webp","art/s0.webp","art/s1.webp","art/s2.webp","art/s3.webp","art/s4.webp","art/s5.webp","art/u0.webp","art/u1.webp","art/u10.webp","art/u11.webp","art/u12.webp","art/u13.webp","art/u14.webp","art/u15.webp","art/u16.webp","art/u17.webp","art/u18.webp","art/u19.webp","art/u2.webp","art/u20.webp","art/u21.webp","art/u22.webp","art/u23.webp","art/u24.webp","art/u25.webp","art/u26.webp","art/u27.webp","art/u28.webp","art/u29.webp","art/u3.webp","art/u30.webp","art/u31.webp","art/u4.webp","art/u5.webp","art/u6.webp","art/u7.webp","art/u8.webp","art/u9.webp"];
const scope=self.registration.scope
const paths=new Set(entries.map(x=>new URL(x,scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(nameOfCache)
 await cache.addAll(['./index.html','./art/cover.webp','./heavy.woff2','./numeral.woff2'].map(f=>new Request(f,{cache:'reload'})))
 const rest=entries.filter(f=>!['index.html','art/cover.webp','heavy.woff2','numeral.woff2'].includes(f))
 for(let i=0;i<rest.length;i+=5){
   await Promise.all(rest.slice(i,i+5).map(async f=>{try{let response=await fetch(f,{cache:'default',priority:'low'});if(response.ok)await cache.put(f,response)}catch{}}))
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('ashrail-')&&name!==nameOfCache)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const page=req.mode==='navigate'
 const dest=new URL(req.url)
 dest.search=''
 let url=dest.href===scope?scope+'index.html':dest.href
 if(!paths.has(url))return
 event.respondWith((async()=>{
  const c=await caches.open(nameOfCache)
  let cached=await c.match(url)
  if(page){
   try{let online=await fetch(req,{cache:'no-cache'});if(online.ok)return online;if(!cached)return online}catch{}
  }
  if(cached){
   const range=req.headers.get('Range')
   if(range&&url.endsWith('.mp3')){
    const pair=/^bytes=(\d+)-(\d*)$/.exec(range)
    if(pair){
     const buf=await cached.arrayBuffer(),start=Number(pair[1]),end=Math.min(buf.byteLength-1,pair[2]?Number(pair[2]):buf.byteLength-1)
     if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+buf.byteLength}})
     return new Response(buf.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+buf.byteLength,'Accept-Ranges':'bytes','Content-Length':String(end-start+1)}})
    }
   }
   return cached
  }
  const resp=await fetch(req)
  if(resp.status===200)await c.put(url,resp.clone()).catch(()=>{})
  return resp
 })())
})
