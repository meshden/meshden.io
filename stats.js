// Counts visits to meshden.io with PostHog: which page, where the visitor came
// from, the kind of browser and device, and presses on the download links.
// No cookies, nothing stored in the browser, no recordings. privacy.html says
// what is kept: change both together. The MeshDen app has no analytics.
(function () {
  "use strict";
  // Only the real site counts, and nobody whose browser asks not to be tracked.
  if (!/^(www\.)?meshden\.io$/.test(location.hostname)) return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  // PostHog's own loader, as its installation page gives it.
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture set_config".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  // Leaves out what we have no use for, and anything in an address after the "?".
  var unused = /^\$(os_version|timezone|timezone_offset|browser_language|browser_language_prefix|screen_|viewport_|sdk_debug)/;
  var ours = /^(token|distinct_id|title|platform|utm_(source|medium|campaign|content|term))$/;
  function trim(event) {
    var p = event && event.properties;
    if (!p) return event;
    Object.keys(p).forEach(function (k) {
      if (unused.test(k) || (k[0] !== "$" && !ours.test(k)) || (p[k] === null && k[0] !== "$")) delete p[k];
      else if (/(url|referrer)$/.test(k) && typeof p[k] === "string") p[k] = p[k].split(/[?#]/)[0];
    });
    return event;
  }

  posthog.init("phc_qtSck54yh5mxokarzbhp8r62QTwPib4gTvSrfW5uog2M", { // public by design: it can only send
    api_host: "https://us.i.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    before_send: trim,
    capture_pageleave: false,
    autocapture: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
  });

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("[data-download]");
    // Sent at once, as the page is about to change.
    if (link) posthog.capture("download_clicked", { platform: link.dataset.download }, { send_instantly: true, transport: "sendBeacon" });
  });
})();
