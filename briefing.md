---
layout: listing
title: 브리핑
permalink: /briefing/
lede: 평일 아침 데일리 브리핑은 경제 · 기술 · 커피 · DJ 소식을 한 편에, 토요일 주간 브리핑은 한 주의 흐름과 인사이트를 담습니다.
---
<div class="kind-tabs" role="group" aria-label="브리핑 종류" data-filter-target="briefing-list">
  <button type="button" data-kind="all" aria-pressed="true">전체</button>
  {%- for k in site.kinds %}
  <button type="button" data-kind="{{ k.id }}" aria-pressed="false">{{ k.name }}</button>
  {%- endfor %}
</div>
{% include topic-filter.html target="briefing-list" %}
{% include post-grid.html id="briefing-list" %}
