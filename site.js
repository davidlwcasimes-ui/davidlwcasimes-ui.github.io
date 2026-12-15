// Lightweight YouTube embeds: show the poster, load the player on click.
document.querySelectorAll('.yt[data-yt]').forEach(function (btn) {
  var id = btn.getAttribute('data-yt');
  if (!id) return;
  var img = btn.querySelector('img');
  if (img && !img.getAttribute('src')) img.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';
  if (img) img.onerror = function () { this.onerror = null; this.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; };
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
    f.title = btn.getAttribute('aria-label') || 'Video';
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    btn.innerHTML = '';
    btn.appendChild(f);
    btn.style.cursor = 'default';
  }, { once: true });
});

// Lightbox for gallery images.
(function () {
  var shots = document.querySelectorAll('.shot');
  if (!shots.length) return;
  var d = document.createElement('dialog');
  d.className = 'lb';
  d.innerHTML = '<button type="button">Close</button><img alt=""><p></p>';
  document.body.appendChild(d);
  var im = d.querySelector('img'), cap = d.querySelector('p');
  shots.forEach(function (s) {
    s.addEventListener('click', function () {
      var i = s.querySelector('img');
      im.src = i.src; im.alt = i.alt;
      var b = s.parentElement.querySelector('figcaption b');
      cap.textContent = b ? b.textContent : '';
      if (d.showModal) d.showModal();
    });
  });
  d.querySelector('button').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
})();

// Selected work: tap a title to expand its description (collapsed only on small screens via CSS).
document.querySelectorAll('.work li').forEach(function (li) {
  var h = li.querySelector('h3');
  if (!h || h.querySelector('.wt')) return;
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'wt';
  b.setAttribute('aria-expanded', 'false');
  b.innerHTML = h.innerHTML;
  h.innerHTML = '';
  h.appendChild(b);
  b.addEventListener('click', function () {
    var open = li.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});

// Opener: start the entrance once both photo layers have loaded, then move the layers at different speeds on scroll.
(function () {
  var o = document.getElementById('opener');
  if (!o) return;
  var sky = o.querySelector('.op-sky'), dome = o.querySelector('.op-dome'), name = o.querySelector('.op-name');
  function go() { o.classList.add('ready'); }
  Promise.all([sky, dome].map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })).then(go);
  setTimeout(go, 2500);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var tick = false;
  function move() {
    tick = false;
    var y = Math.min(Math.max(scrollY, 0), o.offsetHeight);
    sky.style.translate = '0 ' + y * 0.5 + 'px';
    name.style.translate = '0 ' + y * 0.62 + 'px';
    dome.style.translate = '0 ' + y * 0.18 + 'px';
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true });
  move();
})();
