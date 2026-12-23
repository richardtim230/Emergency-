/* SafeLife shared application layer: cross-page routes, profile, contacts and local activity. */
(() => {
  const routes = {home:'index.html',map:'journey.html',journey:'journey.html',alerts:'alert.html',alert:'alert.html',contacts:'contacts.html',history:'history.html',offline:'offline.html',profile:'emergency-profile.html',settings:'settings.html',sos:'sos.html',help:'help.html',notifications:'notifications.html',privacy:'privacy.html',policy:'privacy.html',terms:'terms.html'};
  const page = location.pathname.split('/').pop() || 'index.html';
  const store = {
    get(key, fallback) { try { const v=localStorage.getItem('safelife:'+key); return v===null?fallback:JSON.parse(v); } catch { return fallback; } },
    set(key, value) { localStorage.setItem('safelife:'+key, JSON.stringify(value)); }
  };
  window.SafeLifeStore = store;
  window.SafeLifeRoutes = routes;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      const key=a.getAttribute('href').slice(1).toLowerCase();
      if(routes[key]) a.href=routes[key];
    });
    document.querySelectorAll('a[href="/"]').forEach(a => a.href=routes.home);
    document.querySelectorAll('[data-app-name]').forEach(el => el.textContent='SafeLife');
    const profile=store.get('profile', {name:'Your name',email:'',bloodGroup:'Not provided',allergies:'None',notes:''});
    document.querySelectorAll('[data-name]').forEach(el=>el.textContent=profile.name);
    document.querySelectorAll('[data-email]').forEach(el=>el.textContent=profile.email);
    document.querySelectorAll('[data-avatar]').forEach(el=>el.textContent=(profile.name||'U').split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase());
    // Persist emergency actions for the history page, even when no API server is configured.
    const originalFetch=window.fetch;
    window.SafeLifeLog=(type, detail={})=>{const items=store.get('activity',[]);items.unshift({id:Date.now(),type,detail,at:new Date().toISOString()});store.set('activity',items.slice(0,100));};
    document.querySelectorAll('a[href="sos.html"],a[href="alert.html"]').forEach(a=>a.addEventListener('click',()=>window.SafeLifeLog('Emergency screen opened')));
    const online=()=>document.documentElement.classList.toggle('is-offline',!navigator.onLine);
    online();window.addEventListener('online',online);window.addEventListener('offline',online);
  });
})();
