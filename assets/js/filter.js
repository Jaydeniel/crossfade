// 브리핑·업데이트·이벤트 목록의 주제/종류 필터. 스크립트가 없으면 전부 보인다.
(function () {
  var state = {};
  function apply(id) {
    var list = document.getElementById(id); if (!list) return;
    var s = state[id] || {}, n = 0;
    list.querySelectorAll('[data-topics]').forEach(function (el) {
      var topics = (el.getAttribute('data-topics') || '').split(' ');
      var ok = (!s.topic || s.topic === 'all' || topics.indexOf(s.topic) > -1) &&
               (!s.kind || s.kind === 'all' || el.getAttribute('data-kind') === s.kind);
      el.hidden = !ok; if (ok) n++;
    });
    // 첫 번째로 보이는 카드를 대표 글(is-lead)로. 모바일 홈에서 크게 보인다
    var lead = list.querySelector('.card[data-topics]:not([hidden])');
    list.querySelectorAll('.card.is-lead').forEach(function (c) { if (c !== lead) c.classList.remove('is-lead'); });
    if (lead) lead.classList.add('is-lead');
    var empty = list.querySelector('.filter-empty'); if (empty) empty.hidden = n > 0;
    list.querySelectorAll('.event-month').forEach(function (h) {
      var ul = h.nextElementSibling, any = ul && ul.querySelector('[data-topics]:not([hidden])');
      h.hidden = ul.hidden = !any;
    });
  }
  document.querySelectorAll('[data-filter-target]').forEach(function (group) {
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
