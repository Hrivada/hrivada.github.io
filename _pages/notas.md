---
permalink: /es/recursos/notas/
title: "Notas"
author_profile: true
lang: es
description: "Notas breves que responden a preguntas prácticas sobre dispositivos ortopédicos impresos en 3D, basadas en la evidencia publicada. Primera nota: ¿PLA o PETG para una órtesis?"
alt_lang: en
alt_lang_url: /resources/notes/
---

Respuestas breves a preguntas prácticas, basadas en la evidencia publicada.

## ¿PLA o PETG para una órtesis?

**Respuesta corta:** depende del fallo que puedas tolerar. El PLA es más rígido y más fuerte en un ensayo estático, pero rompe de forma frágil; el PETG cede más y falla con más suavidad.

**Qué dice la revisión**

- En una comparación directa de probetas impresas, el PLA alcanzó unos 55 MPa de resistencia a tracción frente a 33–41 MPa del PETG (según la orientación), así que el PLA es más rígido y más fuerte.
- El PETG es más dúctil: alargamiento a rotura del 6,5 % frente al 4,3 % del PLA, y un módulo efectivo menor (unos 1,2 GPa), lo que permite más flexión elástica bajo carga.
- Una órtesis de muñeca y mano impresa en PETG se ensayó y se simuló por elementos finitos, y el método sirvió para predecir su comportamiento.
- La fatiga del PLA preocupa: el límite de resistencia con cargas repetidas queda muy por debajo de su resistencia estática. En un dispositivo de uso diario importan más las cargas repetidas que un ensayo de tracción.

**Cómo decidir**

1. ¿El dispositivo soporta una carga grande puntual o muchas pequeñas? Si son muchas repeticiones, ensaya la fatiga; no te fíes de un número estático.
2. ¿Algo de flexibilidad es una ventaja (comodidad, ajuste) o un problema (pérdida de apoyo)?
3. ¿Puedes imprimir con las capas alineadas con la carga principal? Eso pesa más que la elección del polímero.

**Precaución.** La mayoría de estos estudios son de dispositivos humanos, con máquinas y ajustes concretos. Ensaya la pieza real antes de usarla y anota los parámetros de impresión para poder comparar resultados.

Fuente: [revisión sistemática](https://doi.org/10.1016/j.mtcomm.2026.116294) (acceso abierto). Más en la [guía de materiales](/es/recursos/materiales/).
