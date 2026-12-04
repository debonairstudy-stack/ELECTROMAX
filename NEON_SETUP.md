# Configuración de ElectroMax con Neon PostgreSQL

Este proyecto mantiene intacto su diseño y su funcionamiento offline con `localStorage`, agregando sincronización automática con **Neon PostgreSQL** mediante el servidor Node.js ([server.js](server.js)) y las rutas `/api/state` y `/api/health`.

## 1. Crear la base de datos en Neon
1. Ingresa a [https://console.neon.tech](https://console.neon.tech) y crea un proyecto nuevo.
2. En **Connection Details**, copia tu cadena `DATABASE_URL` (ejemplo: `postgresql://usuario:clave@ep-xxx.aws.neon.tech/neondb?sslmode=require`).
3. *(Opcional)* Ejecuta el contenido de `schema.sql` en el **SQL Editor** de Neon. Si no lo haces manualmente, el servidor creará la tabla `electromax_state` automáticamente en la primera petición.

## 2. Ejecución local con Node.js
1. Instala dependencias:
   ```bash
   npm install
   ```
2. Crea un archivo `.env` basado en `.env.example` con tu `DATABASE_URL`.
3. Inicia el servidor:
   ```bash
   npm start
   ```
4. Abre `http://localhost:3000` y verifica `http://localhost:3000/api/health` (debe responder `{"ok":true,"configured":true,"database":"neon"}`).

## 3. Despliegue en Render / Railway / VPS
1. Sube esta carpeta a tu repositorio o servidor.
2. Configura:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variable**: `DATABASE_URL` = tu cadena de conexión de Neon.
3. Verifica `/api/health` tras el despliegue para confirmar la conexión con Neon.
