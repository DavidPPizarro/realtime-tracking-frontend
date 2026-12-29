# Arquitectura del frontend

Este documento define la **estructura a seguir**. No contiene código de implementación.

Diseños de referencia: https://claude.ai/artifact/Ta44th8x3dh6Yz28cZtMgq

## 1. Stack

| Tema | Elección |
|------|----------|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript 6 |
| Rutas | carpetas de `src/app` |
| Estado del servidor | TanStack Query |
| Tiempo real | socket.io-client (el motor usa Socket.IO, no WebSocket nativo) |
| Mapa | Leaflet + react-leaflet |
| Estilos | Tailwind CSS 4 (tokens en `@theme`) |
| Íconos | lucide-react |
| Pruebas | Vitest 5 + Testing Library |
| Lint | ESLint |

## 2. Principio

Misma filosofía que el backend: **puertos explícitos**, DTOs separados del dominio y constantes en archivos propios. La UI nunca habla con `fetch` ni con `socket.io` directamente: habla con puertos.

Regla de dependencias (de afuera hacia adentro):

```
ui  →  application  →  domain
              ↑
        infrastructure   (implementa los puertos de application)
```

| Capa | Contiene | Puede importar |
|------|----------|----------------|
| `domain` | Modelos y reglas puras | Solo TypeScript y otro `domain` |
| `application` | Puertos, casos de uso y sus DTOs | `domain` |
| `infrastructure` | Adaptadores HTTP, Socket.IO, localStorage, DTOs y mappers | `application`, `domain`, `shared/config` |
| `ui` | Componentes, páginas, hooks | `application`, `domain`, `shared/ui`, `shared/lib` |
| `app` | Arranque, rutas, providers y composición | Todo |

Solo `app/` puede unir adaptadores con puertos.

## 3. Estructura de carpetas

```
src/
├── index.css                    Tailwind, tokens (`@theme`) y estilos globales
│
├── app/
│   ├── layout.tsx               HTML raíz, fuentes y metadatos
│   ├── (main)/                  grupo con header (AppShell); no aparece en la URL
│   ├── track/[sessionId]/       seguimiento público, sin header
│   ├── robots.ts, sitemap.ts    SEO
│   └── providers.tsx            une adaptadores con puertos; QueryClient y contextos
│
├── assets/                      imágenes e íconos importados por el código
│
├── shared/                      lo que usan dos o más features
│   ├── config/                  routes, site, demo
│   ├── domain/                  api-error, coordinate, session-id, session
│   ├── application/
│   │   └── ports/               session-api, live-feed, clock
│   ├── infrastructure/
│   │   ├── http/                http-client, http-session-api.adapter
│   │   ├── socket/              socket-live-feed.adapter
│   │   ├── system/              system-clock.adapter
│   │   └── dtos/                formas crudas y mappers, cuando difieren del dominio
│   ├── lib/                     funciones puras de formato (format-time)
│   └── ui/                      AppShell, Button, MapView, ProgressBar, StatusPill
│
└── features/
    ├── landing/
    ├── session-create/
    ├── tracking-view/
    ├── operator-console/
    └── simulator/
```

Cada feature tiene la misma forma:

```
features/<feature>/
├── domain/            modelos y reglas puras
├── application/
│   ├── ports/         interfaces que la feature necesita
│   ├── use-cases/     lógica de aplicación que usa solo puertos
│   └── dtos/          entradas y salidas de los casos de uso
├── infrastructure/
│   ├── dtos/          formas crudas (request/response) y mappers
│   └── *.adapter.ts   implementaciones de los puertos
├── ui/
│   ├── pages/         una por ruta
│   ├── components/    piezas visuales de la feature
│   └── hooks/         unen casos de uso con React / TanStack Query
└── index.ts           única API pública de la feature
```

Las carpetas se crean cuando hay un archivo para guardar en ellas.

Para no sumar archivos sin función:

- `*.response.ts` y `*.mapper.ts` se crean solo cuando la forma del backend difiere del dominio. Si coinciden, el adaptador devuelve el tipo de dominio.
- Un caso de uso se crea solo cuando coordina varios pasos o puertos. Para una sola llamada, el hook usa las reglas de `domain` y el puerto.

## 4. Dónde va cada cosa

| Si es… | Va en… |
|--------|--------|
| Un tipo o regla de negocio sin React | `domain/` |
| Una interfaz hacia el exterior (API, socket, reloj, storage) | `application/ports/` |
| Un paso de la aplicación que usa puertos | `application/use-cases/` |
| La forma cruda de un dato del backend | `infrastructure/dtos/` |
| La conversión de esa forma cruda a dominio | un `*.mapper.ts` en `infrastructure/dtos/` |
| Código que usa `fetch`, `socket.io`, `localStorage` o timers | `infrastructure/*.adapter.ts` |
| Una pantalla asociada a una ruta | `ui/pages/` |
| Un componente usado por una sola feature | `ui/components/` de esa feature |
| Un componente visual usado por dos o más features | `shared/ui/` |
| Estado de React, queries o suscripciones | `ui/hooks/` |

Un componente nace dentro de su feature. Se mueve a `shared/` recién cuando una segunda feature lo necesita.

## 5. Componentes

- **Páginas** (contenedoras): usan hooks, deciden qué estado mostrar (cargando, error, vacío) y componen componentes.
- **Componentes** (presentacionales): reciben todo por props y avisan por callbacks. No consultan puertos ni queries.
- `shared/ui` no conoce el negocio: recibe textos y valores, no objetos de una feature.
- Un componente por archivo, con export nombrado.
- El tipo de las props se llama `<Componente>Props` y se declara en el mismo archivo.
- El estilo se escribe con clases de Tailwind en el componente; la prueba va al lado:

```
StatusPill.tsx
StatusPill.spec.tsx
```

- Los colores y las tipografías propias se declaran en el bloque `@theme` de `src/index.css` (`ink`, `muted`, `canvas`, `surface`, `line`).
- Las clases de Tailwind se escriben completas. Una clase armada por partes (`bg-${color}-100`) no genera estilos.

## 6. Nomenclatura

| Elemento | Formato | Ejemplo |
|----------|---------|---------|
| Carpetas | kebab-case | `tracking-view/` |
| Componentes | PascalCase | `ProgressBar.tsx` |
| Páginas | PascalCase + `Page` | `TrackingPage.tsx` |
| Hooks | camelCase con `use` | `useLiveSession.ts` |
| Puertos | `*.port.ts` | `session-api.port.ts` |
| Casos de uso | `*.use-case.ts` | `create-session.use-case.ts` |
| Adaptadores | `*.adapter.ts` | `socket-live-feed.adapter.ts` |
| DTOs de aplicación | `*.input.ts`, `*.output.ts` | `create-session.input.ts` |
| DTOs de infraestructura | `*.request.ts`, `*.response.ts` | `session.response.ts` |
| Mappers | `*.mapper.ts` | `session.mapper.ts` |
| Tipos de dominio | `*.types.ts` | `session.types.ts` |
| Constantes | `*.constants.ts` | `connection.constants.ts` |
| Textos de una feature | `ui/<feature>.texts.ts` | `tracking-view.texts.ts` |
| Contexto de puertos | `ui/*.context.ts` | `tracking-view-ports.context.ts` |
| Pruebas | `*.spec.ts(x)` junto al archivo | `session.spec.ts` |

Dentro del código:

- Tipos, interfaces y componentes en PascalCase; los puertos terminan en `Port` (`SessionApiPort`).
- Variables y funciones en camelCase; constantes en `UPPER_SNAKE_CASE`.
- Los callbacks en props se llaman `onX`; los booleanos, `isX` o `hasX`.

## 7. Imports

- Dentro de una feature: rutas relativas. Fuera de ella: alias `@/`.
- Las URL salen de `@/shared/config/routes`; no se escriben a mano.
- Entre features: solo por su `index.ts`.
- `shared/` nunca importa de `features/` ni de `app/`.
- Las features nunca importan de `app/`. Los puertos les llegan por contexto: el contexto se define en la feature (o en `shared/ui`) y `app/providers.tsx` le entrega el adaptador.

## 8. Features

| Feature | Ruta | Pantallas del diseño | Estados |
|---------|------|----------------------|---------|
| landing | `/` | Inicio | Con/sin motor conectado |
| session-create | `/sessions/new`, `/sessions/:id` | Crear sesión, Sesión creada | Validación de puntos, error del motor |
| tracking-view | `/track/:sessionId` | Cliente (móvil) | Cargando, enlace inválido (404), esperando inicio, en curso, sin señal, sin conexión, finalizado |
| operator-console | `/console` | Consola, vigilar por ID, estado vacío | Vacía, con sesiones, error 409/404 |
| simulator | `/sessions/:id/simulator` | Simulador | Corriendo, pausado, respuestas rechazadas |

## 9. Puertos

| Puerto | Dueño | Métodos | Adaptador |
|--------|-------|---------|-----------|
| `SessionApiPort` | shared | crear, iniciar, finalizar, obtener sesión, última posición | `http-session-api.adapter` |
| `LiveFeedPort` | shared | suscribirse a una sesión, escuchar los 4 eventos, publicar ubicación, estado de la conexión | `socket-live-feed.adapter` |
| `ClockPort` | shared | ahora | `system-clock.adapter` (permite probar "sin señal") |
| `WatchedSessionsPort` | operator-console | listar, agregar, quitar | `local-storage-watched.adapter` |
| `RoutePlayerPort` | simulator | emitir muestras según velocidad | `timer-route-player.adapter` |

## 10. Contrato con el backend

Sobre HTTP: `{success:true,data}` o `{success:false,statusCode,code,message}`.

El estado "pendiente" de esta tabla se debe confirmar contra el motor antes de implementar.

| Acción | Endpoint | Estado |
|--------|----------|--------|
| Crear | `POST /sessions` | existe |
| Iniciar | `POST /sessions/:id/start` | existe |
| Finalizar | `POST /sessions/:id/finish` | existe |
| Enviar posición | `POST /sessions/:id/locations` | existe |
| Última posición | `GET /sessions/:id/location` | existe |
| **Obtener sesión** (checkpoints, completados, estado) | `GET /sessions/:id` | **pendiente en el backend** |
| **CORS** (HTTP y gateway) | n/a | **pendiente en el backend** |

Eventos Socket.IO:

| Dirección | Evento | Payload |
|-----------|--------|---------|
| cliente → servidor | `session.subscribe` | `{sessionId}` con ack `{ok,...}` o `{ok:false,error}` |
| cliente → servidor | `location.publish` | `{sessionId,latitude,longitude,accuracy,timestamp}` |
| servidor → cliente | `session.started`, `location.updated`, `checkpoint.completed`, `session.finished` | ver `docs/arquitectura.md` del motor |

Nota: `checkpoint.completed` tiene una forma distinta a los demás eventos (`{id,type,occurredAt,data:{...}}`). El mapper la normaliza; no se filtra a la UI.

## 11. Flujo de datos del seguimiento

```
GET /sessions/:id  ──►  snapshot inicial ──┐
                                           ├─►  reducir estado  ─►  UI
Socket.IO eventos  ──►  cambios en vivo  ──┘
```

Reglas del estado (viven en `domain`, son puras y se prueban sin React):

1. **El timestamp más nuevo gana**: ante duplicados o eventos desordenados se conserva la posición más reciente.
2. **Reconexión**: al reconectar se vuelve a hacer `session.subscribe` y se refresca el snapshot.
3. **Conexión derivada**: `live` / `stale` (sin eventos hace más de N segundos) / `offline` (socket caído). Los umbrales son constantes en su propio archivo.
4. **Progreso**: se calcula con los checkpoints completados; no hay ETA ni distancia restante porque el motor no tiene esos datos.

## Renderizado y SEO

- Los componentes son de servidor por defecto; `'use client'` solo en los que usan hooks, eventos o APIs del navegador.
- El mapa se carga solo en el navegador (`shared/ui/MapView`).
- Se indexan Inicio y Crear sesión. El resto lleva `noindex`, sobre todo `/track/:sessionId`, porque cualquiera con el enlace ve el recorrido.

## 12. Qué muestra la UI (y qué no)

Solo datos que existen: última posición, precisión, hora, estado (`CREATED` / `IN_PROGRESS` / `COMPLETED`), checkpoints como "Punto N", `createdAt` / `startedAt` / `finishedAt`.

No se muestra: ETA, conductor, vehículo, direcciones, estados cancelado/pausado/vencido.

## 13. Responsive

Un solo diseño con dos anchos de referencia: 1280 px (escritorio) y 390 px (móvil). Las columnas se apilan, los botones mantienen 44 px de alto. El cliente final usa sobre todo móvil; consola y simulador, escritorio.

## 14. Pruebas

| Qué | Cómo |
|-----|------|
| Reglas de dominio (merge de posiciones, progreso, conexión) | Vitest, sin React |
| Mappers de DTOs | Vitest con respuestas de ejemplo |
| Casos de uso | Vitest con puertos falsos |
| Páginas (estados de tracking-view) | Testing Library con puertos falsos |
| Arquitectura | Test de lista permitida de imports, como `src/architecture.spec.ts` del backend |

## 15. Cómo agregar una feature

1. Crear la carpeta de la feature.
2. Definir primero los puertos en `application/ports`.
3. Escribir las reglas puras en `domain` con sus pruebas.
4. Escribir el adaptador en `infrastructure` y registrarlo en `app/providers.tsx`.
5. Armar la UI y exponer solo `index.ts`.
6. Sumar la URL en `shared/config/routes.ts` y agregar `app/(main)/<ruta>/page.tsx`, con sus metadatos. La página solo importa la página de la feature.

## 16. Convenciones generales

- Comentarios de código y documentación en español neutro; identificadores en inglés.
- Constantes en archivos `*.constants.ts`, nunca sueltas en componentes.
- Un archivo por interfaz o puerto; DTOs de request, response, input y output separados.
- Los textos de la UI se definen en un solo lugar por feature.

## 17. Comandos

Node 24 y npm. Se ejecutan en la carpeta `realtime-tracking-frontend`.

### 17.1 Crear la base

```bash
npm install
```

### 17.2 Dependencias

```bash
# Ejecución
npm install next react react-dom @tanstack/react-query socket.io-client leaflet react-leaflet

# Desarrollo
npm install -D @types/leaflet vitest@^5 jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom@^8 @testing-library/user-event
```

`@testing-library/jest-dom` 8 requiere Vitest 5.

### 17.3 Variables de entorno

```bash
cp .env.example .env.local
```

Contenido: `NEXT_PUBLIC_API_URL=http://127.0.0.1:3000` y `NEXT_PUBLIC_SITE_URL=http://localhost:5173`. `.env.local` no se commitea.

### 17.4 Scripts de `package.json`

| Script | Comando | Para qué | Estado |
|--------|---------|----------|--------|
| `dev` | `next dev -p 5173` | Servidor de desarrollo | listo |
| `build` | `next build` | Compilación de producción | listo |
| `start` | `next start -p 5173` | Probar el build | listo |
| `lint` | `eslint .` | Lint | listo |
| `typecheck` | `next typegen && tsc --noEmit` | Solo tipos | listo |
| `test` | `vitest run` | Pruebas | falta agregar y configurar |

Para las pruebas falta además el entorno `jsdom` y un archivo de setup que importe `@testing-library/jest-dom/vitest`.

### 17.5 Crear la estructura de carpetas

Bash (Git Bash):

```bash
mkdir -p src/app src/shared/{config,domain,application/ports,infrastructure/{http,socket,system,dtos},lib,ui}
for f in landing session-create tracking-view operator-console simulator; do
  mkdir -p src/features/$f/{domain,application/{ports,use-cases,dtos},infrastructure/dtos,ui/{pages,components,hooks}}
done
```

PowerShell:

```powershell
$shared = 'config', 'domain', 'application/ports', 'infrastructure/http', 'infrastructure/socket',
          'infrastructure/system', 'infrastructure/dtos', 'lib', 'ui'
$features = 'landing', 'session-create', 'tracking-view', 'operator-console', 'simulator'
$layers = 'domain', 'application/ports', 'application/use-cases', 'application/dtos',
          'infrastructure/dtos', 'ui/pages', 'ui/components', 'ui/hooks'

$dirs = @('src/app')
$dirs += $shared | ForEach-Object { "src/shared/$_" }
foreach ($f in $features) { $dirs += $layers | ForEach-Object { "src/features/$f/$_" } }
New-Item -ItemType Directory -Force -Path $dirs | Out-Null
```

### 17.6 Levantar todo para probar

Cada comando en una terminal distinta.

```bash
# 1. Redis del motor (mock-dbs)
docker compose -f C:/Users/David/Documents/Proyectos/mock-dbs/docker-compose.yml up -d redis-queue

# 2. Motor de tracking
cd C:/Users/David/Documents/Proyectos/realtime-tracking-engine && npm run start

# 3. Frontend
npm run dev
```

El frontend queda en `http://localhost:5173`. Sin CORS y sin `GET /sessions/:id` en el backend, las llamadas desde el navegador fallan.

### 17.7 Verificación antes de cada commit

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

### 17.8 Orden de trabajo sugerido

1. `shared`: config, `ApiError`, cliente HTTP.
2. Puertos y reglas de dominio de `tracking-view` con sus pruebas.
3. Adaptadores HTTP y Socket.IO.
4. Páginas de `tracking-view`, luego `session-create`, `operator-console`, `simulator` y `landing`.
5. Test de arquitectura (lista permitida de imports).
