# Carne Viva

Landing y sistema de pedidos de Carne Viva. La aplicación usa Next.js Route Handlers como backend en Vercel y PostgreSQL (Supabase) mediante Prisma.

## Desarrollo local

1. Copia `.env.example` a `.env` y coloca las conexiones de un proyecto Supabase de desarrollo. Prisma CLI carga `.env` directamente; Next.js también la usa en desarrollo local.
2. Instala dependencias: `npm install`.
3. Genera el cliente: `npm run db:generate`.
4. Aplica el esquema: `npm run db:deploy`.
5. Inicia la aplicación: `npm run dev`.

El catálogo público conserva su fallback empacado cuando PostgreSQL no responde. Las escrituras (órdenes, reservas y reseñas) requieren base de datos: nunca se finge una confirmación si la orden no quedó persistida.

## Producción: Vercel + Supabase

1. Crea un proyecto PostgreSQL en Supabase.
2. En Vercel configura `DATABASE_URL` con el transaction pooler de Supabase (puerto 6543 y `connection_limit=1`).
3. Configura `DIRECT_URL` con la conexión directa/session pooler (puerto 5432); Prisma la usa para migraciones.
4. Configura `ORDER_ADMIN_TOKEN` con un secreto aleatorio largo. No uses la clave `service_role` de Supabase como token administrativo.
5. Desde un entorno seguro que tenga esas variables ejecuta una sola vez `npm run db:deploy`.
6. Despliega el proyecto en Vercel. El backend vive en `/api/*`; no hace falta un servicio separado en Render.
7. Verifica `GET /api/health`. Debe responder `200` y `database: "connected"`.

La migración inicial está en `prisma/migrations/20260715090000_init_postgresql`. El catálogo fallback se inserta bajo demanda al crear órdenes, reservas o reseñas, sin sobrescribir registros que ya existan por `slug`.

> La base SQLite local anterior no se convierte automáticamente. Si contiene datos reales, expórtalos antes de cambiar la URL y cárgalos en PostgreSQL mediante un script de migración controlado.

## Contrato de órdenes

`POST /api/orders` acepta dos tipos de artículo:

- Catálogo: `{ "kind": "catalog", "burgerId": "...", "quantity": 1, "extras": ["extra-queso"] }`
- Personalizado: `{ "kind": "custom", "quantity": 1, "recipe": { "pan": "pan-brioche", "carne": "carne-angus", "queso": "queso-oaxaca", "toppings": [], "salsas": ["salsa-ancho"] } }`

El servidor valida IDs y disponibilidad y recalcula precios, extras, promoción, descuento y envío. Los precios enviados por el navegador nunca se aceptan como fuente de verdad.

Endpoints operativos:

- `GET /api/orders/track?code=...`: vista pública sanitizada por código de alta entropía.
- `GET /api/orders`: últimas 50 órdenes; requiere `Authorization: Bearer $ORDER_ADMIN_TOKEN`.
- `GET /api/reservations`: últimas 50 reservas; requiere el mismo token administrativo.
- `PATCH /api/orders/{code}/status`: actualiza estado e historial; requiere el mismo token.
- `GET /api/health`: estado de la conexión a PostgreSQL, sin exponer secretos.

Ejemplo para actualizar un estado:

```bash
curl -X PATCH "https://tu-dominio.com/api/orders/CV-2026-XXXXXXXXXX/status" \
  -H "Authorization: Bearer $ORDER_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"preparing","note":"Entró a plancha"}'
```

Estados permitidos: `received`, `preparing`, `ready`, `completed` y `cancelled`.
