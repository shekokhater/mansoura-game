/* حياة المنصورة — service worker: كاش مربوط برقم الـBUILD */
const CACHE='mansoura-20270101z56';
const ASSETS=[
"./",
"./index.html",
"./gate.glb",
"./club_wall.glb",
"./club_rail.glb",
"./clubhouse.glb",
"./lamp_post.glb",
"./guard_cos.glb",
"./security_guard_rigged_light.glb",
"./shoe.glb",
"./stage_carve.glb",
"./n01.glb",
"./player_body.glb",
"./player_body_tee.glb",
"./npc_1.glb",
"./cos_walk.json",
"./manifest.webmanifest",
"./fonts.css",
"./icon-192.png",
"./icon-512.png",
"./cairo-arabic.woff2",
"./cairo-latin.woff2",
"./1361c268-20f7-4e73-a931-ce434c6b503e.glb",
"./14e6eba5-c5ad-4cc9-84fb-2c66bb80b5d7.glb",
"./1a94c508-7715-4b69-ba7e-c095f250b7d1.glb",
"./27b181b5-466e-4c4b-a374-b98a8713091e.glb",
"./2e578103-ce2b-4b31-af0b-af507a52ebc2.glb",
"./33f4df33-3385-452c-8f8a-d82cd8f02842.glb",
"./388d0e90-96b0-4de4-b8dc-5074b8019e93.glb",
"./4c17decd-3087-4afe-9611-cfd92cca47cd.glb",
"./5fe8ea70-56b7-4272-8440-ebf881840611.glb",
"./66ae3fa9-d6de-45dc-86c0-659786b865e1.glb",
"./815d44ae-7a75-4c23-9a7f-0d6c51cd54d5.glb",
"./9dbf2d34-a6cb-4ff3-90ee-2081c05df9e1.glb",
"./AfterimagePass.js",
"./AfterimageShader.js",
"./BufferGeometryUtils.js",
"./CopyShader.js",
"./EffectComposer.js",
"./GLTFLoader.js",
"./LuminosityHighPassShader.js",
"./MaskPass.js",
"./OutputPass.js",
"./OutputShader.js",
"./Pass.js",
"./RenderPass.js",
"./ShaderPass.js",
"./SkeletonUtils.js",
"./UnrealBloomPass.js",
"./b946d1a0-babe-4249-9964-5c3368f706d5.glb",
"./black-sedan-car.glb",
"./cargo-lorry.glb",
"./colormap.png",
"./compact-cargo-van.glb",
"./compact-pickup-truck.glb",
"./e22ccf4f-e273-4ef8-9236-760829105617.glb",
"./egyptian-microbus.glb",
"./f5ed50d1-1317-4c50-befc-cda0380a6c9c.glb",
"./icon-192.png",
"./icon-512.png",
"./indian-auto-rickshaw.glb",
"./meshopt_decoder.module.js",
"./realistic-modern-car.glb",
"./three.module.js",
"./white-crossover-suv.glb",
"./white-taxi-sedan.glb"
];
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.all(ASSETS.map(u=>c.add(u).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{ const cp=r.clone(); caches.open(CACHE).then(c=>c.put('./index.html',cp)).catch(()=>{}); return r; })
      .catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{ const cp=r.clone(); caches.open(CACHE).then(c=>c.put(req,cp)).catch(()=>{}); return r; }).catch(()=>hit)));
});
