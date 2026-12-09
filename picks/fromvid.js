/* From the video (click test 1, 2026-12-09): a reel link such as /picks/?src=ig-<reel>#pk-<id>, or ?pick=<id>,
   opens on that pick above the page. No in-between page: the rest of the picks page stays as it is below.
   Taps on its button count as out/vid-<ASIN> (kit.js); showing it counts vid-view/<id>. */
(function () {
  var s = document.currentScript, brand = (s && s.dataset.brand) || 'We', all = (s && s.dataset.all) || '#glance';
  var q = (location.search.match(/[?&]pick=([a-z0-9-]+)/i) || [])[1], src = (location.search.match(/[?&]src=([a-z0-9_-]+)/i) || [])[1] || '';
  var hm = location.hash.match(/^#(pk-[a-z0-9-]+|most)$/i);
  if (!q && hm && /^(fb|ig|yt|tt)-/i.test(src) && !/-(bio|channel|comment)$/i.test(src)) q = hm[1];   /* reel tags only */
  if (!q) return;
  q = q.toLowerCase();
  var id = q === 'most' ? 'most' : 'pk-' + q.replace(/^pk-/, '');
  var card = document.getElementById(id);
  if (!card || !card.querySelector('a[href*="amazon.com"]')) return;
  var c = card.cloneNode(true);
  c.removeAttribute('id'); c.removeAttribute('aria-hidden'); c.inert = false;
  c.classList.remove('rise', 'off'); c.classList.add('in', 'seen');
  c.style.cssText = '--t:0deg';
  c.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id') });
  c.querySelectorAll('a.more').forEach(function (a) { a.remove() });
  c.querySelectorAll('label[for]').forEach(function (l) {   /* the label pointed at the original: name the copy's control directly */
    var ctl = c.querySelector('select, input'); if (ctl) ctl.setAttribute('aria-label', l.textContent.trim()); l.removeAttribute('for');
  });
  c.querySelectorAll('select[data-swap]').forEach(function (sel) {   /* size pickers: drive the copy's own button */
    var a = c.querySelector('a[href*="amazon.com"]');
    sel.removeAttribute('data-swap');
    sel.addEventListener('change', function () { if (a) a.href = sel.value });
    if (a) a.href = sel.value;
  });
  c.querySelectorAll('img[loading]').forEach(function (i) { i.loading = 'eager' });
  var sec = document.createElement('section');
  sec.className = 'fromvid'; sec.setAttribute('aria-labelledby', 'h-fromvid');
  sec.innerHTML = '<div class="wrap"><h2 id="h-fromvid">The pick from the video</h2>' +
    '<p class="fv-paid">Paid link: ' + brand + ' earns a commission if you buy through it. (<a href="#how">How we pick</a>)</p>' +
    '<ul class="fv-list ' + card.parentNode.className + '"></ul><a class="fv-all" href="' + all + '">See all the picks</a></div>';
  sec.querySelector('ul').appendChild(c);
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var head = hero.querySelector('header');   /* P&S keeps its header inside .hero: go just below it */
  if (head) head.parentNode.insertBefore(sec, head.nextSibling); else hero.parentNode.insertBefore(sec, hero);
  try { if (window.ScrollTrigger) ScrollTrigger.refresh() } catch (e) {}
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  scrollTo(0, 0);
  var tries = 0;
  (function shown() {   /* GoatCounter's script loads after this one, so wait for it (up to ~6 s) */
    try { if (window.goatcounter && goatcounter.count) return goatcounter.count({ path: 'vid-view/' + id, title: 'From-video block shown', event: true }) } catch (e) { return }
    if (++tries < 20) setTimeout(shown, 300);
  })();
  addEventListener('load', function () { scrollTo(0, 0) });
})();
