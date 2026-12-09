// يجعل النظام قابلًا للتثبيت على الهاتف. لا يخزّن أي بيانات حتى لا تظهر نسخ قديمة.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
