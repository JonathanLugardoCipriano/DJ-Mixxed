# AURA DJ AI Beta para Windows

Esta beta abre la interfaz HTML existente en una ventana de escritorio. No modifica la versión web.

## Requisitos para compilar

- Windows de 64 bits
- Node.js 22.12 o posterior y npm
- Conexión a Internet durante la instalación y la compilación

## Ejecutar en modo de desarrollo

Desde esta carpeta, abre PowerShell y ejecuta:

```powershell
npm install
npm start
```

## Crear los ejecutables

```powershell
npm run dist:win
```

Los archivos se generan en `%LOCALAPPDATA%\AURA-DJ-AI-Beta-release\`: un instalador de Windows y una versión portable `.exe`. Se usa esta carpeta local para evitar bloqueos de archivos al compilar desde carpetas sincronizadas como Escritorio.

## Notas de la beta

- La beta no está firmada digitalmente; Windows puede mostrar una advertencia de SmartScreen.
- La música local funciona desde la aplicación. Tailwind, fuentes, Piper, Chromaprint y los servicios de búsqueda siguen cargándose por Internet cuando se necesitan.
- Las claves de AcoustID siguen siendo configuradas por el usuario en la interfaz; no se incluyen en el paquete.
