# ARAI

Creá un proyecto nuevo llamado ARAI con una única página que muestre el texto "ARAI" centrado. No habilites Lovable Cloud ni Supabase, y no agregues backend, login ni base de datos.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/25f158f0-3e8f-4411-9f79-9b229f30632b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Servidor propio con Node.js 22

Nitro ya está incluido en `devDependencies`. Instalá también las dependencias de desarrollo antes de compilar:

```sh
npm install --include=dev
NITRO_PRESET=node-server npm run build
```

La compilación genera `.output/server/index.mjs`. Copiá la carpeta `.output` completa al servidor y ejecutá, con Node.js 22:

```sh
HOST=127.0.0.1 PORT=3000 node .output/server/index.mjs
```

Colocá un proxy inverso con HTTPS delante del puerto 3000 y mantené el proceso activo con el gestor de servicios del servidor. HTTPS es necesario para los permisos de orientación del dispositivo.

Usá `NITRO_PRESET=node-server` únicamente al compilar fuera de Lovable. El entorno de Lovable mantiene su destino de publicación propio e ignora esa variable; no hay que cambiar `vite.config.ts`, las rutas ni la configuración de la vista previa.

Verificado con Node.js 22.24.0: el comando anterior termina correctamente y genera la entrada de servidor indicada.
