# Mapa de contenidos del sitio

> **Estado:** implementado en el sitio. El copy visible ya está escrito de cara a los clientes.
> **Tarea de backlog:** `WEB-CONTENIDO-01` en `arqube-master/registry/backlog.yaml`.
> **Repo de ejecución:** `arqube-web`.
>
> **Copy para clientes:** todo texto visible del sitio es de cara a los clientes. Escríbelo en positivo y en tono cercano (tú), sin notas internas, decisiones pendientes ni reservas como "por investigar", "por definir", "no prometemos", "cuando esté validado" o "dummy", y sin referencias al menú, las casillas, el backlog o las tareas. La seguridad se presenta siempre en positivo: integrada desde el inicio.

Este documento deja la premisa, las 8 casillas y el árbol de la página para adaptar el contenido sin rehacer la gráfica.

## Premisa

Arqube es un estudio creativo-tecnológico para pymes, microempresas y startups.

El discurso híbrido junta:

- IA, automatización y software,
- diseño y soluciones creativas,
- acompañamiento a pymes,
- seguridad como **sello de cada solución**.

La seguridad se implementa en cada entrega: revisión, datos cuidados, accesos definidos y trabajo dentro del perímetro de la solución. Ese es el alcance de nuestra seguridad.

La gráfica actual del sitio se mantiene: grilla, menú bento, cubo, color, motion e interacción. Cambia el contenido, no el sistema visual.

Referencia de experiencia: [brand.dropbox.com](https://brand.dropbox.com/). Allá, **Framework** explica quiénes son y cómo trabajan. En Arqube, ese rol lo cumple **Estudio**.

El contenido vive en [`src/content/site.ts`](../src/content/site.ts). Las baldosas del menú son Estudio, IA, Automatización, Sitios, Marca, Software, Creatividad y Contacto.

## Las 8 casillas

El menú tiene 8 cuadros: 7 de contenido y 1 de contacto.

| # | Slug propuesto | Baldosa | Capítulo | Rol |
|---|---|---|---|---|
| 01 | `estudio` | Estudio | Estudio | Quiénes somos y qué hacemos |
| 02 | `ia` | IA | IA | Chatbots, generación, datos propios, seguridad, RAG, asistentes, GEO |
| 03 | `automatizacion` | Automatización | Automatización | Procesos, inventario, integraciones |
| 04 | `sitios` | Sitios | Sitios | Web, e-commerce y soluciones navegables |
| 05 | `marca` | Marca | Marca | Identidad, voz y sistema visual |
| 06 | `software` | Software | Software | Apps, paneles, sistemas a medida |
| 07 | `creatividad` | Creatividad | Soluciones creativas | Diseño, piezas y soluciones creativas |
| 08 | `contacto` | Contacto | Contacto | Cierre comercial |

Pymes no es una casilla: es el público. Va en el hero, en Estudio y en Contacto.

**Marca** y **Creatividad** no se pisan:

- Marca: cómo se ve y se lee la empresa.
- Creatividad: piezas, campañas, interfaces y diseño aplicado.

## Árbol de navegación

```
Visitante
└── Home intro
    ├── Scroll → Menú bento
    ├── Pestaña Contacto → /contacto
    └── Menú
        ├── Hub central → volver a intro
        ├── 01 Estudio
        ├── 02 IA
        ├── 03 Automatización
        ├── 04 Sitios
        ├── 05 Marca
        ├── 06 Software
        ├── 07 Creatividad
        └── 08 Contacto

Cada capítulo
├── Marca → volver al menú (?vista=menu)
├── Inicio → volver a intro
└── Sigue explorando → menú

Ruta inexistente → 404 → menú o inicio
```

## Árbol de contenidos

```
Sitio Arqube
├── Intro
│   ├── Marca y cubo
│   ├── Frase híbrida
│   ├── Contacto
│   └── Scroll al menú
├── Menú bento (8 casillas)
├── 01 Estudio
│   ├── Quiénes somos
│   ├── Para quién
│   ├── Qué hacemos
│   ├── Cómo trabajamos
│   └── Pilares
├── 02 IA
│   ├── Diagrama datalake, medallion, RAG y uso
│   ├── Chatbots
│   │   └── Demo simulada de WhatsApp para clientes
│   ├── Generación
│   │   └── Demo simulada de generación con cursor y botón IA
│   ├── Datos propios
│   │   └── Demo simulada de chat con datos propios
│   ├── Seguridad
│   │   └── Animación del perímetro cloud
│   ├── RAG
│   ├── Asistentes
│   └── GEO
├── 03 Automatización
│   ├── Procesos
│   ├── Inventario
│   ├── Integraciones
│   └── Pagos
├── 04 Sitios
│   ├── Sitio corporativo
│   ├── E-commerce
│   ├── Experiencia
│   └── Soluciones · Andén y NexoAqua
├── 05 Marca
│   ├── Identidad
│   ├── Voz
│   ├── Sistema visual
│   └── Aplicación
├── 06 Software
│   ├── Apps y paneles
│   ├── Sistemas internos
│   ├── Arquitectura
│   └── Traspaso
├── 07 Creatividad
│   ├── Soluciones creativas
│   ├── Diseño
│   ├── Piezas
│   └── Campañas
├── 08 Contacto
│   ├── Formulario
│   ├── Correo
│   └── Siguiente paso
└── 404
```

## Copy por módulo

**Intro**  
Frase de trabajo: “IA, software y diseño para pymes que quieren operar mejor, verse claras y crecer con seguridad.”

**01 Estudio**  
Quiénes somos, público pyme, qué hacemos, método (diagnóstico, implementación, mantención) y pilares: inteligencia, ingeniería, confianza y creatividad. Mencionar la seguridad como sello: diseñamos cada solución con la seguridad desde el inicio, cuidando los datos, el alcance de cada acceso y el traspaso.

**02 IA**  
Chatbots y asistentes. Datalakes, capa medallion, capas semánticas y RAG para conversar con datos propios y reducir alucinaciones. Las soluciones corren en entornos cloud perimetrizados, con la información dentro del perímetro de la nube. Generación de contenido en fichas y formularios: prompt, botón de IA, títulos y descripciones para revisar. Demos simuladas: WhatsApp de atención a clientes, generación con cursor ficticio, chat interno con datos propios y una animación del perímetro cloud. Sin interacción real. GEO: ordenar el contenido para que las respuestas de IA puedan reconocer y citar la marca.

**03 Automatización**  
Procesos repetitivos, inventario, formularios, datos e integraciones. Pagos en línea: integración con Transbank/Webpay y Mercado Pago en el sitio o e-commerce, configurada de forma segura y probada antes de salir a producción.

**04 Sitios**  
Sitios y e-commerce: catálogo, fichas y compra con pagos en línea integrados. En **Soluciones** hay fichas de Andén (tienda) y NexoAqua (operación de piscinas), con vista previa incrustada y botón para abrir cada demo.

**05 Marca**  
Identidad, voz y sistema visual.

**06 Software**  
Herramientas, paneles y sistemas a medida.

**07 Creatividad**  
Soluciones creativas y diseño: piezas, campañas e interfaces. Sustituye a la antigua idea de una casilla de Seguridad.

**08 Contacto**  
Un mensaje con contexto, plazo y lo que ya existe. El correo del sitio (`hola@arqube.com`) y el de master (`arqube.dev@gmail.com`) siguen por unificar (`WEB-CORREO-01`).

## Qué queda fuera de este mapa

- No rehacer la gráfica ni el menú bento.
- Las demos de IA del capítulo son simulaciones visuales, no un chatbot ni un generador operable.
- La demo de sitio con chatbot (`DEMO-CHATBOT-01`) sigue por construir.
- No inventar casos reales ni datos de clientes.

## Soluciones en Sitios

Las fichas viven en el capítulo Sitios, sección `#soluciones`. No hay una página aparte de demos.

- Andén: [https://barrolas.github.io/arqube-demo-ecommerce/](https://barrolas.github.io/arqube-demo-ecommerce/)
- NexoAqua: [https://barrolas.github.io/arqube-demo-piscinas/](https://barrolas.github.io/arqube-demo-piscinas/)

Cada ficha muestra la demo en un iframe y un botón **Abrir demo** para recorrerla.

## Cómo trabajar el contenido

1. Trabajar en la rama `dev` de `arqube-web`.
2. Editar slugs, textos y baldosas en `src/content/site.ts`.
3. Ajustar visuales de baldosa, juguetes de capítulo y pruebas E2E que nombren las rutas actuales.
4. Mantener 8 capítulos y la navegación intro → menú → capítulo.
5. Escribir el copy de cara a los clientes, según la regla de copy para clientes de arriba.
6. Pasar lint, typecheck y E2E antes de integrar a `main`.
