/* only.js (James 12/29/2026): "The Method" and "The Club" are the same site as Silenzio with the other side hidden.
   Each page reads index.html fresh when it is opened, so any change to Silenzio is on both links at once. Nothing to rebuild, nothing to drift.
   method-only.html starts on Method, club-only.html on Le Club. Settings per page are in M below. */
(function () {
  var K = window.SZ_ONLY, M = {
    method: { start: 'courses', blocked: ['home', 'club', 'james', 'concierge', 'atelier', '404'], allowed: 'courses|course|mentorship|creators|playbooks|one-on-one|consulting|rsvp|apply|waitlist|consult-intake|thanks|legal|mint',
      more: ['store', 'shop', 'merch', 'catalog', 'clothing', 'start', 'about', 'year', 'trips', 'the-year', 'experience', 'le-club', 'leclub'], d: 'club|atelier|founding', opts: 'drop:^(Le Club|Experiences|A founding seat|Store\\b)',
      title: 'SILENZIO — Method', label: 'Method', manifest: 'manifest-method.webmanifest', app: 'Method', share: 'img/marks/share-method.jpg',
      css: 'html.sz-only #stickycta,html.sz-only #m-club{display:none!important}' +
        'html.sz-only body .view #courses-top .v434-crest:not(#_):not(#_):not(#_):not(#_):not(#_){background-image:url(img/marks/v506-mark.webp),radial-gradient(closest-side,rgba(7,5,5,.78) 0,rgba(7,5,5,.55) 55%,rgba(7,5,5,0) 100%)!important}' +
        'html.sz-only body footer .hs-colophon .hs-crest:not(#_):not(#_):not(#_):not(#_){height:auto!important;aspect-ratio:600/476;background:url(img/marks/v511-footer.webp) center top/100% auto no-repeat!important}' +
        'html.sz-only body footer .hs-colophon .hs-line:not(#_){display:flex!important}' +
        'html.sz-only body #szintro>.v506m:not(#_)::after{background-image:url(img/marks/v506-mark.webp)!important}' },
    club: { start: 'club', blocked: ['home', 'courses', 'course', 'mentorship', 'creators', 'playbooks', 'one-on-one', 'consulting', 'consult-intake', 'rsvp', 'apply', '404'], allowed: 'club|james|concierge|atelier|store|shop|le-club|leclub|trips|experience|waitlist|thanks|legal|mint',
      more: ['method', 'academy', 'start', 'mastermind', 'call'], d: 'mmyear|coach|artists|online|starter|crm|ai|realestate|photo|social|drop|sales|digital', opts: 'keep:^(Le Club|A founding seat|The Founders Club|Store\\b)',
      title: 'SILENZIO — Le Club', label: '', manifest: 'manifest-club.webmanifest', app: 'Le Club', share: '', css: '' }
  }[K];
  function build(s) {
    function rep(a, b) { if (s.indexOf(a) < 0) { console.warn('only.js: not found', a.slice(0, 60)); return; } s = s.split(a).join(b); }
    var B = JSON.stringify(M.blocked), S = M.start;
    var head = '<meta name="robots" content="noindex" /><script id="szonly">window.SZ_ONLY=' + JSON.stringify(K) + ';try{sessionStorage.removeItem("szIntro")}catch(e){}(function(){var ok=window.SZ_OK=/^#\\/(' + M.allowed + ')([?#\\/]|$)/;if(!ok.test(location.hash)){try{history.replaceState(null,"","#/' + S + '")}catch(e){location.hash="#/' + S + '"}}document.documentElement.classList.add("sz-only","sz-only-' + K + '")})();<\/script>' +
      '<style id="szonly-css">' + M.blocked.map(function (v) { return 'html.sz-only .view[data-view="' + v + '"]'; }).join(',') + '{display:none!important}html.sz-only [data-szm-off]{display:none!important}' + M.css + '</style>';
    var foot = '<script id="szonly-foot">(function(){var B=' + JSON.stringify(M.blocked.concat(M.more)) + ',D=/[?&]d=(' + M.d + ')\\b/,O=' + JSON.stringify(M.opts) + ';' +
      'function v(h){var m=/^#\\/([^?#\\/]*)/.exec(h||"");return m?m[1].toLowerCase():null}' +
      'function tidy(){[].forEach.call(document.querySelectorAll(\'a[href^="#/"],[data-go]\'),function(a){var w=a.closest(".view");if(w&&B.indexOf(w.dataset.view)>-1)return;var h=a.getAttribute("href")||a.dataset.go,n=v(h);if(n===null||(B.indexOf(n)<0&&!D.test(h||"")))return;' +
      'if(a.matches(".logo,.mk")){a.setAttribute("href","#/' + S + '");return}a.setAttribute("data-szm-off","");a.style.setProperty("display","none","important");a.setAttribute("tabindex","-1");a.setAttribute("aria-hidden","true")});' +
      'var keep=O.slice(0,5)==="keep:",re=new RegExp(O.slice(5));[].forEach.call(document.querySelectorAll("select"),function(s){var os=[].slice.call(s.options);if(!os.some(function(o){return /^Le Club/.test(o.textContent.trim())}))return;os.forEach(function(o,i){var t=o.textContent.trim();if(i===0&&!re.test(t))return;if(re.test(t)!==keep)o.remove()});[].forEach.call(s.querySelectorAll("optgroup"),function(g){if(!g.children.length)g.remove()})})}' +
      'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",tidy);else tidy();addEventListener("load",tidy);addEventListener("click",function(){setTimeout(tidy,0)},true);addEventListener("hashchange",function(){setTimeout(tidy,0)})})();<\/script>';
    s = s.replace('<head>', function () { return '<head>\n' + head; });
    rep("if(/\\.github\\.io$/.test(location.hostname)&&p.indexOf(b)===0", "if(!window.SZ_ONLY&&/\\.github\\.io$/.test(location.hostname)&&p.indexOf(b)===0");
    var R = "if(name==='thanks'&&!KINDS[PARAMS.k]) name='home';";
    rep(R, R + 'if(' + B + ".includes(name)){name='" + S + "';anchor='';PARAMS={};if(!window.SZ_OK.test(location.hash))try{history.replaceState(null,'','#/" + S + "')}catch(e){}}");
    rep('SILENZIO — A Private Members Club', M.title);
    rep('href="manifest.webmanifest"', 'href="' + M.manifest + '"');
    s = s.replace(/(name="(?:apple-mobile-web-app-title|application-name)" content=")Silenzio"/g, '$1' + M.app + '"');
    if (M.label) { rep('<span class="v9tg">A Private Members Club</span>', '<span class="v9tg">' + M.label + '</span>'); rep('<span class="hs-line">A Private Members Club</span>', '<span class="hs-line">' + M.label + '</span>'); }
    var i = s.lastIndexOf('</body>'); return s.slice(0, i) + foot + s.slice(i);
  }
  fetch('index.html', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }).then(function (t) { var h = build(t); document.open(); document.write(h); document.close(); })
    .catch(function () { var p = document.getElementById('w'); if (p) p.textContent = 'Could not load. Pull down to try again.'; });
})();
