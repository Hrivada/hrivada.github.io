---
permalink: /es/recursos/materiales/
title: "Guía de materiales"
author_profile: true
lang: es
description: "Guía rápida de polímeros para dispositivos ortopédicos impresos en 3D (PLA, PETG, ABS, TPU, poliamidas, PEEK, PEI, composites de fibra de carbono), basada en una revisión sistemática de 60 estudios."
alt_lang: en
alt_lang_url: /resources/materials/
---

Guía rápida de los polímeros más usados en dispositivos ortopédicos personalizados fabricados por extrusión de material (FDM/FFF). Todo sale de la [revisión sistemática](https://doi.org/10.1016/j.mtcomm.2026.116294) de 60 estudios (2017–2025), en acceso abierto; las cifras proceden de estudios concretos en condiciones concretas.

> **Lee las cifras como ejemplos, no como valores de diseño.** La resistencia, la rigidez y la vida a fatiga de una pieza impresa dependen de la orientación, la altura de capa, el relleno, la temperatura y la máquina. El mismo polímero puede dar resultados muy distintos.

| Material | Para qué sirve | Ejemplos publicados | Ojo con |
|---|---|---|---|
| **PLA** | Material rígido de referencia: mucha rigidez y fácil de imprimir. Órtesis externas y encajes. | Resistencia a tracción de unos 55 MPa en probetas impresas; E de unos 4 GPa en probetas macizas. | Rotura frágil. Límite de fatiga muy por debajo de la resistencia estática. Se deforma si se recuece sin apoyo. |
| **PETG** | Más dúctil que el PLA; cargas moderadas donde viene bien algo de flexibilidad. Carcasas de órtesis de muñeca y mano. | Resistencia a tracción de 33 a 41 MPa según la orientación; alargamiento a rotura del 6,5 % (PLA, 4,3 %). | Menos rígido que el PLA. La velocidad y la temperatura de impresión influyen en la resistencia a flexión. |
| **ABS** | Termoplástico técnico con menos rigidez. | Resistencia a tracción de 37 MPa con trayectorias optimizadas. | Anisotropía entre capas. El alisado con acetona reduce la rugosidad un 69 % aproximadamente, pero baja la tenacidad a fractura. |
| **TPU / TPE** | Interfaces flexibles y amortiguación; comodidad y contacto con la piel. | TPU 95A: imprimir a 220 °C en vez de 190 °C redujo los huecos y mejoró la resistencia. | Algunos TPE comerciales liberan aditivos citotóxicos. Capacidad de carga limitada. |
| **Poliamidas (PA)** | Tenaces y flexibles; mucho alargamiento (hasta el 74 %). | Módulo de flexión de 0,8 a 1,6 GPa. | Absorben humedad. Ventana de temperatura estrecha. Superficie rugosa si no se acaba. |
| **PEEK y PEI** | Polímeros de altas prestaciones para cargas exigentes. | PEEK: la resistencia entre capas sube de unos 21 a 103 MPa con prensado isostático en caliente. PEI: límite de fatiga de unos 392 N (10⁶ ciclos). | Necesitan control térmico al imprimir y, a menudo, posprocesado. El PEI es limitado para cargas altas. |
| **Composites de fibra de carbono** | Rigidez cercana a la de los metales. | PLA con fibra de carbono continua: 245 MPa de resistencia a tracción. Encajes de PA con fibra corta superaron un requisito de 3850 N. | Necesitan hardware y trayectorias específicas. No hay uso clínico descrito con fibra continua. |

## Tres ideas que valen para casi todos los materiales

- **Las capas son el punto débil.** La delaminación entre capas domina el fallo, así que conviene alinear las cargas principales con las capas y no cruzarlas.
- **Los ensayos estáticos no bastan.** Una pieza fuerte en un ensayo de tracción puede fallar mucho antes con cargas repetidas.
- **Anota tus parámetros.** Sin temperatura, velocidad, altura de capa, relleno y orientación, los resultados no se pueden comparar. La revisión propone un conjunto mínimo de datos que informar.

## Para dispositivos veterinarios

La mayoría de los estudios son de ortopedia humana. El trabajo veterinario es escaso, así que esta guía sirve para decidir qué ensayar, no para sustituir el ensayo del dispositivo que se va a usar.

Fuente: Rivada-Rodríguez H., Rodríguez J., Conde A. (2026). *Materials Today Communications* 57, 116294. [doi:10.1016/j.mtcomm.2026.116294](https://doi.org/10.1016/j.mtcomm.2026.116294)

---

*Texto de esta página: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Puedes reutilizarlo citando a Héctor Rivada Rodríguez. Los contenidos de terceros citados aquí conservan sus derechos.*
