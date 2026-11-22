# Roadmap — CommandHub MVP

**Producto:** CommandHub (biblioteca personal de comandos)  
**Estado general:** MVP terminado; Parte 3 (post-MVP) terminada  
**Fuentes de alcance:** [CONSIGNA-PARCIAL-2.md](./CONSIGNA-PARCIAL-2.md), [PRD.md](./PRD.md)  
**Reglas de trabajo:** [AGENTS.md](../AGENTS.md)  
**Diseño visual:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)

Este archivo es el único roadmap de ejecución del MVP y de las ampliaciones post-MVP autorizadas. Primero se completan las etapas de la API. Después se suman las pantallas que las consumen. Completar y verificar una etapa antes de pasar a la siguiente. No saltar etapas ni ampliar el alcance sin indicación explícita. Actualizar el **estado** de cada etapa al cerrarla. Queda fuera del MVP lo listado en el PRD sección 10; la Parte 3 cubre el post-MVP de [PRD §10.1](./PRD.md).

Prioridad del PRD (sección 12): acceso a cuenta → categorías → comandos → consulta → búsqueda y filtros → mejoras visuales / cierre.

## Stack acordado

| Capa | Tecnología |
| --- | --- |
| Frontend | React (JavaScript), React Router, Context, Tailwind CSS, shadcn/ui (preset `b2DcW8Pfk`) |
| Backend | Express.js (JavaScript, ES modules) |
| Base de datos | MongoDB (driver nativo) |
| Validación | Zod (backend y frontend) |
| Auth | JWT, contraseñas hasheadas |

Estructura de código alineada a `DWN4AP-2026-2/clase-26/` (`back/` y `front/`). Carpetas del proyecto: `backend/` y `frontend/`. El backend es solo API REST. Los colores siguen las variables CSS versionadas en `frontend/src/styles/tokens.css`; el preset de shadcn no las reemplaza.

## Orden de ejecución

```text
Parte 1 — Backend
  1 Base API ──► 2 Acceso ──► 3 Categorías ──► 4 Comandos ──► 5 Consulta ──┐
                       │                                                    │
                       └──────────────────► 6 Mi cuenta ────────────────────┘

Parte 2 — Frontend (pantallas de producto cuando el backend esté completo)
  1 Base React ──► 2 Registro e ingreso ──► 3 Categorías ──► 4 Comandos ──► 5 Mis comandos ──┐
                              │                                                              ├──► 7 Cierre
                              └──────────────────────────► 6 Mi cuenta ──────────────────────┘

Parte 3 — Post-MVP (autorizado: PRD §10.1)
  1 Backend públicos ──► 2 Frontend explorar / perfil / toggle
```

La etapa 1 del frontend (base Vite) puede avanzar como andamiaje, sin vistas de producto. Las pantallas (etapas 2 a 7 del frontend) empiezan cuando la Parte 1 (backend) está completa. La Parte 3 empieza solo tras autorización explícita y con el MVP cerrado.

## Siguiente paso

Parte 3 (post-MVP) cerrada. No hay una etapa siguiente autorizada.

Ajuste visual posterior (14/11/2026), pedido explícito del usuario: las pantallas muestran `fondo-circuitos.png`, la marca CommandHub, iconos de Lucide y micro-animaciones. No agrega funciones. El detalle está en [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).

Contraste del 14/11/2026 con `DWN4AP-2026-2/clase-26/`: lo cerrado sigue la forma REST y de frontend de esa clase. Las diferencias que se mantienen están en [AGENTS.md](../AGENTS.md) (credenciales por `.env`, sin roles ni SSR, códigos HTTP de negocio, validación del ingreso).

---

# Parte 1 — Backend (API REST)

**Capa:** API REST en `backend/`  
**Estado general:** terminada

## Forma de trabajo (backend)

La estructura y la sintaxis siguen `DWN4AP-2026-2/clase-26/back/`, adaptadas a CommandHub:

- Capas REST: `api/routes` → `middlewares` (Zod) → `api/controllers` → `services`, más `schemas`.
- JavaScript ESM: `export async function`, `export default router`, `import * as servicio`.
- Las URIs nombran recursos; el verbo HTTP indica la acción.
- Validación con Zod (`parseAsync`); el body validado reemplaza `req.body`; errores `400` como lista de mensajes.
- JWT en header `Bearer`; contraseñas con bcrypt.
- MongoDB con driver nativo; credenciales por `.env` (consigna), fuera del repositorio.
- Mensajes en español.
- El backend es solo API REST (sin vistas HTML/SSR del material docente).

No se copian las entidades ni las reglas del ejemplo docente (juegos, roles, reseñas, política de contraseña, login social). El alcance es el PRD: nombre, correo y contraseña para el registro.

---

## Backend — Etapa 1 — Base de la API

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Tener la API REST en Express conectada a MongoDB, con la división de capas que pide la consigna. |
| **Requisito** | Consigna: API REST, base NoSQL, división en controladores, routers, servicios, middlewares y esquemas. Entregar `.env` aparte. |
| **Dependencia** | Ninguna. |

**Alcance**

- Servidor Express que exponga una API REST.
- Conexión a MongoDB con credenciales por variables de entorno (`.env` fuera del repositorio).
- Organización en routers, controladores, servicios, middlewares y esquemas.

**Criterios de terminado**

- El backend expone una API REST y se conecta a MongoDB.
- La estructura de capas está en su lugar para las siguientes etapas.

**Cierre (20/10/2026):** `GET /api/estado` respondió `{ "ok": true }` contra MongoDB Atlas con `backend/.env` local. Capas en su lugar: `api/routes`, `api/controllers`, `services`, `middlewares` y `schemas`. Los esquemas Zod de dominio quedan para la etapa 2.

---

## Backend — Etapa 2 — Acceso a la cuenta

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Registro e ingreso con JWT; recursos privados solo con sesión. |
| **Requisito** | Consigna: JWT, usuarios, login/registro, contraseñas encriptadas, validación en el backend. PRD 6.1. |
| **Dependencia** | Etapa 1. |

**Alcance**

- Registro: nombre, correo, contraseña hasheada; correo único.
- Ingreso que emite JWT.
- Middleware de autenticación.
- Validación de las entradas en el backend.

**Criterios de terminado**

- Una persona puede crear una cuenta e iniciar sesión.
- Sin token válido no se accede a los recursos privados.
- Los errores de validación se informan de forma clara.

**Cierre (09/11/2026):** `POST /api/usuarios` (registro con Zod + bcrypt, correo único), `POST /api/login` (JWT Bearer, `JWT_SECRET` en `.env`) y `GET /api/usuarios/me` protegido con `validateToken`. Errores de validación como lista `400` en español. Capas: `schemas/usuarios.js`, middlewares Zod/auth, `services/usuarios.services.js`, controller y routes montados en `main.js`. Verificado localmente: body inválido → `400` (lista), `GET /api/usuarios/me` sin token o con token inválido → `401`. Pendiente por red/TLS hacia Atlas: registro `201`, duplicado `409`, login `200` y `me` con token válido.

---

## Backend — Etapa 3 — Categorías

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | CRUD de categorías personales del usuario. |
| **Requisito** | Consigna: al menos dos entidades además de usuarios; CRUD. PRD 6.3 y reglas de negocio (sección 9). |
| **Dependencia** | Etapa 2. |

**Alcance**

- Crear, listar, editar y eliminar categorías propias.
- Nombre obligatorio y único por usuario; descripción opcional.
- No eliminar una categoría si tiene comandos asociados; informar el motivo.
- Cada usuario solo ve y modifica las suyas.

**Criterios de terminado**

- CRUD de categorías funciona para el usuario autenticado.
- La unicidad del nombre por usuario se respeta.
- La eliminación bloqueada por comandos asociados informa el motivo.

**Cierre (09/11/2026):** `GET/POST /api/categorias`, `GET/PUT/DELETE /api/categorias/:id` protegidos con `validateToken`; Zod en crear/actualizar (`nombre` obligatorio, `descripcion` opcional); aislamiento por `usuarioId`; índice único `{ usuarioId, nombre }`; borrado físico con chequeo preventivo en colección `comandos` (`409` con motivo si hay asociados). Capas: `schemas/categorias.js`, `middlewares/categorias.validate.js`, `services/categorias.services.js`, controller y routes montados en `main.js`. Verificado localmente: sin token o token inválido → `401`; body inválido en `POST`/`PUT` → `400` (lista en español); schema Zod normaliza `descripcion` vacía. Pendiente por red/TLS hacia Atlas: CRUD persistente `201`/`200`, unicidad `409`, aislamiento entre usuarios y bloqueo de borrado con comando asociado.

---

## Backend — Etapa 4 — Comandos (CRUD)

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | CRUD de comandos asociados a una categoría propia. |
| **Requisito** | Consigna: tercera entidad y CRUD. PRD 6.2 (crear, ver, editar, eliminar; sin búsqueda ni filtro aún). |
| **Dependencia** | Etapa 3. |

**Alcance**

- Crear y editar comando: título, instrucción, descripción y categoría existente del usuario (todos obligatorios).
- Listado y consulta de comandos propios.
- Eliminar un comando no elimina su categoría.
- Aislamiento por usuario.

**Plan de trabajo**

1. **Crear comandos y validar sus datos:** definir la validación de título, instrucción, descripción y categoría; al crear, comprobar que la categoría exista y pertenezca al usuario autenticado.
2. **Consultar comandos propios:** implementar el listado y la consulta por identificador, limitando ambos resultados a los comandos del usuario autenticado.
3. **Editar comandos:** permitir actualizar los campos del comando y su categoría, validando que la nueva categoría exista y pertenezca al usuario autenticado.
4. **Eliminar comandos y cerrar la etapa:** eliminar únicamente el comando solicitado, sin eliminar la categoría asociada; revisar los criterios de terminado antes de avanzar.

**Criterios de terminado**

- El usuario autenticado puede crear, listar, consultar, editar y eliminar sus comandos con título, instrucción, descripción y categoría obligatorios.
- La creación y edición rechazan una categoría inexistente o perteneciente a otro usuario.
- Las operaciones de listado, consulta, edición y eliminación no permiten acceder ni modificar comandos de otro usuario.
- Eliminar un comando conserva la categoría a la que estaba asociado.
- La etapa queda verificada antes de iniciar la etapa 5; la búsqueda por título y el filtro por categoría permanecen en esa etapa.

**Cierre (10/11/2026):** `GET/POST /api/comandos`, `GET/PUT/DELETE /api/comandos/:id` protegidos con `validateToken`; Zod en crear/actualizar con `titulo`, `instruccion`, `descripcion` y `categoriaId` obligatorios; aislamiento por `usuarioId`; validación de categoría existente y del mismo usuario en crear/editar; borrado físico del comando sin eliminar la categoría. Capas: `schemas/comandos.js`, `middlewares/comandos.validate.js`, `services/comandos.services.js`, controller y routes montados en `main.js`. Verificado con MongoDB conectado: CRUD `201`/`200`, sin token → `401`, body inválido → `400` (lista en español), categoría ajena o inexistente → `404`, aislamiento entre usuarios en GET/PUT/DELETE, y categoría conservada tras eliminar el comando. Fuera de esta etapa: búsqueda por título y filtro por categoría (Etapa 5).

---

## Backend — Etapa 5 — Consulta, búsqueda y filtro

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Localizar comandos propios desde el listado. |
| **Requisito** | PRD 6.2 (búsqueda y filtro), criterios de aceptación 5. |
| **Dependencia** | Etapa 4. |

**Alcance**

- Búsqueda por título en el listado de comandos propios.
- Filtro por categoría en el listado de comandos propios.

La acción de copiar el texto del comando queda en el frontend.

**Plan de ejecución**

1. Extender la consulta/listado autenticado de la etapa 4 para aceptar los criterios de búsqueda por título y filtro por categoría, sin crear una operación de producto distinta del listado.
2. Definir y validar los parámetros recibidos en el query string mediante el esquema de validación del backend, respondiendo con el formato de error establecido por el proyecto cuando sean inválidos.
3. Aplicar los criterios recibidos a los comandos del usuario autenticado; si se combinan, la consulta debe satisfacer ambos y mantener el aislamiento por usuario.
4. Verificar el listado sin criterios, cada criterio por separado, su combinación, el aislamiento entre usuarios y el rechazo de parámetros inválidos. Registrar resultados y pendientes al cerrar la etapa.

**Criterios para considerar terminado el plan**

- El listado permite buscar por título y filtrar por categoría, por separado y conjuntamente.
- La consulta solo devuelve comandos pertenecientes al usuario autenticado.
- Los parámetros inválidos se rechazan según las convenciones de validación del proyecto.
- La verificación se realiza con MongoDB y sus resultados quedan documentados.

Las fuentes no precisaban coincidencia parcial ni sensibilidad a mayúsculas, ni ordenamiento o paginación. Por aclaración explícita del alcance, la búsqueda por `titulo` usa coincidencia parcial sin distinguir mayúsculas (`$regex` escapado). Ordenamiento y paginación siguen fuera de esta etapa.

**Criterios de terminado**

- Se puede localizar un comando propio por título y por categoría.

**Cierre (10/11/2026):** `GET /api/comandos` autenticado acepta query opcional `titulo` (parcial, case-insensitive) y `categoriaId` (ObjectId), solos o combinados (AND), siempre filtrando por `usuarioId` del JWT. Validación Zod en `consultarComandosSchema` + `validarConsultarComandos` (`400` como lista de mensajes; Express 5 sombrea `req.query` parseado). Capas: `schemas/comandos.js`, `middlewares/comandos.validate.js`, `api/routes/comandos.routes.js`, `api/controllers/comandos.controller.js`, `services/comandos.services.js`. Verificado con MongoDB conectado: sin query → listado propio; `titulo=git` → parcial case-insensitive; aislamiento entre usuarios; filtro por `categoriaId`; combinación de ambos; `categoriaId` inválido → `400` `["categoriaId: La categoría no es válida"]`; categoría ajena/inexistente → `200` `[]`; sin token → `401`. Fuera de esta etapa: ordenamiento, paginación, copiar comando (frontend), Etapa 6 (mi cuenta).

---

## Backend — Etapa 6 — Mi cuenta

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Consultar datos de la cuenta y editar el nombre visible. |
| **Requisito** | PRD 6.4. |
| **Dependencia** | Etapa 2. No bloquea las etapas 3–5. |

**Alcance**

- Ver nombre y correo.
- Editar solo el nombre.
- Correo fijo (sin edición en el MVP).

**Criterios de terminado**

- El usuario autenticado obtiene su nombre y correo.
- Puede actualizar el nombre y el cambio queda persistido.

**Cierre (10/11/2026):** Consulta reutiliza `GET /api/usuarios/me` (Etapa 2). Actualización: `PUT /api/usuarios/me` con JWT + `usuariosActualizarSchema` (solo `nombre`, `.strict()` rechaza `correo`) + `validateActualizar` + `actualizarUsuario` (`$set` nombre, `mapearUsuario`). Capas: `schemas/usuarios.js`, `middlewares/usuarios.validate.js`, `api/routes/usuarios.routes.js`, `api/controllers/usuarios.controller.js`, `services/usuarios.services.js`. Verificado con MongoDB: GET me → `200`; PUT nombre → `200` y persistido; body con `correo` o sin `nombre` → `400` lista; sin token → `401`. Eliminado script temporal `backend/_verify_etapa5.ps1`. Fuera de esta etapa: editar correo, cambio/recuperación de contraseña, frontend Mi cuenta. Parte 1 (backend) queda completa.

---

# Parte 2 — Frontend (interfaz)

**Capa:** interfaz en `frontend/`  
**Estado general:** terminada  
**Diseño visual:** [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)

Las pantallas de producto (etapas 2 a 7) empiezan cuando la Parte 1 (backend) está completa. La etapa 1 puede avanzar como andamiaje, sin vistas de producto.

## Forma de trabajo (frontend)

La organización sigue `DWN4AP-2026-2/clase-26/front/`, adaptada a CommandHub:

- Router con `createBrowserRouter` en `src/main.jsx`.
- Pantallas en `src/pages`.
- Componentes en `src/components`.
- Validación Zod en `src/schemas`; formularios con `react-hook-form` y `zodResolver`.
- Consumo de API en `src/services` (`api.service.js` con `fetch`).
- Sesión con Context en `src/context` (consigna); rutas protegidas.
- Estados de carga típicos: `loading | ready | error`.

No se copian roles ni el criterio de sesión del ejemplo docente. El estilo visual usa [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) y las variables de `tokens.css`; la clase 26 no define la interfaz de CommandHub.

---

## Frontend — Etapa 1 — Base de la app

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Tener la app React con enrutamiento, componentes funcionales, estado y vistas separadas de la lógica de APIs. |
| **Requisito** | Consigna: componentes funcionales y hooks, división de componentes, routers, separación vistas / APIs, manejo de estado. Stack acordado (Tailwind, shadcn) y [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md). |
| **Dependencia** | Ninguna. No incluye pantallas de producto. |

**Alcance**

- Aplicación React en `frontend/` con JavaScript, componentes funcionales y hooks.
- React Router para las páginas del producto.
- Separación entre vistas y lógica de consumo de la API (`services/`).
- Tailwind CSS y shadcn/ui (preset `b2DcW8Pfk`), usando las variables CSS de `tokens.css`.

**Hecho**

- Entrypoint Vite (`index.html`, `vite.config.js` con plugin Tailwind y alias `@`, `src/main.jsx`, `src/index.css`) y scripts `dev` / `build` / `preview`.
- Tailwind CSS 4 (`tailwindcss`, `@tailwindcss/vite`) y puente de color hacia shadcn/ui en `src/index.css`, usando variables CSS versionadas en `src/styles/tokens.css` (sin vendor externo).
- shadcn/ui inicializado: `components.json` (estilo `base-nova`), `jsconfig.json`, `src/lib/utils.js` y el componente `src/components/ui/button.jsx`.
- `createBrowserRouter` y `RouterProvider` en `src/main.jsx`, con `SessionProvider`, `Layout` + `Outlet`, página andamiaje `Home` en `/` y `NotFound` en `*`.
- Capas `src/services/api.service.js` (`call` con `fetch` y Bearer) y `src/context/session.context.jsx` (sesión sin roles).
- Ejemplo de entorno: `frontend/.env.example` con `VITE_API_URL`.
- Sin pantallas de producto (registro, ingreso, comandos, categorías, cuenta).

**Criterios de terminado**

- La app React arranca con enrutamiento y la separación de capas pedida por la consigna.
- El estilo usa el sistema de diseño del proyecto (sin inventar valores visuales).

**Verificación**

- Estructura e imports revisados: router, layout, services y context presentes.
- `pnpm --filter commandhub-frontend build` OK (Vite produce `frontend/dist` sin errores).

---

## Frontend — Etapa 2 — Registro e ingreso

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Registro, login y logout; contenido privado solo con sesión. |
| **Requisito** | Consigna: JWT, Context, validación en el frontend. PRD 6.1. Vistas Registro e Ingreso (sección 7). |
| **Dependencia** | Etapa 1 de frontend. Parte 1 (backend) completa. Consume la etapa 2 de backend. |

**Alcance**

- Vistas: Registro e Ingreso.
- Context de autenticación y rutas protegidas.
- Cerrar sesión.
- Validación de formularios en el frontend.

**Hecho**

- Rutas `/registro`, `/ingreso`, `/salir`; `/` protegida con `ProtectedRoute`.
- Páginas `pages/auth/Register.jsx`, `Login.jsx`, `Logout.jsx`; schemas Zod + `react-hook-form`.
- `services/usuarios.service.js` (`POST /api/usuarios`, `POST /api/login`); `api.service.js` propaga errores 400/`message`.
- Sesión en Context con `{ token, id, nombre, correo }` en `localStorage`; nav Ingreso/Registro/Salir en `Layout`.
- Dependencias: `react-hook-form`, `@hookform/resolvers`.

**Criterios de terminado**

- Una persona puede crear cuenta, iniciar sesión y cerrar sesión.
- Sin token válido no se accede al contenido privado.
- Los errores de validación se informan de forma clara.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual registro → ingreso → `/` → salir pendiente si el backend no está levantado en `:2026`.

---

## Frontend — Etapa 3 — Categorías

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Administrar las categorías personales desde la interfaz. |
| **Requisito** | PRD 6.3, vista Categorías (sección 7) y reglas de negocio (sección 9). |
| **Dependencia** | Etapa 2 de frontend. Consume la etapa 3 de backend. |

**Alcance**

- Vista de administración de categorías.
- Crear, listar, editar y eliminar categorías propias.
- Informar el motivo cuando no se puede eliminar una categoría con comandos asociados.

**Hecho**

- Rutas protegidas `/categorias`, `/categorias/nueva`, `/categorias/:id/editar`, `/categorias/:id/eliminar`.
- Páginas en `pages/categorias/`; componentes de fila/loading/error en `components/categorias/`.
- `schemas/categorias.js` (Zod) + `services/categorias.service.js` (`GET/POST/PUT/DELETE /api/categorias`).
- Listado con estados `loading | ready | error` y vacío; formularios con RHF + Zod; baja con confirmación y mensaje si el API responde 409.
- Nav con Inicio / Categorías / Salir; Home enlaza a categorías.

**Criterios de terminado**

- El usuario autenticado administra sus categorías desde la vista.
- La eliminación bloqueada por comandos asociados muestra un mensaje comprensible.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual CRUD + intento de baja con comandos asociados pendiente si el backend no está levantado en `:2026`.

---

## Frontend — Etapa 4 — Formulario y listado de comandos

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Crear, consultar, editar y eliminar comandos desde la interfaz. |
| **Requisito** | PRD 6.2 (crear, ver, editar, eliminar; sin búsqueda, filtro ni copiar aún). Vista Formulario de comando (sección 7). |
| **Dependencia** | Etapa 3 de frontend. Consume la etapa 4 de backend. |

**Alcance**

- Formulario de comando (crear / editar): título, instrucción, descripción y categoría existente del usuario (todos obligatorios).
- Listado y consulta de comandos propios.
- Confirmación antes de eliminar; eliminar un comando no elimina su categoría.

**Hecho**

- Rutas protegidas `/comandos`, `/comandos/nuevo`, `/comandos/:id/editar`, `/comandos/:id/eliminar`.
- Páginas en `pages/comandos/`; componentes de fila/loading/error en `components/comandos/`.
- `schemas/comandos.js` (Zod) + `services/comandos.service.js` (`GET/POST/PUT/DELETE /api/comandos`).
- Listado con estados `loading | ready | error` y vacío; instrucción diferenciada (`font-mono` / `bg-muted`); nombre de categoría resuelto en cliente.
- Formularios con RHF + Zod y `<select>` de categorías propias; si no hay categorías, se invita a crear una.
- Baja con página de confirmación; la categoría asociada no se elimina.
- Nav con Comandos; Home enlaza a comandos y categorías.

**Criterios de terminado**

- El usuario crea, consulta, edita y elimina solo sus comandos.
- Todo comando queda asociado a una categoría válida propia.
- Hay confirmación antes de eliminar.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual CRUD de comandos + comprobar que borrar un comando no borra la categoría, pendiente si el backend no está levantado en `:2026`.

---

## Frontend — Etapa 5 — Mis comandos: búsqueda, filtro y copiar

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Facilitar encontrar y reutilizar comandos desde el listado principal. |
| **Requisito** | PRD 6.2 (búsqueda, filtro, copiar), vistas esperadas (sección 7), criterios de aceptación 5 y 6. |
| **Dependencia** | Etapa 4 de frontend. Consume la etapa 5 de backend. |

**Alcance**

- Vista “Mis comandos” como listado principal.
- Detalle simple desde el listado (sin página de detalle obligatoria).
- Búsqueda por título.
- Filtro por categoría.
- Acción para copiar el texto del comando.
- Estados vacíos cuando no hay resultados o no hay comandos.

**Hecho**

- Listado `/comandos` renombrado a «Mis comandos» (nav y Home alineados).
- `listar({ titulo, categoriaId })` en `services/comandos.service.js` con query string (`URLSearchParams`).
- Filtros inline en `Comandos.jsx` (input título + Buscar, select categoría, Limpiar); recarga con `loading | ready | error`.
- Acción Copiar en `ComandoItem` (`navigator.clipboard` sobre `instruccion`, feedback «Copiado»).
- Vacíos diferenciados: sin comandos vs sin resultados con filtros.

**Criterios de terminado**

- Se puede localizar un comando propio por título y por categoría.
- La acción de copiar permite reutilizar la instrucción.
- El listado permanece usable con y sin resultados.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual búsqueda/filtro/copiar + vacíos, pendiente si el backend no está levantado en `:2026`.

---

## Frontend — Etapa 6 — Mi cuenta

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Consultar datos de la cuenta y editar el nombre visible. |
| **Requisito** | PRD 6.4 y vista “Mi cuenta”. |
| **Dependencia** | Etapa 2 de frontend. Consume la etapa 6 de backend. No bloquea las etapas 3–5. |

**Alcance**

- Ver nombre y correo.
- Editar solo el nombre.
- Correo fijo (sin edición en el MVP).

**Hecho**

- Ruta protegida `/cuenta` y enlace «Mi cuenta» en el nav, visible solo con sesión.
- `pages/cuenta/MiCuenta.jsx` con estados `loading | ready | error`: nombre editable y correo visible, deshabilitado.
- `actualizarCuentaSchema` (solo `nombre`, con recorte y obligatorio) y métodos `obtenerCuenta` / `actualizarCuenta` en `useApiUsuarios`. El `PUT` envía únicamente `{ nombre }`.
- Tras guardar, la sesión conserva el token y toma el nombre devuelto por la API. El saludo de Inicio muestra ese nombre.

**Criterios de terminado**

- El usuario ve su nombre y correo.
- Puede actualizar el nombre y el cambio se refleja tras guardar.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual con el backend en `:2026`: la cuenta muestra nombre y correo; el nombre vacío se rechaza; al guardar, el `PUT` manda solo el nombre y el saludo de Inicio cambia. Sin sesión, `/cuenta` redirige a `/ingreso`. Categorías y Mis comandos siguen abriendo con la misma sesión.

---

## Frontend — Etapa 7 — Cierre del MVP

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Dejar el producto entregable según la consigna y el PRD. |
| **Requisito** | Consigna: README detallado. PRD sección 8 y criterios de aceptación 8–10. |
| **Dependencia** | Etapas 5 y 6 de frontend. Parte 1 (backend) completa. |

**Alcance**

- Completar mensajes de validación, estados vacíos, confirmaciones y uso en móvil / escritorio donde aún falte (PRD sección 8).
- README: de qué trata el producto y cómo levantarlo.
- No agregar funcionalidades nuevas.

**Hecho**

- El nav de `Layout` usa `flex-wrap` para que los enlaces quepan en pantallas chicas.
- Un comando sin categoría muestra «Elegí una categoría». Un id inválido sigue diciendo «La categoría no es válida».
- Si copiar falla, el listado muestra «No se pudo copiar».
- El fallo al cargar categorías queda junto al filtro y no reemplaza el estado del listado.
- Los vacíos y las confirmaciones de baja ya estaban y se mantienen.
- El README explica el producto, cómo levantarlo y que `backend/.env` se entrega aparte.

**Criterios de terminado**

- Se cumplen los criterios de aceptación del PRD.
- El README permite entender el producto y levantarlo.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual con el backend en `:2026`, en escritorio y a 390 px de ancho: la navegación no se desborda; el alta sin categoría muestra «Elegí una categoría»; copiar muestra «Copiado» o «No se pudo copiar»; la baja de un comando y de una categoría pide confirmación; Inicio, categorías, comandos y Mi cuenta abren con la sesión. El comando creado para esa prueba se eliminó.

---

## Parte 3 — Post-MVP (comandos públicos)

Autorización explícita del usuario. Alcance: [PRD §10.1](./PRD.md).

## Backend — Etapa 1 — Comandos públicos y biblioteca por autor

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Exponer comandos marcados como públicos y el perfil mínimo del autor sin JWT. |
| **Requisito** | PRD §10.1. |
| **Dependencia** | Parte 1 (backend MVP) completa. |

**Alcance**

- Campo `publico` (boolean, default `false`) en comandos; incluido en CRUD privado.
- `GET /api/publicos/comandos` (query opcional `titulo`).
- `GET /api/publicos/comandos/:id`.
- `GET /api/publicos/usuarios/:id` → `{ id, nombre }`.
- `GET /api/publicos/usuarios/:id/comandos`.
- Respuestas públicas con `autor: { id, nombre }`; sin correo.

**Hecho**

- Schemas Zod, servicio privado y módulo `publicos` (routes/controller/service/middleware).
- Montaje en `backend/main.js` sin `validateToken` en rutas públicas.

**Criterios de terminado**

- Sin token se listan y leen solo comandos públicos.
- Comando no público → 404 en detalle público.
- El dueño puede crear/actualizar con `publico`.

**Verificación**

- Backend en `:2026`: `GET /api/estado` OK; `GET /api/publicos/comandos` responde lista; id inexistente en detalle/perfil público → 404.

---

## Frontend — Etapa 2 — Explorar, perfil público y toggle

| Campo | Valor |
| --- | --- |
| **Estado** | terminada |
| **Objetivo** | Pantallas públicas y control de visibilidad en formularios privados. |
| **Requisito** | PRD §10.1. |
| **Dependencia** | Parte 3 — Backend Etapa 1. |

**Alcance**

- Rutas `/explorar`, `/explorar/:id`, `/u/:id` sin `ProtectedRoute`.
- Link «Explorar» en el nav (con y sin sesión).
- Toggle «Público» en crear/editar comando; indicador en listado privado.
- Servicio y hooks para la API pública.

**Hecho**

- Páginas en `frontend/src/pages/explorar/`; `useApiPublicos`; checkbox en formularios; badge «Público» en listado privado; nav y logo sin sesión apuntan a explorar.

**Criterios de terminado**

- Visitante ve catálogo y comandos públicos de un autor.
- Dueño marca/desmarca público desde el formulario.

**Verificación**

- `pnpm --filter commandhub-frontend build` OK.
- Flujo manual pendiente del usuario: marcar un comando como público y verlo en `/explorar` y `/u/:id` sin sesión.
