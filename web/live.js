/* Public site only: works offline, and an open page stays current. */
try{if("serviceWorker" in navigator&&!window.AndroidBridge&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(function(){})}catch(e){}
// Keep an open page current: when a newer version is online, or the day changes, reload (never during the questions, on the results or while someone's details for an application are on the page).
(function () {
  var tag = document.querySelector('script[src*="app.js?v="]'), day = new Date().toDateString(), last = 0;
  function idle() { return !/search|results|apply|install/.test(document.body.dataset.page) && !document.querySelector('.asst.open, .qbar.open') && !(window.epidBusy && window.epidBusy()); }
  // Inside the Android app, go through the first address: the app opens any other one in the browser.
  function fresh() { if (window.AndroidBridge && !/github\.io$/.test(location.host)) location.href = 'https://anastasiadhs.github.io/epidomata/?r=' + Date.now(); else location.reload(); }
  function check() {
    if (document.hidden || !idle()) return;
    if (new Date().toDateString() !== day) { fresh(); return; }
    if (!tag || Date.now() - last < 300000) return;
    last = Date.now();
    fetch('./?t=' + last, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var m = /app\.js\?v=([0-9a-f]+)/.exec(t); if (!m || tag.src.indexOf(m[1]) > -1) return;
      try { if (sessionStorage.getItem('epid_v') === m[1]) return; sessionStorage.setItem('epid_v', m[1]); } catch (e) { return; }
      if (idle()) fresh();
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', check);
  setInterval(check, 600000);
})();
