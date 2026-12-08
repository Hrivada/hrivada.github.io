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
  {% include pub-card.html lang="es" %}
{% endfor %}

Los títulos de los artículos están en inglés, el idioma en que se publicaron.
