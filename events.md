---
layout: listing
title: 이벤트
permalink: /events/
lede: 경제 일정, 기술 컨퍼런스, 방산 전시, 커피 행사, DJ 페스티벌을 날짜순으로 모읍니다.
---
{% include topic-filter.html target="event-list" %}
{%- assign today = site.time | date: '%Y-%m-%d' -%}
{%- assign items = site.data.events | sort: 'start' -%}
<div id="event-list">
{%- assign month = '' -%}
{%- assign shown = 0 -%}
{%- for e in items -%}
  {%- assign last = e.end | default: e.start -%}
  {%- if last < today %}{% continue %}{% endif -%}
  {%- assign m = e.start | date: '%Y년 %-m월' -%}
  {%- if m != month -%}
    {%- unless month == '' %}</ul>{% endunless %}
    <h2 class="event-month">{{ m }}</h2>
    <ul class="update-list">
    {%- assign month = m -%}
  {%- endif -%}
  {% include event-row.html item=e %}
  {%- assign shown = shown | plus: 1 -%}
{%- endfor -%}
{%- if shown > 0 %}</ul>{% else %}<p class="empty">다가오는 이벤트가 아직 없습니다.</p>{% endif %}
<p class="empty filter-empty" hidden>이 주제의 이벤트가 없습니다.</p>
</div>
