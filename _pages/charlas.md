---
share_image: share/talks.jpg
title: "Pósteres y charlas"
permalink: /es/charlas/
author_profile: true
lang: es
description: "Pósteres y comunicaciones orales de Héctor Rivada Rodríguez sobre ortopedia personalizada impresa en 3D, con DOI y archivos en Zenodo."
alt_lang: en
alt_lang_url: /talks/
---

{% assign meses = "enero,febrero,marzo,abril,mayo,junio,julio,agosto,septiembre,octubre,noviembre,diciembre" | split: "," %}
{% for post in site.talks reversed %}
{% assign m = post.date | date: "%-m" | minus: 1 %}
{% if post.type == "Poster" %}{% assign tipo = "Póster" %}{% else %}{% assign tipo = "Comunicación oral" %}{% endif %}
<div class="list__item">
  <article class="archive__item">
    <h3 class="archive__item-title"><a href="{{ post.url }}" rel="permalink">{{ post.title }}</a></h3>
    <p class="page__meta">{{ tipo }} · {{ post.date | date: "%-d" }} de {{ meses[m] }} de {{ post.date | date: "%Y" }}{% if post.location %} · {{ post.location }}{% endif %}</p>
    {% if post.venue %}<p class="archive__item-excerpt">{{ post.venue }}</p>{% endif %}
  </article>
</div>
{% endfor %}

Los títulos de los trabajos están en inglés, el idioma en que se presentaron.
