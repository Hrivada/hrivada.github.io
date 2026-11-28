---
permalink: /es/recursos/notas/
title: "Notas"
author_profile: true
lang: es
description: "Notas breves que responden a preguntas prácticas sobre dispositivos ortopédicos impresos en 3D, basadas en la evidencia publicada. Primera nota: ¿PLA o PETG para una órtesis?"
alt_lang: en
alt_lang_url: /resources/notes/
---

Respuestas breves a preguntas prácticas, basadas en la evidencia publicada. Cada nota sale de la [revisión sistemática](https://doi.org/10.1016/j.mtcomm.2026.116294) en acceso abierto.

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

## ¿Por qué se rompen las piezas impresas entre capas?

**Respuesta corta:** porque la unión entre capas es la parte más débil de una pieza extruida, y las cargas que separan las capas la encuentran.

- La delaminación en el eje vertical de construcción (Z) es el modo de fallo dominante ante impactos y cargas repetidas en los termoplásticos habituales (PLA, ABS, PETG).
- Con cargas repetidas, el fallo empieza como pequeñas grietas en los huecos triangulares entre líneas contiguas de material, que concentran tensiones.
- La orientación importa: las piezas con las capas alineadas con la carga aguantan más que las que las tienen cruzadas. Los ensayos de torsión mostraron la misma tendencia.
- El posprocesado ayuda, pero tiene un precio. Recocer PLA a 80 °C durante 1 h mejoró la resistencia a fractura en torno a un 57 %, pero sin apoyo las piezas se deformaron mucho (un diámetro interior pasó de 79,6 a 42,3 mm); un lecho de arena compacta limitó la contracción a un 2 % aproximadamente. En PEEK, el prensado isostático en caliente subió la resistencia entre capas de unos 21 a 103 MPa.

**Para llevarte:** orienta la pieza para que las cargas principales vayan a lo largo de las capas, y trata el posprocesado como una decisión de diseño, no como un acabado.

## ¿Cuánto relleno hace falta?

**Respuesta corta:** más relleno sube mucho la resistencia y la vida a fatiga, pero cuesta tiempo y peso. Para piezas que soportan carga, la revisión apunta a rellenos altos.

- En PLA, subir el relleno del 40 al 100 % elevó la resistencia a flexión de 8,9 a 90,5 MPa. Del 25 al 100 %, la vida a fatiga pasó de unos 30 000 a más de 1,2 millones de ciclos.
- El número de paredes también cuenta: pasar de dos a cuatro paredes aumentó la rigidez a tracción en torno a un 15 %.
- El patrón influye: en un estudio, el relleno en panal de abeja superó al giroide a tracción y compresión.
- En encajes protésicos, una pared de 3 mm con relleno del 100 % mejoró la integridad en ensayos de laboratorio.
- Para órtesis ligeras, los patrones celulares (giroide, panal) son una opción si la carga es baja.

**Para llevarte:** elige el relleno según la carga y el fallo que puedas aceptar, no por costumbre. Son resultados de laboratorio en máquinas concretas.

## ¿Por qué no basta un ensayo de tracción?

**Respuesta corta:** una pieza fuerte en un tirón puede fallar pronto si se carga muchas veces.

- Los ensayos estáticos miden la carga que aguanta una pieza una vez. Caminar, correr o el uso diario son cargas repetidas, donde los polímeros impresos tienen un límite de resistencia muy por debajo de su resistencia estática.
- Los huecos y los límites entre capas concentran tensiones e inician grietas con cargas repetidas.
- Un dispositivo real recibe cargas combinadas (flexión, torsión, compresión), no el tirón simple de una probeta normalizada.
- Las normas tampoco están pensadas para piezas impresas y los valores cambian con el tamaño de la probeta, así que los resultados de una probeta pequeña no se extrapolan de forma lineal a un dispositivo completo.
- Incluso las dos normas de tracción habituales dan resultados cercanos para el mismo material (unos 51,5 frente a 52,7 MPa en una comparación), así que el método no es el problema principal; lo son la fatiga y las cargas multiaxiales.

**Para llevarte:** usa los ensayos estáticos para comparar materiales, y añade ensayos de fatiga y de componente antes de fiarte de un dispositivo.

## ¿Es buena idea el TPU para el contacto con la piel?

**Respuesta corta:** puede serlo, con cautelas sobre el producto exacto y el acabado.

- Los encajes flexibles en elastómeros termoplásticos tuvieron mejor aceptación en pacientes pediátricos que los de PLA, sobre todo por comodidad y menos irritación.
- En un estudio, el TPU mantuvo la viabilidad celular por encima del 70 % en un ensayo estándar de citotoxicidad (ISO 10993-5), igual que el PLA.
- El riesgo viene de los aditivos, no del polímero: un TPE comercial resultó citotóxico por la liberación de aditivos y colorantes. Para un contacto prolongado, elige materiales de grado médico certificados sin sustancias lixiviables.
- La temperatura de impresión cuenta: el TPU impreso a 190 °C tenía huecos y mala unión entre capas; a 220 °C, las propiedades se estabilizaron.
- Las superficies rugosas favorecen la colonización por microorganismos, así que el acabado importa.

**Para llevarte:** no des por hecho que un grado es seguro para la piel porque lo sea el polímero base. Comprueba el producto exacto e imprime a la temperatura adecuada.

## ¿Qué altura de capa debo usar?

**Respuesta corta:** la revisión sugiere en torno a 0,10–0,20 mm como equilibrio, pero hay una contrapartida.

- Las capas finas dan una superficie más lisa y mayor resistencia estática, pero multiplican las uniones entre capas, que son puntos de microgrietas. Un estudio halló menor tenacidad a fractura con 0,15 mm que con 0,40 mm.
- Las capas gruesas imprimen más rápido y gastan menos energía. En PEEK, pasar de 0,1 a 0,3 mm redujo la energía por pieza en torno a un 65 %, a costa de más porosidad y menor tenacidad.
- En piezas que soportan carga, la integridad estructural debe ir antes que el ahorro de tiempo o de energía.

**Para llevarte:** empieza por el punto medio y decide con un ensayo, no con una regla.

---

*Texto de esta página: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Puedes reutilizarlo citando a Héctor Rivada Rodríguez. Los contenidos de terceros citados aquí conservan sus derechos.*
