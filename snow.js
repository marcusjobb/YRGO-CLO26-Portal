/* Snö på portalen, 1 november till 15 januari. Ligger bakom innehållet (z-index -1), lugn, klickar igenom och stängs av med "minska rörelse". */
(function () {
  var nu = new Date(), m = nu.getMonth() + 1, d = nu.getDate();
  var sasong = m >= 11 || m === 12 || (m === 1 && d <= 15);
  if (!sasong) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1';
  document.body.appendChild(c);
  var g = c.getContext('2d'), w, h, flingor = [];

  /* Sidomenyn ligger över den vanliga snön, så den får ett eget lager ovanpå, beskuret till menyns yta */
  var sida = document.querySelector('.sidebar'), c2 = null, g2 = null;
  if (sida) {
    c2 = document.createElement('canvas');
    c2.setAttribute('aria-hidden', 'true');
    c2.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:31';
    document.body.appendChild(c2);
    g2 = c2.getContext('2d');
  }
  function beskar() {
    if (!c2) return;
    var r = sida.getBoundingClientRect();
    c2.style.clipPath = 'inset(' + r.top + 'px ' + Math.max(0, innerWidth - r.right) + 'px ' + Math.max(0, innerHeight - r.bottom) + 'px ' + r.left + 'px)';
  }

  function storlek() { w = c.width = innerWidth; h = c.height = innerHeight; if (c2) { c2.width = w; c2.height = h; beskar(); } }
  function ny(slumpaY) {
    return { x: Math.random() * w, y: slumpaY ? Math.random() * h : -10,
             r: 1 + Math.random() * 2.5, v: 0.4 + Math.random() * 0.9,
             fas: Math.random() * 6.28, sv: 0.005 + Math.random() * 0.015 };
  }
  storlek();
  addEventListener('resize', storlek);
  var antal = Math.min(120, Math.round(w * h / 15000));
  for (var i = 0; i < antal; i++) flingor.push(ny(true));

  var id = 0;
  function rita() {
    var lager = g2 ? [g, g2] : [g];
    if (g2) beskar();
    lager.forEach(function (x) {
      x.clearRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.85)';
      x.shadowColor = 'rgba(120,150,200,0.6)';
      x.shadowBlur = 3;
    });
    flingor.forEach(function (f, i) {
      f.fas += f.sv;
      f.y += f.v;
      f.x += Math.sin(f.fas) * 0.4;
      if (f.y > h + 10) flingor[i] = ny(false);
      lager.forEach(function (x) { x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); });
    });
    id = requestAnimationFrame(rita);
  }
  /* Pausa när fliken är dold. Bara en loop får vara igång, annars går snön snabbare för varje flikbyte */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { cancelAnimationFrame(id); id = 0; }
    else if (!id) rita();
  });
  rita();
})();
