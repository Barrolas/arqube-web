# Arqube

Base del sitio del estudio Arqube: IA, software y diseño para pymes.

El mapa de contenidos y las 8 casillas están en [docs/mapa-contenidos.md](docs/mapa-contenidos.md).

La experiencia toma como referencia el sistema visual de un brand site interactivo —grilla, baldosas, scroll y microinteracciones— con identidad, color y contenido propios.

## Stack

- Next.js App Router
- React y TypeScript
- CSS Modules y variables de diseño
- Contenido centralizado en `src/content/site.ts`

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Flujo de trabajo

- Trabaja en la rama `dev`. Cada push a `dev` corre CI: lint, tipos, build, E2E, seguridad y Lighthouse.
- Integra a `main` solo con un pull request. Los mismos checks bloquean el merge.
- `main` publica GitHub Pages únicamente cuando CI pasa.

## Calidad

```bash
npm run lint
npm run typecheck
npm run audit
npm run test:e2e
npm run test:perf
```

Las pruebas E2E usan Gherkin, Cucumber y Selenium contra el export estático. Lighthouse CI mide el mismo export.

## GitHub Pages

El preview del equipo queda en [https://barrolas.github.io/arqube-web/](https://barrolas.github.io/arqube-web/). El workflow de `main` exporta el sitio estático y lo publica después de que pasan los gates de CI. `dev` no publica Pages.

## Commits

Todos los colaboradores usan este formato:

```
[ TIPO ]: Descripción del commit
```

Tipos: `FEAT`, `FIX`, `STYLE`, `REFACTOR`, `CHORE`, `DOCS`. La descripción va en español, en una línea y sin punto final. Ejemplo: `[ FEAT ]: Abrir la home en el menú bento`.
