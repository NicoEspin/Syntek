# Medios de casos de estudio — 3 de diciembre de 2026

Las páginas de proyectos recuperan sus imágenes y videos disponibles. Los casos de Cari Turismo, Constructora SaaS y A Carlos Paz usan una narrativa con medios completos; las demás páginas web comparten la nueva galería. Branding y redes conservan sus composiciones existentes.

## Revisión

- `npm run lint`: PASS. ESLint de los componentes modificados después de los últimos ajustes: PASS.
- `npm run build`: PASS; 74 páginas generadas, proyectos ES/EN estáticos.
- Navegador Chrome: 24 páginas de proyectos, ambos idiomas, sin errores de JavaScript ni desbordamiento a 390 px. Todos los archivos referenciados existen.
- Galerías: cantidad completa, apertura, flechas del teclado, Escape, foco dentro del diálogo y devolución de foco: PASS.
- Videos: siete archivos decodificados; reproducción y pausa verificadas en Constructora. Reproducción automática silenciada, sin controles, en loop y con `playsInline`. `preload="metadata"`; el autoplay puede iniciar la descarga del video completo.
- Capturas de cuatro proyectos en escritorio y móvil; revisión con movimiento reducido y revisión de la galería con movimiento normal. Las transiciones nuevas usan transform/opacity y respetan movimiento reducido.

## Performance report

| Área | Resultado y límites |
| --- | --- |
| Skills | redesign-existing-projects, design-taste-frontend, frontend-design, ui-ux-pro-max, vercel-react-best-practices, web-design-guidelines; referencias de framer-motion-animator y high-end-visual-design; work-unit-commits y cognitive-doc-design para organización/revisión. |
| Archivos | `CaseStudyDetail.jsx`, `templates/DefaultProjectDetail.jsx`, `ProjectFilm.jsx`, `ProjectMediaGallery.jsx`, `globals.css`, `src/data/projects.js`, `messages/es.json`, `messages/en.json`. |
| Riesgo | Bajo en lógica; más medios visibles implican más imágenes descargadas durante el scroll. No se agregaron dependencias. |
| LCP | Hero con `loading="eager"` y `fetchPriority="high"`; laboratorio móvil final 4,64 s. Sigue fuera del objetivo de 2,5 s y requiere una investigación específica antes de afirmar una mejora de campo. |
| INP | Sin medición de campo. TBT de laboratorio 115 ms; no equivale a INP. Sin listeners de scroll nuevos. |
| CLS | 0 en Lighthouse; imágenes y video reservan espacio. |
| Bundle | Nuevo componente de galería pequeño con React y diálogo nativo; sin librerías nuevas. No se midió el delta de bundle. |
| Hydration | Los casos mantienen su componente principal de servidor. Estado limitado a la galería; imágenes ampliadas se montan al abrir. La plantilla general conserva su arquitectura cliente previa. |
| Caching | Las rutas de proyectos siguen siendo estáticas; imágenes con `next/image`. |
| Lighthouse | Constructora, producción local, emulación móvil: rendimiento 83/100, accesibilidad 96/100. Una corrida final, sin datos CrUX. Ver `lighthouse.json`. |
| Observaciones | Persisten avisos de contraste/nombre accesible en el footer compartido. Se corrigieron los labels de contraste insuficiente dentro del caso. No se publicaron los cambios. |

## Dirección visual y referencias

Se adopta un ritmo editorial: película amplia, explicación de la solución, una captura protagonista y dos detalles desfasados con pies explicativos. El negro y el lima pertenecen a Synttek; los colores de cada cliente quedan dentro de sus propios materiales. Cada pie describe lo visible en la captura en español e inglés.

- [Instrument — caso Oura](https://www.instrument.com/work/oura-smart-ring): integración de relato, interfaces y decisiones. La página documenta sus premios Awwwards de 2025.
- [Awwwards — Locomotive](https://www.awwwards.com/sites/locomotive): referencia de agencia y presentación visual de trabajos.
- [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md): controles, foco, movimiento reducido y accesibilidad de medios.
- Documentación de Next.js instalada: `node_modules/next/dist/docs/01-app/01-getting-started/12-images.md`, `02-guides/videos.md`, `03-api-reference/02-components/image.md`.

La unidad se puede revertir retirando estos componentes y sus usos, el bloque CSS de medios, las claves `Projects.media` y el enlace nuevo de demo de Thumblify. Los cambios preexistentes en home, servicios y pruebas no forman parte de esta unidad.

## Ajuste de reproducción

Por pedido del usuario, `ProjectFilm.jsx` usa autoplay silenciado, sin controles y con loop en los siete proyectos que tienen demo. No agrega JavaScript ni dependencias. El autoplay aumenta el consumo de red y decodificación frente a la reproducción manual; las métricas Lighthouse anteriores corresponden a la versión con reproducción manual.
