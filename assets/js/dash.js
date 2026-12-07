// 주제 대시보드 좌우 넘김 (2026-12-07). [data-dash="cards"]: 카드 줄을 한 화면씩, [data-dash="sections"]: 섹션 한 장씩 + 탭.
// 스크립트가 없어도 가로 스크롤(손가락·트랙패드)로 넘길 수 있다.
(function () {
  // 경제 카드 값의 단위(원, %, 달러/배럴)를 작게
  document.querySelectorAll('.econ-value').forEach(function (el) {
    var m = el.textContent.trim().match(/^([+-]?[\d,.]+)(\S.*)$/);
    if (!m || m[2] === '%') return;
    el.textContent = m[1];
    var s = document.createElement('span'); s.className = 'unit'; s.textContent = m[2]; el.appendChild(s);
  });
  document.querySelectorAll('[data-dash]').forEach(function (dash) {
    var track = dash.querySelector('.dash-track'); if (!track) return;
    var prev = dash.querySelector('.dash-prev'), next = dash.querySelector('.dash-next');
    var sections = dash.getAttribute('data-dash') === 'sections';
    var slides = [].filter.call(track.children, function (el) { return el.tagName !== 'SCRIPT'; });
    var tabs = [];
    if (sections) {
      var bar = dash.querySelector('.dash-tabs');
      slides.forEach(function (s, i) {
        var h = s.querySelector('h2'); var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = h ? h.textContent.trim() : String(i + 1);
        b.addEventListener('click', function () { go(i); });
        bar.appendChild(b); tabs.push(b);
      });
    }
    function index() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      slides.forEach(function (s, i) { var dd = Math.abs(s.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      return best;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft });
    }
    function update() {
      var i = index();
      if (sections) {
        tabs.forEach(function (b, j) { b.setAttribute('aria-selected', j === i); });
        var t = tabs[i]; if (t && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollLeft = t.offsetLeft - 16;
        track.style.height = slides[i].offsetHeight + 'px';
        if (prev) prev.disabled = i === 0;
        if (next) next.disabled = i === slides.length - 1;
      } else {
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      }
    }
    function step(dir) {
      if (sections) return go(index() + dir);
      track.scrollBy({ left: dir * Math.max(track.clientWidth - 40, 200) });
    }
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    var timer; track.addEventListener('scroll', function () { clearTimeout(timer); timer = setTimeout(update, 80); }, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    update();
  });
})();
