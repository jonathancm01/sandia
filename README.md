# sandia

Blog/portafolio de dibujos construido con React + Vite y conectado a Appwrite.

## Estructura

- `src/components`: piezas de UI para navegacion, landing, galeria y panel admin.
- `src/lib/appwrite.js`: cliente Appwrite con `Client`, `Account`, `Databases`, `TablesDB` y `Storage`.
- `src/lib/auth.js`: login admin con la tabla `usuario`.
- `src/lib/drawings.js`: lectura de galeria, subida de archivos y creacion de filas.
- `src/data/fallbackDrawings.js`: dibujos locales de muestra cuando Appwrite aun no tiene publicaciones.
- `src/assets`: referencias visuales y assets de dibujos.

## Appwrite

La app usa estos recursos publicos:

- Project ID: `6a2cc395000edb27f431`
- Endpoint: `https://nyc.cloud.appwrite.io/v1`
- TablesDB database: `6a2cc59900186bb8b6a4`
- Table: `drawings`
- Storage bucket: `6a2cc6e50032d5a4dec7`

Al abrir la app se ejecuta automaticamente `client.ping()` para verificar la conexion con Appwrite.

## Admin

El panel admin vive en `#admin` y valida contra la tabla `usuario`. La fila debe tener las columnas `usuario` y `passwordhash`. Por defecto el formulario usa `admin`; cambia `VITE_ADMIN_USER` si usas otro usuario.

Para crear el usuario admin desde terminal, define una API key de Appwrite con permiso para escribir filas en `usuario` y ejecuta:

```bash
APPWRITE_API_KEY=tu_api_key ADMIN_USER=admin ADMIN_PASSWORD=una_contrasena_segura npm run create-admin
```

El script guarda `passwordhash` con bcrypt. Para que el login pueda consultar esa fila desde el frontend, la tabla/fila `usuario` debe permitir lectura a usuarios autenticados y el proyecto debe permitir sesiones anonimas. Si prefieres no exponer hashes al cliente, mueve esta verificacion a una Appwrite Function.

Las nuevas publicaciones se crean con lectura publica para la fila y para el archivo del bucket. Si una imagen subida antes de este cambio no carga, vuelve a subirla o ajusta sus permisos en Appwrite Console.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run create-admin
npm run preview
```

El servidor de desarrollo de Vite corre por defecto en `http://localhost:5173`.

## Despliegue

Ejecuta `npm run build` y publica la carpeta `dist`. La navegacion interna usa hash routes (`#inicio`, `#galeria`, `#admin`), por lo que funciona en hosting estatico sin reglas de rewrite.
# sandia
# sandia
