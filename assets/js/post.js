// Crossfade 글 구성 요소 보강 (DESIGN.md 2단계). 스크립트가 없어도 글은 그대로 읽힌다.
(function () {
  var body = document.querySelector('.post-body');
  if (!body) return;

  var DATE_AFTER = /^\s*·\s*((?:수집\s*)?\d{4}-\d{2}-\d{2})/;

  // 1) 출처 표시: "… — <a>매체</a> · YYYY-MM-DD" → <span class="src"><a>매체</a><time>YYYY-MM-DD</time></span>
  body.querySelectorAll('.sec li, .sec p').forEach(function (el) {
    var links = Array.prototype.filter.call(el.childNodes, function (n) { return n.nodeName === 'A'; });
    var a = links[links.length - 1];
    if (!a) return;
    var prev = a.previousSibling;
    if (!prev || prev.nodeType !== 3 || !/—\s*$/.test(prev.nodeValue)) return;

    var span = document.createElement('span');
    span.className = 'src';
    prev.nodeValue = prev.nodeValue.replace(/\s*—\s*$/, ' ');
    a.parentNode.insertBefore(span, a);
    span.appendChild(a);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');

    var next = span.nextSibling;
    if (next && next.nodeType === 3) {
      var m = next.nodeValue.match(DATE_AFTER);
      if (m) {
        var t = document.createElement('time');
        t.textContent = m[1];
        t.setAttribute('datetime', m[1].replace(/^수집\s*/, ''));
        span.appendChild(t);
        next.nodeValue = next.nodeValue.slice(m[0].length);
      }
    }
  });

  // 2) 소식 아래 하위 줄 (2026-12-07): "Insight:"(옛 글 "의미:") → 늘 펼친 Insight 단락,
  //    "상세:" → 접힌 '상세보기'(원문을 다시 읽고 쓴 긴 요약 + 원문 제목). 스크립트가 없으면 원래 목록 줄로 보인다
  body.querySelectorAll('.sec-news li > ul').forEach(function (ul) {
    var out = [], other = [];
    [].slice.call(ul.children).forEach(function (li) {
      var first = li.firstChild;
      var m = first && first.nodeType === 3 && first.nodeValue.match(/^\s*(Insight|의미|상세)\s*[:：]\s*/i);
      if (!m) { other.push(li); return; }
      first.nodeValue = first.nodeValue.slice(m[0].length);
      var p = document.createElement('p');
      while (li.firstChild) p.appendChild(li.firstChild);
      if (m[1] === '상세') {
        var d = document.createElement('details'); d.className = 'detail';
        var s = document.createElement('summary'); s.textContent = '상세보기';
        // 끝의 "원문: 「제목」"은 따로 한 줄로
        var last = p.lastChild;
        if (last && last.nodeType === 3) {
          var k = last.nodeValue.lastIndexOf('원문:');
          if (k > -1) {
            var src = document.createElement('p'); src.className = 'detail-src';
            src.textContent = last.nodeValue.slice(k).trim();
            last.nodeValue = last.nodeValue.slice(0, k);
            var b1 = document.createElement('div'); b1.className = 'detail-body';
            b1.appendChild(p); b1.appendChild(src);
            d.appendChild(s); d.appendChild(b1); out.push(d); return;
          }
        }
        var b2 = document.createElement('div'); b2.className = 'detail-body'; b2.appendChild(p);
        d.appendChild(s); d.appendChild(b2); out.push(d);
      } else {
        var w = document.createElement('div'); w.className = 'insight';
        var l = document.createElement('p'); l.className = 'insight-label'; l.textContent = 'Insight';
        w.appendChild(l); w.appendChild(p); out.push(w);
      }
    });
    if (!out.length) return;
    var parent = ul.parentNode;
    out.forEach(function (el) { parent.insertBefore(el, ul); });
    if (other.length) return;
    parent.removeChild(ul);
  });

  // 3) 그 밖의 하위 줄 이름표(콜론 앞 글자, 이전 글은 "카페를 준비한다면:")
  body.querySelectorAll('.sec-news li > ul > li').forEach(function (li) {
    var first = li.firstChild;
    if (!first || first.nodeType !== 3) return;
    var m = first.nodeValue.match(/^\s*([^:：]{2,20})[:：]\s*/);
    if (!m) return;
    var label = document.createElement('span');
    label.className = 'tip-label';
    label.textContent = m[1];
    first.nodeValue = first.nodeValue.slice(m[0].length);
    li.insertBefore(label, first);
  });

  // 4) 일정 날짜 칸: "2026-11-11~14 …" → <span class="sch-date">11.11–14<small>2026</small></span>
  body.querySelectorAll('.sec-schedule > ul > li').forEach(function (li) {
    var first = li.firstChild;
    if (!first || first.nodeType !== 3) return;
    var m = first.nodeValue.match(/^\s*(\d{4})-(\d{2})-(\d{2})(?:\s*~\s*(?:(\d{2})-)?(\d{2}))?\s*/);
    if (!m) return;
    var d = document.createElement('span');
    d.className = 'sch-date';
    var mmdd = +m[2] + '.' + +m[3];
    if (m[5]) mmdd += '–' + (m[4] ? +m[4] + '.' : '') + +m[5];
    d.textContent = mmdd;
    var y = document.createElement('small');
    y.textContent = m[1];
    d.appendChild(y);
    first.nodeValue = first.nodeValue.slice(m[0].length);
    var rest = document.createElement('span');
    while (li.firstChild) rest.appendChild(li.firstChild);
    li.appendChild(d);
    li.appendChild(rest);
    li.classList.add('has-date');
  });

  // 4) 링크 복사 (벤치마킹 1단계). 클립보드 API → execCommand → 주소 입력창 순으로 시도
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  document.querySelectorAll('.copy-link').forEach(function (btn) {
    var label = btn.textContent;
    var isIcon = btn.classList.contains('icon-btn');
    var aria = btn.getAttribute('aria-label');
    function show(text, ok) {
      // 아이콘 버튼은 그림을 지우지 않고 이름표와 테두리만 바꾼다
      if (isIcon) { btn.setAttribute('aria-label', text); btn.title = text; } else { btn.textContent = text; }
      btn.classList.toggle('copied', ok);
      setTimeout(function () {
        if (isIcon) { btn.setAttribute('aria-label', aria); btn.title = aria; } else { btn.textContent = label; }
        btn.classList.remove('copied');
      }, 2000);
    }
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-url') || location.href;
      var fallback = function () {
        if (legacyCopy(url)) { show('복사했습니다', true); return; }
        window.prompt('아래 주소를 복사하세요', url);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { show('복사했습니다', true); }, fallback);
      } else {
        fallback();
      }
    });
  });

  // 5) 좁은 화면(1240px 미만): 떠 있는 "목차" 버튼 + 아래에서 올라오는 섹션 목록
  var toc = document.querySelector('.post-toc');
  var fab = null, sheet = null;
  if (toc) {
    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'toc-fab';
    fab.textContent = '목차';
    fab.setAttribute('aria-haspopup', 'dialog');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'toc-sheet');

    sheet = document.createElement('div');
    sheet.className = 'toc-sheet';
    sheet.id = 'toc-sheet';
    sheet.hidden = true;
    sheet.innerHTML =
      '<div class="toc-sheet-backdrop" data-close></div>' +
      '<div class="toc-sheet-panel" role="dialog" aria-modal="true" aria-labelledby="toc-sheet-title">' +
        '<div class="toc-sheet-head"><p id="toc-sheet-title">이 글에서</p>' +
        '<button type="button" class="toc-sheet-close" data-close>닫기</button></div>' +
      '</div>';
    var list = toc.querySelector('ol').cloneNode(true);
    sheet.querySelector('.toc-sheet-panel').appendChild(list);
    document.body.appendChild(fab);
    document.body.appendChild(sheet);

    // 지금 위치에서 화면 위 40% 안에 마지막으로 지나간 섹션을 현재 섹션으로 표시
    var markCurrent = function () {
      var links = Array.prototype.slice.call(document.querySelectorAll('.post-toc a, .toc-sheet a'));
      var cur = null;
      links.forEach(function (a) {
        var h = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
        if (h && h.getBoundingClientRect().top < window.innerHeight * 0.4) cur = a.getAttribute('href');
      });
      links.forEach(function (a) {
        var on = a.getAttribute('href') === cur;
        a.classList.toggle('is-current', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    var openSheet = function () {
      markCurrent();
      sheet.hidden = false;
      document.documentElement.classList.add('sheet-open');
      fab.setAttribute('aria-expanded', 'true');
      var first = sheet.querySelector('a.is-current') || sheet.querySelector('a');
      if (first) first.focus();
    };
    var closeSheet = function (returnFocus) {
      sheet.hidden = true;
      document.documentElement.classList.remove('sheet-open');
      fab.setAttribute('aria-expanded', 'false');
      if (returnFocus) fab.focus();
    };
    fab.addEventListener('click', openSheet);
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeSheet(true);
      else if (e.target.closest('a')) closeSheet(false); // 앵커 이동은 그대로 일어난다
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) closeSheet(true);
    });
  }

  // 6) 지금 읽는 섹션 표시 (고정 목차·한 줄 목차·떠 있는 목록 모두)
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.post-toc a, .toc-sheet a'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      (byId[id] = byId[id] || []).push(a);
    });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
        (byId[e.target.id] || []).forEach(function (a) { a.classList.add('is-current'); a.setAttribute('aria-current', 'true'); });
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) {
      var h = document.getElementById(id);
      if (h) obs.observe(h);
    });
  }

  // 7) 넓은 화면 고정 목차와 좁은 화면 목차 버튼은 커버를 지난 뒤에만 보인다
  var cover = document.querySelector('.post-cover.has-photo');
  var setVisible = function (v) {
    if (toc) toc.classList.toggle('is-visible', v);
    if (fab) fab.classList.toggle('is-visible', v);
  };
  if (cover && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { setVisible(!es[0].isIntersecting); }, { rootMargin: '-60px 0px 0px 0px' }).observe(cover);
  } else {
    setVisible(true);
  }
})();

// 공유 버튼: 기기 공유 창(지원 시), 아니면 링크 복사 버튼을 대신 누른다
(function () {
  document.querySelectorAll('.share-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-url') || location.href;
      if (navigator.share) {
        navigator.share({ title: btn.getAttribute('data-title') || document.title, url: url }).catch(function () {});
      } else {
        var copy = document.querySelector('.copy-link'); if (copy) copy.click();
      }
    });
  });
})();
