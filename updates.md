---
layout: listing
title: 업데이트
permalink: /updates/
lede: 중앙은행·통계기관, AI·클라우드·방산 기업, 커피·DJ 매체의 공식 발표와 커뮤니티 소식을 한 줄씩 모읍니다. 원문 링크로 이어집니다.
---
{% include topic-filter.html target="update-list" %}
{%- assign items = site.data.updates | sort: 'date' | reverse -%}
<ul class="update-list" id="update-list">
  {%- for u in items limit: 200 -%}
  {% include update-row.html item=u %}
  {%- else -%}
  <li class="empty">아직 모인 업데이트가 없습니다.</li>
  {%- endfor -%}
  <li class="empty filter-empty" hidden>이 주제의 업데이트가 없습니다.</li>
</ul>
