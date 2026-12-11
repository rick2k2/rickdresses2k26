importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js");
const CACHE_NAME = "rick-dresses-shell-v2";
const APP_SHELL = ["./", "./manifest.webmanifest", "./icons/rd-icon.svg", "./icons/icon-192.png", "./icons/icon-512.png"];
const firebaseConfig = { apiKey:"AIzaSyDDDJ-rd-o9xmnPP0WNIcXG8KLuqp-bOWA", authDomain:"rickdresses-rd.firebaseapp.com", databaseURL:"https://rickdresses-rd-default-rtdb.firebaseio.com", projectId:"rickdresses-rd", storageBucket:"rickdresses-rd.firebasestorage.app", messagingSenderId:"34294739477", appId:"1:34294739477:web:94147e9871f7f6fa40541c" };
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const n = payload.notification || {};
  self.registration.showNotification(n.title || "Rick Dresses", { body:n.body || "A new store update is available.", icon:"./icons/icon-192.png", badge:"./icons/icon-192.png", data:payload.data || {}, tag:payload.data?.announcementId || "rick-dresses-update", renotify:false });
});
self.addEventListener("notificationclick", (event) => { event.notification.close(); const target = event.notification.data?.url || "./"; event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then((list)=>{ for(const c of list){ if("focus" in c){ c.navigate(target); return c.focus(); } } return clients.openWindow ? clients.openWindow(target) : undefined; })); });
self.addEventListener("install", (event) => { event.waitUntil(caches.open(CACHE_NAME).then((cache)=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener("activate", (event) => { event.waitUntil(caches.keys().then((keys)=>Promise.all(keys.filter((key)=>key!==CACHE_NAME).map((key)=>caches.delete(key)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", (event) => { const request=event.request; if(request.method!=="GET" || new URL(request.url).origin!==self.location.origin) return; if(request.mode==="navigate"){ event.respondWith(fetch(request).then((response)=>{const copy=response.clone(); caches.open(CACHE_NAME).then((cache)=>cache.put("./",copy)); return response;}).catch(()=>caches.match("./"))); return;} event.respondWith(caches.match(request).then((cached)=>cached||fetch(request))); });
