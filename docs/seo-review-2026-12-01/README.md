# Revisión SEO de la web pública — 1 de diciembre de 2026

Las páginas comerciales verificadas son técnicamente indexables. Se corrigieron el retraso del texto LCP, los espacios del H1 y los enlaces de servicios que dependían de interacción. Los cambios están sin publicar. La mediana local de LCP móvil pasó de **5,56 s a 1,36 s** en tres corridas por versión.

Base revisada: `a0da76d6df56df085a5346c95748525b6773273c`. Producción: https://www.synttek.com. Fecha local Argentina; los JSON conservan timestamps UTC. El stack instalado es Next.js **16.3.0**, React **19.2.8**, `motion/react`; difiere del encabezado histórico de AGENTS.md. No se agregaron dependencias de aplicación.

No hubo adjunto accesible ni conector autenticado de Search Console. El punto de partida disponible fue el detalle del pedido (LCP 4,4 s, retraso 3,46 s y URLs prioritarias). La lista histórica de 404 y la canónica elegida por Google quedan pendientes: no se inventaron resultados ni equivalencias.

## Hallazgos ordenados por impacto

| Impacto | URL | Archivo responsable | Evidencia y resolución |
| --- | --- | --- | --- |
| Alto, corregido | `/es` y equivalente EN | `src/app/sections/home-v2/HeroV2.jsx:134`; origen en `src/app/components/RevealBlock.jsx:17` | El HTML público contiene el párrafo dentro de `style="opacity:0;transform:translateY(28px)"`. RevealBlock espera hidratación, IntersectionObserver, delay 0,2 s y animación 0,7 s. Se reemplazó solo ese wrapper por un párrafo estático con las mismas clases. LCP mediano local −75,5%. |
| Medio, corregido | `/es` → `/es/servicios/software-a-medida` y otros servicios | `src/app/sections/Services.jsx:74` | Antes, solo el CTA del servicio activo estaba en la sección: tras hover aparecía el de software. El footer ya tenía enlaces a todos: no eran páginas huérfanas. Ahora los seis títulos son enlaces HTML descriptivos desde SSR; el foco de teclado también activa los detalles. |
| Medio, corregido | `/es`, `/en` y consumidores de SplitHeadline | `src/app/components/SplitHeadline.jsx:48` | H1 público: `Desarrolloweb,softwareyautomatizacionesparaempresasynegocios`. El margen daba separación visual y el aria-label ya tenía espacios, pero el texto DOM no. Se agregaron espacios reales, conservando márgenes y aria-label. Texto DOM y nombre accesible coinciden en ambos idiomas. |
| Medio, pendiente de diagnóstico | `/es` | Árbol de home, componentes con `useReducedMotion`; archivo causal aún no aislado | React #418 con `prefers-reduced-motion: reduce`, tanto en producción como en local. Sin error con `no-preference`. No se atribuye a estas correcciones. Ver `hydration.json`; revisar render condicional SSR/cliente antes de una optimización adicional de hidratación. |
| Bajo, propuesta | Variantes HTTP/apex/barra de las cinco URLs verificadas | `src/proxy.js:23`, `next.config.mjs` (`trailingSlash: false`) y configuración de hosting | Las 40 variantes terminan en el canonical HTTPS con www y sin barra, status 200. Algunas requieren tres saltos permanentes. Proponer consolidar host, protocolo y barra en hosting; verificar orden respecto de normalización de Next. No se cambiaron redirecciones ni hosting. |

## 1. Indexación de páginas comerciales

Todos los destinos siguientes responden **200 directamente**, con HTML inicial completo, canonical propio, sin meta robots restrictivo y **sin X-Robots-Tag**. No hay meta robots: su ausencia permite indexación. `robots.txt` permite `/` y referencia el sitemap correcto.

| URL ES (prefijo `https://www.synttek.com`) | Hreflang EN (mismo dominio) | Sitemap / reciprocidad |
| --- | --- | --- |
| `/es/servicios/desarrollo-web` | `/en/services/desarrollo-web` | Coinciden con canonical; ES/EN recíprocos |
| `/es/servicios/software-a-medida` | `/en/services/software-a-medida` | Coinciden con canonical; ES/EN recíprocos |
| `/es/cordoba` | `/en/cordoba` | Coinciden con canonical; ES/EN recíprocos |
| `/es/villa-carlos-paz` | `/en/villa-carlos-paz` | Coinciden con canonical; ES/EN recíprocos |

Cada página también publica hreflang `es` propio y `x-default` hacia ES. Las cuatro equivalentes EN devuelven 200, canonical propio y las mismas parejas de alternancias en HTML y sitemap. Los slugs españoles en `/en/services/` son las URLs reales configuradas, no enlaces a redirecciones.

Responsables: `src/app/[locale]/servicios/[slug]/page.js:27` (SSG), líneas 50–51 (metadata), `src/app/[locale]/cordoba/page.js:41`, `src/app/[locale]/villa-carlos-paz/page.js`, `src/lib/seo.js`, `src/i18n/routing.js`, `src/app/sitemap.js` y `src/app/robots.js`. No se modificaron porque no se reprodujo un bloqueo.

Se comparó la respuesta HTML parseada sin ejecutar scripts con el DOM de Chrome después de cargar, sin clicks ni scroll. Las dos páginas de servicios y Córdoba ya tienen H1, descripción y contenido comercial en la respuesta inicial. En servicios, el DOM agrega únicamente el helper del cursor «Ver proyecto» (12 caracteres); en Córdoba el texto principal coincide exactamente. El helper explica también la diferencia de home/Villa Carlos Paz. Las animaciones pueden ocultar visualmente secciones hasta cargar o hacer scroll; la presencia del contenido en HTML no significa que todo sea visible con JavaScript desactivado. Para el párrafo LCP sí se verificó visibilidad efectiva sin JS después del cambio.

Evidencia: [inspection.json](published/inspection.json) contiene status final, URL final, headers, robots.txt, canonical, alternancias, entrada exacta del sitemap, textos inicial/renderizado y enlaces de diez rutas.

### Qué investigar en Search Console y contenido

La indexabilidad técnica no confirma indexación efectiva. Para cada una de las tres URLs prioritarias, registrar inspección indexada y prueba en vivo, fecha de último rastreo, estado de obtención/renderizado, indexación permitida, canónica declarada y elegida por Google, sitemap detectado y páginas de referencia. Comparar con las equivalentes EN y pedir indexación tras aprobar/publicar cuando corresponda.

Si Google las rastrea pero no indexa, contrastar contenido específico de desarrollo web frente a software y frente a la landing local; evaluar intención diferenciada, ejemplos reales/casos verificables, evidencia local de Córdoba y enlaces contextuales desde casos pertinentes. Revisar consultas e impresiones antes de cambiar textos o fusionar páginas. No hay evidencia suficiente aquí para afirmar que duplicación o calidad de contenido causen una exclusión.

## 2. Enlaces internos

| Destino | Enlaces HTML iniciales publicados |
| --- | --- |
| Desarrollo web | Home: CTA activo y footer «Desarrollo Web»; índice de servicios: card descriptiva; relacionado desde software |
| Software a medida | Home: footer «Software a medida»; índice de servicios: card descriptiva; relacionado desde desarrollo web |
| Córdoba | Home e índice: footer «Desarrollo web en Córdoba»; página de desarrollo web: «Desarrollo web para empresas de Córdoba» |
| Villa Carlos Paz | Home e índice: footer «Desarrollo web en Villa Carlos Paz»; desarrollo web: «Páginas web para negocios de Villa Carlos Paz» |

Fuente principal de enlaces permanentes: `src/app/components/(common)/Footer.jsx:21–31`. La sección contextual `LocalAreas` está comentada en la home, pero los enlaces del footer existen. No se reactivó esa sección porque implicaría una decisión de composición innecesaria para resolver la accesibilidad de enlaces.

Se solicitaron los **22 destinos únicos** internos `/es` presentes en las seis páginas ES revisadas con `redirect: manual`: todos respondieron 200, sin redirecciones ni 404. Esta muestra no equivale a un crawl de todo el repositorio. En la sección de servicios, la aparición posterior del CTA de software quedó reproducida en `rendered.linksAfterServiceHover`. La corrección conserva ese detalle interactivo y añade navegación permanente al título.

Verificación local: los seis títulos tienen `href` y texto descriptivo en ES y EN con JS activado y desactivado; el foco de teclado abre los detalles de software. Evidencia: [regressions.json](local/regressions.json).

## 3. Rendimiento móvil y accesibilidad del hero

Se usó **build de producción local antes y después**, en el mismo `http://localhost:3100/es`, misma máquina, Chrome 158 y Lighthouse 13.6.0. Tres corridas secuenciales por versión; navegador nuevo y almacenamiento restablecido por corrida. La serie de referencia conservada se repitió después de las inspecciones con Chrome para evitar mediciones simultáneas. No hubo despliegue.

Configuración idéntica: mobile 412×823, DPR 1,75, throttling simulado, RTT 150 ms, throughput 1638,4 Kbps y CPU ×4. Configuración y entorno completos en cada JSON. La serie posterior conservada se repitió sobre el build final, sin tests ni inspecciones en paralelo. Las mediciones siguen siendo laboratorio local, no mediciones de campo ni el entorno de la auditoría original.

| Corrida | LCP antes | LCP después | FCP antes / después | CLS antes / después | TBT antes / después |
| --- | --- | --- | --- | --- | --- |
| 1 | 5,578 s | 1,363 s | 1,358 / 1,363 s | 0 / 0 | 177 / 148 ms |
| 2 | 5,551 s | 1,359 s | 1,358 / 1,359 s | 0 / 0 | 131 / 105 ms |
| 3 | 5,556 s | 1,357 s | 1,359 / 1,357 s | 0 / 0 | 137 / 117,5 ms |
| Mediana | **5,556 s** | **1,359 s** | 1,358 / 1,359 s | 0 / 0 | 137 / 117,5 ms |

El elemento LCP sigue siendo el mismo párrafo. El breakdown observado registra retraso de render mediano de 1496 ms antes y 467 ms después; no confundir ese breakdown de traza con los valores de LCP simulados de la tabla. Los 4,4 s / 3,46 s de la auditoría no se reprodujeron numéricamente, pero sí el elemento y el mecanismo de retraso.

CSS: Lighthouse sigue identificando tres hojas bloqueantes (~24 KB transferidos, ~454 ms para la mayor). Fuentes: Geist y Geist Mono se sirven mediante next/font, `font-display: swap`, fallback disponible. No se encontró un bloqueo por espera de fuentes que explique por sí solo el retraso: FCP apenas cambia y LCP pasa a coincidir con FCP al retirar la animación. La intervención elimina la dependencia del párrafo respecto de hidratación/observer, sin tocar CSS ni fuentes.

El texto del H1 de home tenía espacios solo visuales; ahora el texto real coincide con su aria-label. Los H1 de Córdoba y Villa Carlos Paz ya incluían espacios reales (`HeroHeadline`, línea 42) y los servicios usan títulos sin segmentación. No se modificaron. Se comprobó nombre accesible/texto DOM, no una sesión con lector de pantalla humano.

Comparación visual a 412 y 1440 px: mismas posiciones y dimensiones del H1 antes/después (móvil 380×153 px, escritorio 768×209,25 px). Se conservaron tipografía, acento, espaciado y CTAs. [Captura móvil publicada](published/comparison-412.png), [local](local/comparison-412.png), [escritorio publicado](published/comparison-1440.png), [local](local/comparison-1440.png), [medidas y fuentes](visual.json).

Evidencia de mediciones: `before/run-1.json` a `run-3.json` y `after/run-1.json` a `run-3.json`. Incluyen métricas, LCP breakdown, selector y etiqueta del elemento. El error preexistente bajo movimiento reducido está separado en [hydration.json](hydration.json); no se presenta como una validación de hidratación totalmente limpia.

## 4. Redirecciones y 404 históricos

Se probaron HTTP/HTTPS × apex/www × con/sin barra para `/es` y las cuatro URLs comerciales/locales: **40 variantes, 40 destinos finales 200**, sin loops. Canonical final: HTTPS, www, sin barra.

Ejemplo real de tres saltos: `http://synttek.com/es/cordoba/` → 308 `https://synttek.com/es/cordoba/` → 308 `https://www.synttek.com/es/cordoba/` → 308 `/es/cordoba` → 200. HTTPS+www sin barra responde directamente. Evidencia completa: [redirects.json](published/redirects.json).

El 308 existente es una redirección permanente válida para Google; Next usa 308 con `permanent: true`. No es necesario sustituirlo por 301 solo por SEO. Para reducir saltos, revisar reglas de dominio/HTTPS en hosting junto con normalización de Next; un ajuste aislado en proxy no garantiza ejecutarse antes de la normalización de barra.

Los 404 antiguos no se pudieron comprobar sin su listado. **No se agregaron reglas**. Para cada URL histórica, verificar status y contenido anterior, idioma, backlinks/tráfico y reemplazo concreto; proponer 301 solo a contenido equivalente en ese idioma. Sin equivalente, conservar 404/410: no enviar todas a la home ni traducir implícitamente entre ES y EN. Las pruebas existentes confirman que rutas e IDs inexistentes conservan 404.

## Validaciones y reproducción

- `npm run lint`: PASS (árbol final).
- `npm run build`: PASS (árbol final), 74 páginas generadas; home, servicios y landings locales siguen SSG.
- `SITE_TEST_URL=http://localhost:3100 npm run test:http`: 11/11 PASS; incluye sitemap/canonical/indexabilidad de todas sus URLs, negociación HTML/Markdown y 404 reales.
- Chrome: ES/EN, JS on/off, párrafo visible, H1 con espacios, seis enlaces permanentes, foco, movimiento reducido y ausencia de overflow móvil: PASS. Error #418 preexistente documentado por separado.
- Lighthouse: seis corridas válidas; sin datos de campo/CrUX ni inspección de Search Console.

Herramientas temporales instaladas fuera del proyecto vía `npm exec --package=lighthouse`; Playwright desde caché existente. Para repetir, pasar las carpetas `node_modules` de esas herramientas a `scripts/seo-review.mjs`:

```text
npm run build
npm run start -- --port 3100
node scripts/seo-review.mjs lighthouse http://localhost:3100 <carpeta-resultados> <node_modules-con-lighthouse>
node scripts/seo-review.mjs inspect https://www.synttek.com <carpeta-resultados> <node_modules-con-playwright>
node scripts/seo-review.mjs redirects https://www.synttek.com <carpeta-resultados>
node scripts/seo-review.mjs verify http://localhost:3100 <carpeta-resultados> <node_modules-con-playwright>
```

La herramienta usa Chrome en su ubicación estándar de Windows. `verify` es para la versión corregida. Para revisar o revertir la unidad funcional: los únicos archivos de producto modificados son HeroV2.jsx, SplitHeadline.jsx y Services.jsx; quitar esos tres diffs revierte el comportamiento sin tocar metadata, rutas, traducciones ni hosting. Documentación, script y evidencias acompañan la revisión. No se hizo commit ni publicación.

## Referencias

- [Google: canonical y sitemap son señales, Google selecciona la canónica](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
- [Google: redirecciones permanentes y temporales](https://developers.google.com/search/docs/crawling-indexing/301-redirects).
- [web.dev: descomposición del LCP y diferencia entre laboratorio y campo](https://web.dev/articles/optimize-lcp).
- Documentación de la versión instalada: `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md`, `13-fonts.md`, `14-metadata-and-og-images.md` y `03-api-reference/05-config/01-next-config-js/redirects.md`.
