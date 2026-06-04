# Filmmaking Portfolio — Contexto del Proyecto

## Descripción general

Portfolio profesional de un filmmaker (Ramiro) con lado público y panel de administración.
Categorías de trabajo: **Videoclips**, **XV años**, **Eventos**.

Proyecto de aprendizaje full-stack para entender el flujo de datos antes de estudiar autenticación, tokens y cookies.

---

## Stack técnico

| Capa | Tecnología |
|------|------------|
| Frontend | React (por construir) |
| Backend | Node.js + Express |
| Base de datos | PostgreSQL en Docker |
| ORM/Driver | `pg` (node-postgres) |

---

## Ubicación del proyecto

- **macOS:** `~/Desktop/filmmaking-port`
- **Windows:** `C:\Users\Ramiro\Desktop\filmmaking-port`

---

## Estado actual

### ✅ Backend — 100% completo

Corre en **puerto 3001** (el 5000 lo bloquea Chrome).

Archivo principal: `index.js` — usa `express`, `cors`, `dotenv`. Registra todas las rutas.

#### Rutas implementadas

| Archivo | Métodos |
|---------|---------|
| `routes/videos.js` | GET all, POST, PUT `:id`, DELETE `:id` |
| `routes/about.js` | GET, POST, PUT bio (`/bio`), PUT image (`/image`) |
| `routes/social.js` | GET all, POST, PUT `:id`, DELETE `:id` |
| `routes/bankImg.js` | GET all, POST, DELETE `:id` |
| `routes/wpp.js` | GET, PUT |

---

### ✅ Base de datos — 100% completa

#### Docker

```
Container: filmmaking-db
User:      admin
Password:  admin123
Database:  filmmaking_portfolio
Port:      5432
```

**En Windows:** abrir Docker Desktop como Administrador. Usar **pgAdmin** para gestionar la DB (DataGrip y DBeaver tienen bugs de encoding en Windows).

#### Tablas creadas

**`projects_videos`**
```sql
id            SERIAL PRIMARY KEY
title         VARCHAR(255) NOT NULL
category      VARCHAR(50) NOT NULL   -- 'videoclip' | 'xv' | 'evento'
date          DATE NOT NULL
description   TEXT
video_url     TEXT                   -- YouTube/Vimeo (NULL si se usa archivo)
video_file_path TEXT                 -- ruta archivo directo (NULL si se usa URL)
thumbnail_url TEXT
created_at    TIMESTAMP DEFAULT NOW()
```

**`about_me`**
```sql
id          SERIAL PRIMARY KEY
bio         TEXT
main_photo  TEXT
```

**`social_links`**
```sql
id            SERIAL PRIMARY KEY
platform      VARCHAR(100) NOT NULL
url           TEXT NOT NULL
display_order INT DEFAULT 0
```

**`bank_img`**
```sql
id        SERIAL PRIMARY KEY
image_url TEXT NOT NULL
```

**`wpp_button`**
```sql
id              SERIAL PRIMARY KEY
phone_number    VARCHAR(20)
preset_message  TEXT
```

---

### 🔜 Frontend — pendiente (próximo paso)

Construido en **React**. Dos secciones:

#### Lado público

- **Página principal:** grilla de videos con filtros por categoría, ordenamiento cronológico reversible (via SQL `ORDER BY date`), modal de video con player y detalles
- **Sobre mí:** foto principal, bio, banco de imágenes scrolleable
- **Contacto:** links sociales, botón de WhatsApp con mensaje preconfigurado

#### Panel de administración

- Acceso: combinación de teclas secreta → redirige a `/admin` (auth real planeada post-curso)
- CRUD de videos (URL de YouTube/Vimeo o subida directa de archivo)
- Editar bio e imágenes del about
- Editar links sociales y config de WhatsApp

---

## Decisiones de diseño importantes

- **Orden cronológico** manejado via `ORDER BY date` en SQL — no se necesita columna `order_index`
- **`video_url` y `video_file_path` permiten NULL** — son campos mutuamente excluyentes
- **Puerto 3001** elegido porque Chrome bloquea el 5000
- **Placeholders SQL (`$1`, `$2`)** para prevención de inyección SQL
- **`RETURNING *`** para recuperar el registro insertado/actualizado
- Toda tabla tiene primary key

---

## Dependencias npm (backend)

```json
"express": "...",
"pg": "...",
"cors": "...",
"dotenv": "..."
```

---

## Notas para continuar

1. El backend está completo y funcional — no tocar salvo bug.
2. El siguiente paso es construir el **frontend en React**.
3. La autenticación del admin es temporal (keyboard shortcut) — se reemplazará con auth real (JWT/cookies) después de un curso dedicado.
4. Ramiro aprende entendiendo el razonamiento detrás de cada decisión — explicar el *por qué* de cada paso, no solo el *cómo*.
