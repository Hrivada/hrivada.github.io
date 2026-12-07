---
share_image: share/publications.jpg
title: "Publicaciones"
permalink: /es/publicaciones/
author_profile: true
lang: es
description: "Publicaciones revisadas por pares de Héctor Rivada Rodríguez: revisión sistemática sobre polímeros en manufactura aditiva para ortopedia personalizada (Materials Today Communications, 2026)."
alt_lang: en
alt_lang_url: /publications/
---

Mis artículos también están en [Google Scholar]({{ site.author.googlescholar }}). Los títulos de los artículos están en inglés, el idioma en que se publicaron.

## Artículos de revista
<hr />

{% for post in site.publications reversed %}
<div class="list__item">
  <article class="archive__item">
    <h3 class="archive__item-title"><a href="{{ post.url }}" rel="permalink">{{ post.title }}</a></h3>
    <p class="page__meta">Publicado en <i>{{ post.venue }}</i>, {{ post.date | date: "%Y" }}{% if post.doi %} · DOI <a href="https://doi.org/{{ post.doi }}">{{ post.doi }}</a>{% endif %}</p>
    {% if post.excerpt %}<p class="archive__item-excerpt">{{ post.excerpt | markdownify | remove: '<p>' | remove: '</p>' }}</p>{% endif %}
  </article>
</div>
{% endfor %}

Cómo citar y descargar las referencias (`.bib`, `.ris`): [Citar](/es/citar/).
