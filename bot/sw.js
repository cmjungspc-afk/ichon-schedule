// 이촌봇은 새 주소로 옮겼어요. 예전 저장분을 지우고 스스로 해제해요.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ichonbot')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister()))});
