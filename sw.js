/* حياة المنصورة — service worker: كاش مربوط برقم الـBUILD */
const CACHE='mansoura-20270101z55';
const ASSETS=[
"./",
"./index.html",
"./manifest.webmanifest",
"./fonts.css",
"./icons/icon-192.png",
"./icons/icon-512.png",
"./fonts/cairo-arabic.woff2",
"./fonts/cairo-latin.woff2",
"./vendor/three.module.js",
"./vendor/jsm/libs/meshopt_decoder.module.js",
"./vendor/jsm/loaders/GLTFLoader.js",
"./vendor/jsm/postprocessing/AfterimagePass.js",
"./vendor/jsm/postprocessing/EffectComposer.js",
"./vendor/jsm/postprocessing/MaskPass.js",
"./vendor/jsm/postprocessing/OutputPass.js",
"./vendor/jsm/postprocessing/Pass.js",
"./vendor/jsm/postprocessing/RenderPass.js",
"./vendor/jsm/postprocessing/ShaderPass.js",
"./vendor/jsm/postprocessing/UnrealBloomPass.js",
"./vendor/jsm/shaders/AfterimageShader.js",
"./vendor/jsm/shaders/CopyShader.js",
"./vendor/jsm/shaders/LuminosityHighPassShader.js",
"./vendor/jsm/shaders/OutputShader.js",
"./vendor/jsm/utils/BufferGeometryUtils.js",
"./vendor/jsm/utils/SkeletonUtils.js",
"./models/props/1361c268-20f7-4e73-a931-ce434c6b503e.glb",
"./models/props/14e6eba5-c5ad-4cc9-84fb-2c66bb80b5d7.glb",
"./models/props/1a94c508-7715-4b69-ba7e-c095f250b7d1.glb",
"./models/props/27b181b5-466e-4c4b-a374-b98a8713091e.glb",
"./models/props/2e578103-ce2b-4b31-af0b-af507a52ebc2.glb",
"./models/props/33f4df33-3385-452c-8f8a-d82cd8f02842.glb",
"./models/props/388d0e90-96b0-4de4-b8dc-5074b8019e93.glb",
"./models/props/4c17decd-3087-4afe-9611-cfd92cca47cd.glb",
"./models/props/5fe8ea70-56b7-4272-8440-ebf881840611.glb",
"./models/props/66ae3fa9-d6de-45dc-86c0-659786b865e1.glb",
"./models/props/815d44ae-7a75-4c23-9a7f-0d6c51cd54d5.glb",
"./models/props/9dbf2d34-a6cb-4ff3-90ee-2081c05df9e1.glb",
"./models/props/b946d1a0-babe-4249-9964-5c3368f706d5.glb",
"./models/props/e22ccf4f-e273-4ef8-9236-760829105617.glb",
"./models/props/f5ed50d1-1317-4c50-befc-cda0380a6c9c.glb",
"./models/cars/indian-auto-rickshaw.glb",
"./models/cars/white-crossover-suv.glb",
"./models/cars/compact-pickup-truck.glb",
"./models/cars/white-taxi-sedan.glb",
"./models/cars/realistic-modern-car.glb",
"./models/people/stage_carve.glb",
"./models/people/n01.glb",
"./models/people/shoe.glb",
"./models/club/clubhouse.glb",
"./models/club/gate.glb"
];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{ const cp=r.clone(); caches.open(CACHE).then(c=>c.put('./index.html',cp)); return r; })
      .catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{ const cp=r.clone(); caches.open(CACHE).then(c=>c.put(req,cp)); return r; }).catch(()=>hit)));
});
