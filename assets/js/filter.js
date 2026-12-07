// 브리핑·업데이트·이벤트 목록의 주제/종류 필터와 주제 뉴스 검색어. 스크립트가 없으면 전부 보인다.
(function () {
  var state = {};
  function apply(id) {
    var list = document.getElementById(id); if (!list) return;
    var s = state[id] || {}, n = 0;
    list.querySelectorAll('[data-topics]').forEach(function (el) {
      var topics = (el.getAttribute('data-topics') || '').split(' ');
      var ok = (!s.topic || s.topic === 'all' || topics.indexOf(s.topic) > -1) &&
               (!s.kind || s.kind === 'all' || el.getAttribute('data-kind') === s.kind) &&
               (!s.q || ((el.getAttribute('data-search') || '') + ' ' + el.textContent).toLowerCase().indexOf(s.q) > -1);
      el.hidden = !ok; if (ok) n++;
    });
    var empty = list.querySelector('.filter-empty'); if (empty) empty.hidden = n > 0;
    // 날짜 머리: 그날 보이는 글이 하나도 없으면 머리도 숨긴다
    list.querySelectorAll('.day-head').forEach(function (h) {
      var any = false;
      for (var el = h.nextElementSibling; el && !el.classList.contains('day-head'); el = el.nextElementSibling) {
        if (el.hasAttribute('data-topics') && !el.hidden) { any = true; break; }
      }
      h.hidden = !any;
    });
    list.querySelectorAll('.event-month').forEach(function (h) {
      var ul = h.nextElementSibling, any = ul && ul.querySelector('[data-topics]:not([hidden])');
      h.hidden = ul.hidden = !any;
    });
  }
  document.querySelectorAll('[data-search-input]').forEach(function (input) {
    var id = input.getAttribute('data-filter-target');
    input.addEventListener('input', function () {
      state[id] = state[id] || {}; state[id].q = input.value.trim().toLowerCase();
      apply(id);
    });
  });
  document.querySelectorAll('[data-filter-target]:not([data-search-input])').forEach(function (group) {
    var id = group.getAttribute('data-filter-target');
    group.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var key = b.hasAttribute('data-kind') ? 'kind' : 'topic';
      state[id] = state[id] || {}; state[id][key] = b.getAttribute('data-' + key);
      group.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      apply(id);
    });
  });
})();
