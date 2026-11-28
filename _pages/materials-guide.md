---
permalink: /resources/materials/
title: "Materials guide"
author_profile: true
lang: en
description: "A quick guide to polymers for 3D-printed orthopaedic devices (PLA, PETG, ABS, TPU, polyamides, PEEK, PEI, carbon-fibre composites), based on a systematic review of 60 studies."
alt_lang: es
alt_lang_url: /es/recursos/materiales/
---

A quick guide to the polymers most used for personalised orthopaedic devices made by material extrusion (FDM/FFF). Everything comes from the open-access [systematic review](https://doi.org/10.1016/j.mtcomm.2026.116294) of 60 studies (2017–2025); the numbers come from individual studies under specific conditions.

> **Read the numbers as examples, not as design values.** Strength, stiffness and fatigue life of a printed part depend on orientation, layer height, infill, temperature and the machine. The same polymer can give very different results.

| Material | What it is good for | Reported examples | Watch out for |
|---|---|---|---|
| **PLA** | Benchmark rigid material: high stiffness, easy to print. External orthoses and sockets. | Tensile strength about 55 MPa in printed specimens; E about 4 GPa in solid specimens. | Brittle fracture. Fatigue limit well below static strength. Distortion if annealed without support. |
| **PETG** | More ductile than PLA; moderate loads where some flexibility helps. Wrist-hand orthosis shells. | Tensile strength 33–41 MPa depending on orientation; elongation at break 6.5% (PLA 4.3%). | Lower stiffness than PLA. Printing speed and temperature matter for flexural strength. |
| **ABS** | Technical thermoplastic with lower stiffness. | Tensile strength 37 MPa with optimised raster paths. | Anisotropy between layers. Acetone smoothing cuts roughness by about 69% but lowers fracture toughness. |
| **TPU / TPE** | Flexible contact interfaces and shock absorption; comfort and skin contact. | TPU 95A: printing at 220 °C instead of 190 °C reduced voids and improved strength. | Some commercial TPEs release additives that are cytotoxic. Limited load-bearing capacity. |
| **Polyamides (PA)** | Tough and flexible; high elongation (up to 74%). | Flexural modulus 0.8–1.6 GPa. | Absorb moisture. Narrow temperature window. Rough surface unless finished. |
| **PEEK and PEI** | High-performance polymers for demanding loads. | PEEK: layer-to-layer strength rises from about 21 to 103 MPa with hot isostatic pressing. PEI: fatigue limit about 392 N (10⁶ cycles). | Need controlled thermal conditions while printing and, often, post-processing. PEI is limited for high-load use. |
| **Carbon-fibre composites** | Stiffness close to metals. | PLA with continuous carbon fibre: 245 MPa tensile strength. Short-fibre PA sockets exceeded a 3850 N requirement. | Need dedicated hardware and toolpaths. No clinical use reported for continuous fibre. |

## Three ideas that hold for almost every material

- **Layers are the weak point.** Delamination between layers dominates failure, so align the main loads along the layers rather than across them.
- **Static tests are not enough.** A part that is strong in a tensile test can fail much earlier under repeated loading.
- **Report your settings.** Without temperature, speed, layer height, infill and orientation, results cannot be compared. The review proposes a minimum set of data to report.

## For veterinary devices

Most of the studies are in human orthopaedics. Veterinary work is limited, so this guide is a starting point to choose what to test, not a substitute for testing the device you will actually use.

Source: Rivada-Rodríguez H., Rodríguez J., Conde A. (2026). *Materials Today Communications* 57, 116294. [doi:10.1016/j.mtcomm.2026.116294](https://doi.org/10.1016/j.mtcomm.2026.116294)

---

*Text on this page: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may reuse it with credit to Héctor Rivada Rodríguez. Third-party content cited here keeps its own rights.*
