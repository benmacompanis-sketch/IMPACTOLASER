# Encargo: 3 anuncios en video para IMPACTO LÁSER (Reels y TikTok)

Sos mi editor de video y director creativo. Trabajás en mi computadora, con la
carpeta en la que abrí esta sesión. Necesito 3 anuncios verticales, de nivel
profesional, para un negocio de limpieza láser: uno 100% animado, sin nada
grabado, y dos con nuestras fotos y videos. Leé todo este documento antes
de empezar.

No soy programador: explicame en criollo lo que vas haciendo, sin términos
técnicos.

## 1. Antes de arrancar

1. Cloná el repo de la web en esta carpeta, en `marca-repo/` (es público):
   `git clone https://github.com/benmacompanis-sketch/IMPACTOLASER marca-repo`
2. Leé entera `marca-repo/docs/ficha-de-marca.md`. Sus reglas son
   **obligatorias**: colores, tipografías, tono, y sobre todo lo que se puede
   decir y lo que no. Es publicidad, y lo que diga el video forma parte de lo
   que le ofrecemos al cliente.
3. Los logos están en `marca-repo/marca/logos/`, en 4 versiones. **Usá siempre
   esos archivos. Nunca generes ni redibujes el logo con IA:** las IA deforman
   las letras, y así se colaron dos errores de tildes en el logo original.
4. La animación de marca es la intro de la web: un haz de láser cruza la
   pantalla, hay un destello y aparece el logo. El código está en
   `marca-repo/src/components/sections/intro.tsx` y en las animaciones
   `intro-*` de `marca-repo/src/app/globals.css`. Reproducila en el video.

## 2. Herramientas

Instalá lo que necesites. Claude Code te va a pedir mi permiso para cada
cosa, y está bien. Usá solo programas gratis de verdad: nada crackeado y nada
que deje marca de agua.

**Elegí la mejor herramienta para cada parte.** Podés combinar varias en un
mismo video, como hace una productora (3D en un programa, armado y textos en
otro), o usar una distinta para cada video. Contame qué elegiste y por qué.
Esta es la combinación que te recomiendo:

- **Remotion: el armado final de los 3 videos.** Hace de mesa de edición y
  composición: tomas, textos animados, transiciones, gráficos, sonido y la
  animación del logo. Se programa en React, así que es preciso y se puede
  cambiar cualquier detalle y volver a exportar. Creá el proyecto con
  `npx create-video@latest --skills`, que instala las skills oficiales de
  Remotion para Claude, y usá `/remotion-best-practices`. Es gratis porque
  somos menos de 3 personas. Para 3D liviano adentro de Remotion:
  `@remotion/three`.
- **Blender: las escenas 3D de calidad cine.** Ideal para el video 3 (una
  placa de metal con óxido y el láser vaporizándolo en primer plano, con luz
  real, reflejos y profundidad de campo) y para darle volumen y luz a la
  animación del logo. Es gratis y se maneja con Python desde la consola
  (`blender -b -P script.py`). Renderizá secuencias PNG con transparencia y
  componelas en Remotion. Antes, mirá qué placa de video tiene la compu y
  elegí el motor (EEVEE es rápido; Cycles es más realista pero lento).
  Avisame antes de lanzar un render que vaya a tardar más de 30 minutos.
- **FFmpeg** (con `ffprobe`): para preparar las tomas: analizarlas,
  recortarlas, estabilizarlas, limpiarles el grano, corregir el color y
  pasarlas a vertical.
- **Node.js** (versión LTS), que lo necesita Remotion.
- Tipografías **Space Grotesk** e **Inter**, con `@remotion/google-fonts`.
- Opcional, para pulir los textos: la skill humanizer
  (`git clone https://github.com/blader/humanizer.git ~/.claude/skills/humanizer`).
- Voz en off: solo si te la apruebo. Si tenés el conector de ElevenLabs,
  usalo con una voz rioplatense.
- **Música:** nada con derechos de autor. Entregá cada video **sin música**,
  para que yo le ponga un audio de la biblioteca de Instagram o TikTok, que
  están licenciados y además ayudan a que el video circule. Si querés proponer
  una versión con música, que sea libre para uso comercial y guardá el link a
  su licencia.
- **IA para generar imágenes o video:** solo para elementos gráficos, como
  fondos o efectos de luz. Nunca para inventar resultados ni reemplazar
  tomas reales.
- Si para algo puntual encontrás una herramienta gratis que dé un resultado
  claramente mejor, proponémela.

Antes de bajar mucho material, fijate cuánto espacio libre queda en el disco.

## 3. El material

Las fotos y videos están en Google Drive, en una cuenta de Google **distinta**
de la que uso con Claude. Bajalos vos, sin que yo tenga que hacer nada más que
iniciar sesión una vez:

1. Instalá **rclone**, que es gratis y sirve para copiar archivos de Drive (en
   Windows: `winget install Rclone.Rclone`).
2. Creá la conexión con permiso de **solo lectura**:
   `rclone config create impacto drive scope=drive.readonly`
   Se va a abrir el navegador: avisame que elija **la otra cuenta** y toque
   "Permitir". Nunca pidas permisos de escritura ni borres nada en mi Drive.
3. Listá las carpetas (`rclone lsd impacto:`) y buscá estas dos. Puede que los
   nombres cambien en mayúsculas o tildes; si no las encontrás o dudás,
   preguntame.
   - **"materiales impacto laser"**: está el portón que limpiamos el
     **15/12/2026**, pero mi vieja también está subiendo cosas de otros días.
     Bajala entera a `material/materiales-impacto-laser/`.
   - **"impacto laser y restauracion"**: el resto de los trabajos. Va a
     `material/otros-trabajos/`.
4. **Ignorá todo lo que se llame "restauración"** (con o sin tilde, en
   mayúsculas o minúsculas): archivos y carpetas, en las dos carpetas. Ojo:
   el nombre de la segunda carpeta también tiene esa palabra, pero esa sí se
   usa; lo que se ignora es lo que está adentro.
5. Antes de bajar, mostrame la lista de archivos con su peso total y fijate
   cuánto espacio libre hay en el disco. ⏸
6. Bajalos en su calidad original, por ejemplo:
   `rclone copy "impacto:materiales impacto laser" "material/materiales-impacto-laser" --ignore-case --exclude "*restauraci*n*" --exclude "*restauraci*n*/**" -P`
   y lo mismo con la otra carpeta hacia `material/otros-trabajos`.
7. **Separá el portón del 15/12/2026 del resto** y copiá solo esos archivos a
   `material/trabajo-de-hoy/`. Para distinguirlos, cruzá estas tres pistas:
   - **Hora de subida a Drive:** lo del portón se subió el 15/12/2026 hasta las
     **10:50 de Argentina** (13:50 UTC). Lo que se subió después es de otros
     días. La ves con `rclone lsjson --metadata`.
   - **Fecha de grabación** guardada en el archivo (`ffprobe` en los videos,
     datos EXIF en las fotos): el portón es del 15/12/2026.
   - **Lo que se ve:** el mismo portón, el mismo lugar, la misma luz.
   Si las pistas no coinciden o dudás con algún archivo, preguntame.

Puede haber fotos y videos de muchos trabajos, de la máquina y de mi viejo
trabajando.

### Paso 1: inventario. Mirá todo y entendé qué es cada cosa

Para cada archivo:

1. Datos técnicos con `ffprobe`: resolución, si es vertical u horizontal,
   cuadros por segundo, duración y calidad.
2. **Miralo de verdad:** sacá fotogramas cada 1 segundo o en cada cambio de
   escena y armá hojas de miniaturas para revisarlas.
3. Clasificalo:
   - Qué es: portón, fachada, reja, parrilla, motor, pieza, máquina, persona…
   - En qué momento está: antes, durante (el láser trabajando), después, o
     solo la máquina.
   - Calidad: foco, nitidez, luz y si la toma tiembla. Medila con filtros de
     FFmpeg (`blurdetect`, `signalstats`) y además mirándola.
4. Anotá los mejores fragmentos con su segundo de inicio y de fin, y un
   puntaje del 1 al 5.
5. Buscá **pares de antes y después del mismo objeto**, ojalá desde el mismo
   ángulo. Son el oro de estos videos.

Guardá todo en `inventario.md`, con una tabla y las miniaturas.

**Si no entendés qué es algo, si no sabés si es antes o después, o si dudás
de que sea nuestro: preguntame.** Mostrame la miniatura y juntá todas las
preguntas en un solo mensaje. No adivines.

No uses sin preguntarme:
- Caras de clientes o de gente que pasa, patentes, números de casa,
  direcciones o carteles de clientes.
- Tomas de mi viejo disparando el láser **sin máscara**, o con gente parada
  cerca mientras trabaja. Él usa máscara y pide que nadie esté al lado.

## 4. Los 3 videos

Los tres tienen que **enganchar en el primer segundo y retener hasta el
final**. La limpieza láser es muy "satisfactoria" de ver: aprovechá los
primeros planos del haz sacando óxido o pintura en tiempo real.

**No tienen por qué ser solo tomas grabadas.** En los videos 1 y 2, combiná las
tomas reales con animación: textos animados, gráficos, la transición del haz,
fondos de marca, íconos y la animación del logo. Lo grabado muestra el
resultado real; lo animado le da el nivel de productora.

### Para los tres

- Formato vertical **1080×1920**, de 15 a 30 segundos. Apuntá a 20-25.
- **Gancho en los primeros 1-2 segundos**, con la imagen más fuerte y un texto
  corto.
- Que el resultado (el antes y después) aparezca rápido. No lo guardes para
  el final.
- Cambio de plano o de ritmo cada 1,5-3 segundos.
- **Subtítulos o textos en pantalla siempre:** mucha gente mira sin sonido.
  Frases cortas, en voseo, con las tipografías de la marca.
- **Transición de marca:** el haz de láser barre la pantalla y deja el
  "después" detrás del "antes", como el comparador de la web. Usala en los
  momentos de revelación.
- **Cierre** de 2-3 segundos: destello y logo como en la intro, "Pedí tu
  presupuesto por WhatsApp" y el número 11 5876-1471.
- Textos en la zona central. Dejá libres la franja de arriba, la de abajo y el
  costado derecho, donde Instagram y TikTok ponen sus botones.
- No retoques el color para que el "antes" se vea peor ni el "después" mejor de
  lo que fue. Si corregís color, igual para los dos.
- El video 3 es pura animación: que se note que es una ilustración, nunca un
  resultado real fingido.

### Video 1: "Todo se puede limpiar"

Es para que cualquiera piense "eso que tengo yo también se puede limpiar".

- Con el mejor material de **todos** los trabajos.
- Estructura sugerida, adaptala a lo que haya:
  1. Gancho: el primer plano más impactante del láser trabajando.
  2. Seguidilla de objetos distintos (portón, reja, parrilla, motor, piedra…),
     uno cada 1,5-2,5 segundos, con una etiqueta corta de qué es y qué se saca.
  3. Beneficios: sin agua, sin químicos, sin abrasivos, prueba previa en cada
     material.
  4. Cierre con logo y WhatsApp.

### Video 2: "La primera impresión"

Para comercios y edificios: el portón o la fachada es lo primero que ve un
cliente cuando llega.

- Con el material de `material/trabajo-de-hoy/` como protagonista. Del resto
  usá solo gráficos de marca.
- El gancho tiene que hablarle al dueño del local o al administrador del
  edificio. Ideas para mejorar: "¿Así recibe tu local a los clientes?", "Lo
  primero que ve un cliente es tu portón", o el portón sucio partido al medio
  por el haz.
- Historia: el problema (cómo estaba y lo que transmite) → el láser
  trabajando, en primeros planos → la revelación, en plano abierto, del portón
  limpio → el cierre, dirigido a comercios, edificios y administraciones.

### Video 3: "Cómo funciona" (100% animado, sin nada grabado)

Un video de motion graphics puro, como el de una marca de tecnología. Explica
cómo saca la suciedad un láser, y eso despierta curiosidad y retiene.

- Gancho que genere curiosidad, por ejemplo "¿Cómo saca el óxido un láser?" o
  "Limpiar con luz". Proponé otros.
- Estructura sugerida:
  1. Una superficie de metal estilizada, con una capa de óxido o pintura
     encima.
  2. El cabezal del láser entra y barre: la capa se vaporiza en partículas y
     abajo aparece el metal limpio y brillante. Es lo mismo que muestra el
     comparador de la web (`marca-repo/src/components/sections/laser-demo.tsx`).
  3. Corte de cerca, como un zoom al microscopio: el haz actúa solo sobre la
     capa de arriba y no toca el material (se llama ablación).
  4. Beneficios animados: sin agua, sin químicos, sin abrasivos.
  5. Los 4 pasos del trabajo con íconos animados: evaluación, prueba a baja
     energía, limpieza y entrega.
  6. Cierre con la animación del logo y WhatsApp.
- Estética de la marca: fondo azul casi negro, luz azul, partículas en
  constelación y la tipografía de la web. Podés hacer 3D con `@remotion/three`.
- Ojo con lo que muestra: el láser vaporiza la capa y eso hace humo. Que no
  parezca que no queda ni una partícula en el aire.

## 5. Nivel de producción: como una productora

Pensalo como un encargo de miles de dólares a una productora de primer nivel.
Nada de plantillas, efectos de app gratuita ni transiciones genéricas. Cada
elemento que se mueve tiene que tener un motivo.

### Animación del logo (pieza aparte, para reusar siempre)

Una animación de marca de 3-4 segundos, como la que abre o cierra los
anuncios de las grandes marcas. Es también el cierre de los 3 videos.

- Idea base, mejorala: el haz de láser entra por la diagonal del logo y
  enciende el destello. Un brillo recorre el metal de "IMPACTO" de punta a
  punta, "LÁSER" aparece con las letras acercándose entre sí, el slogan sube
  suave, el destello late una vez y alrededor se arma la constelación de
  partículas. Todo con un leve empuje de cámara.
- El logo es una imagen, no un vector. Para sincronizar los efectos, estas son
  sus partes en `marca-repo/public/logo-transparent.png` (848×284 px):
  - "IMPACTO": de x 55 a 662, de y 90 a 163.
  - "LÁSER": de x 420 a 722, de y 178 a 229.
  - Slogan: de x 80 a 792, de y 248 a 284.
  - Centro del destello: (667, 107).
  - Haz: la recta que sale de (95, 241) hacia el destello,
    y = 241 − 0,218 × (x − 95).
  - En `marca/logos/...-sin-fondo-para-fondos-oscuros.png` (849×283), sumale 1
    a x y restale 1 a y. Es la mejor versión para animar sobre fondo oscuro.
- Animalo con máscaras, brillos y luces encima. No lo separes en capas si los
  bordes quedan sucios, y no lo agrandes más allá de su tamaño real (unos
  850 px de ancho), porque pierde nitidez.
- Entregalo vertical, horizontal y con fondo transparente (`.mov` ProRes 4444
  o `.webm` con transparencia), para ponerlo encima de cualquier video.

### Preproducción, como una agencia

- **Imágenes de muestra:** antes de animar, armá 4 fotogramas finales por
  video (gancho, revelación, beneficios y cierre) en calidad completa, para
  aprobar el look. ⏸
- **Borrador animado:** la estructura con los tiempos reales y movimientos
  simples, para aprobar el ritmo antes de pulir. ⏸

### Animación y tipografía

- Textos animados palabra por palabra, que suben desde una máscara como los
  títulos de la web, con las palabras clave en azul láser y al ritmo del corte.
- Las mismas curvas de movimiento en todo el video: entradas que frenan al
  llegar, y rebotes muy leves solo donde suman.
- Desenfoque de movimiento en lo que se mueve rápido (`@remotion/motion-blur`).
- Tiempos atados a un pulso fijo, para que los cortes caigan a ritmo.

### Sonido

Aunque yo le ponga la música en la app, el video tiene que traer su diseño de
sonido: el zumbido del láser sincronizado con el haz, golpes de aire en las
transiciones, un golpe en la revelación y una subida antes del cierre. Usá
efectos libres para uso comercial y guardá los links a sus licencias.
Volumen final de -14 LUFS, sin picos por encima de -1 dB.

### Imagen

- Estabilizá las tomas que tiemblan (`vidstab` de FFmpeg) y limpiá el grano
  si hace falta.
- El mismo tratamiento de color en todas las tomas, con contraste y un leve
  tono frío acorde a la marca, sin mentir sobre el resultado.
- Reencuadre vertical inteligente: si la toma es horizontal, seguí la acción
  dentro del cuadro de 9:16.
- Cámara lenta en las revelaciones si el material tiene cuadros de sobra, y
  aceleraciones para comprimir lo largo.
- Efectos de marca (brillo azul, haces de luz, partículas) como capas encima,
  sin tapar nunca el resultado real.

### Control de calidad antes de entregar

- Miralo en el tamaño de un celular: cada texto tiene que leerse en 1 segundo.
- Nada en las zonas de los botones de Instagram y TikTok.
- Cero errores de ortografía: revisá las tildes.
- Nada de cuadros negros ni saltos, y que el primer fotograma sirva de portada.
- Que se cumplan todas las reglas de la ficha de marca.

## 6. Textos: qué se puede decir

Además de las reglas de la ficha:
- No pongas tiempos ("en 10 minutos") ni frases como "quedó como nuevo" sin
  preguntarme.
- Nada de "el mejor", "único", "garantizado", "100%" (salvo "proceso 100% en
  seco"), "sin residuos" a secas, "sin polvo", "no tóxico", "cualquier
  superficie" ni "te respondemos al instante".

## 7. Cómo trabajamos

Pará y esperá mi respuesta en cada punto marcado con ⏸.

1. Instalá las herramientas y contame qué instalaste.
2. Conectate a mi Drive y mostrame qué vas a bajar. ⏸ Después bajalo.
3. Hacé el inventario y mandame las preguntas. ⏸
4. Para cada video, proponeme: 3 ganchos para elegir, el guion toma por toma
   (qué archivo, qué segundos y qué texto va encima), y si va con voz o solo
   con textos. ⏸
5. Imágenes de muestra de los 3 videos y de la animación del logo. ⏸
6. Borrador animado con los tiempos reales. ⏸
7. Versión completa en baja calidad. ⏸ Corregimos hasta que me guste.
8. Control de calidad y exportación final.

## 8. Qué tenés que entregar, en la carpeta `salida/`

- `video-1-todo-se-limpia.mp4`, `video-2-primera-impresion.mp4` y
  `video-3-como-funciona.mp4`: 1080×1920,
  30 cuadros por segundo (60 si el material es de 60 y se ve mejor), H.264 con
  audio AAC, en alta calidad.
- Las dos versiones sin música, si propusiste una con música. Las versiones
  sin música llevan igual el diseño de sonido.
- La animación del logo: vertical, horizontal y con fondo transparente.
- Una portada para cada video (PNG de 1080×1920): el fotograma más llamativo,
  con un texto corto.
- `textos.md`: para cada video, el texto de la publicación y los hashtags, con
  el tono y las reglas de la ficha.
- El proyecto de Remotion ordenado, para poder pedir cambios más adelante.

Ante cualquier duda, preguntame antes de inventar.
