---
permalink: /resources/notes/
title: "Notes"
author_profile: true
lang: en
description: "Short notes answering practical questions about 3D-printed orthopaedic devices, based on published evidence. First note: PLA or PETG for an orthosis?"
alt_lang: es
alt_lang_url: /es/recursos/notas/
---

Short answers to practical questions, based on published evidence.

## PLA or PETG for an orthosis?

**Short answer:** it depends on which failure you can tolerate. PLA is stiffer and stronger in a static test but breaks in a brittle way; PETG gives more and fails more gently.

**What the review reports**

- In a direct comparison of printed specimens, PLA reached about 55 MPa in tensile strength against 33–41 MPa for PETG (depending on orientation), so PLA is the stiffer and stronger material.
- PETG is more ductile: elongation at break of 6.5% against 4.3% for PLA, and a lower effective modulus (about 1.2 GPa), which allows more elastic deflection under load.
- A wrist-hand orthosis printed in PETG was tested and simulated by finite elements, and the approach worked to predict its behaviour.
- PLA fatigue is a concern: the endurance limit under repeated loading is well below its static strength. For devices used every day, repeated loading matters more than a single tensile test.

**How to decide**

1. Will the device take a single large load or many small ones? For many repetitions, test fatigue; do not trust a static number.
2. Is some flexibility an advantage (comfort, fit) or a problem (loss of support)?
3. Can you print with the layers aligned with the main load? That matters more than the choice of polymer.

**Caution.** Most of these studies are on human devices, with specific machines and settings. Test the actual part before using it, and report your printing parameters so that results can be compared.

Source: [systematic review](https://doi.org/10.1016/j.mtcomm.2026.116294) (open access). More in the [materials guide](/resources/materials/).
