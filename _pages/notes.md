---
permalink: /resources/notes/
title: "Notes"
author_profile: true
lang: en
description: "Short notes answering practical questions about 3D-printed orthopaedic devices, based on published evidence. First note: PLA or PETG for an orthosis?"
alt_lang: es
alt_lang_url: /es/recursos/notas/
---

Short answers to practical questions, based on published evidence. Each note comes from the open-access [systematic review](https://doi.org/10.1016/j.mtcomm.2026.116294).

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

## Why do printed parts break between layers?

**Short answer:** because the bond between layers is the weakest part of an extruded piece, and loads that pull layers apart find it.

- Delamination along the vertical build axis (Z) is the dominant failure mode under impact and repeated loading in common thermoplastics (PLA, ABS, PETG).
- Under repeated loads, failure starts as tiny cracks at the triangular voids between adjacent lines of material, which act as stress concentrators.
- Orientation matters: parts with layers aligned with the load carry more than parts with layers across it. Torsion tests showed the same trend.
- Post-processing can help but has a price. Annealing PLA at 80 °C for 1 h improved fracture resistance by about 57%, but unsupported parts distorted badly (an internal diameter fell from 79.6 to 42.3 mm); a packed sand bed limited shrinkage to about 2%. For PEEK, hot isostatic pressing raised layer-to-layer strength from about 21 to 103 MPa.

**Takeaway:** orient the part so that the main loads run along the layers, and treat post-processing as a design decision, not a finishing touch.

## How much infill is enough?

**Short answer:** more infill raises strength and fatigue life a lot, but costs time and weight. For load-bearing parts, the review points to high infill.

- In PLA, raising infill from 40% to 100% increased flexural strength from 8.9 to 90.5 MPa. From 25% to 100%, fatigue life rose from about 30,000 to over 1.2 million cycles.
- The number of perimeter walls matters too: going from two to four walls raised tensile stiffness by about 15%.
- Pattern also counts: a honeycomb infill outperformed gyroid under tension and compression in one study.
- In prosthetic sockets, a 3 mm shell with 100% infill improved integrity in laboratory tests.
- For lightweight orthoses, cellular patterns (gyroid, honeycomb) are an option when the load is low.

**Takeaway:** choose infill from the load and the failure you can accept, not from habit. These are laboratory results on specific machines.

## Why is a tensile test not enough?

**Short answer:** a part that is strong in one pull can still fail early when loaded many times.

- Static tests measure the load a part takes once. Walking, running or daily use is repeated loading, where printed polymers have an endurance limit well below their static strength.
- Voids and layer boundaries concentrate stress and start cracks under repeated loads.
- Real devices see combined loads (bending, torsion, compression), not the single pull of a standard dogbone.
- Standards are also not designed for printed parts, and values can change with specimen size, so results from a small coupon do not extrapolate linearly to a full device.
- Even the two common tensile standards give close results for the same material (about 51.5 vs 52.7 MPa in one comparison), so the test method is not the main issue; fatigue and multiaxial loading are.

**Takeaway:** use static tests to compare materials, and add fatigue and component-level tests before trusting a device.

## Is TPU a good choice for skin contact?

**Short answer:** it can be, with caveats about the exact product and the finish.

- Flexible sockets in thermoplastic elastomers were better accepted by paediatric patients than PLA ones, mainly for comfort and less skin irritation.
- In one study TPU kept cell viability above 70% in a standard cytotoxicity test (ISO 10993-5), in line with PLA.
- Risk comes from additives, not from the polymer: one commercial TPE showed cytotoxicity because of leaching of additives and colourants. Choose medical-grade materials certified free of leachables for prolonged contact.
- Printing temperature matters: TPU printed at 190 °C had voids and poor layer bonding; at 220 °C, properties stabilised.
- Rough surfaces favour microbial colonisation, so finishing matters.

**Takeaway:** do not assume a grade is skin-safe because the base polymer is. Check the exact product and print with the right temperature.

## What layer height should I use?

**Short answer:** the review suggests around 0.10–0.20 mm as a balance, but there is a trade-off.

- Thinner layers give a smoother surface and higher static strength, but multiply the number of layer interfaces, which act as sites for micro-cracks. One study found lower fracture toughness at 0.15 mm than at 0.40 mm.
- Thicker layers print faster and use less energy. For PEEK, going from 0.1 to 0.3 mm cut energy per part by about 65%, at the price of more porosity and lower toughness.
- For load-bearing parts, structural integrity should come before saving time or energy.

**Takeaway:** start in the middle, and decide with a test, not with a rule.

---

*Text on this page: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may reuse it with credit to Héctor Rivada Rodríguez. Third-party content cited here keeps its own rights.*
