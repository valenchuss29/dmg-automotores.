# Catálogo digital — DMG Automotores

Proyecto listo para guardar en GitHub y publicar gratuitamente en Vercel.

## 1. Subir a GitHub

1. Entrá a https://github.com/new
2. Escribí `dmg-automotores` como nombre del repositorio.
3. Seleccioná **Public** o **Private**. Ambas opciones funcionan con Vercel.
4. No marques las opciones para crear README, `.gitignore` o licencia.
5. Presioná **Create repository**.
6. En la siguiente pantalla elegí **uploading an existing file**.
7. Descomprimí el ZIP y arrastrá a GitHub todos los archivos y carpetas que contiene.
8. Presioná **Commit changes**.

## 2. Publicar en Vercel

1. Entrá a https://vercel.com y elegí **Continue with GitHub**.
2. Autorizá tu cuenta y seleccioná **Add New → Project**.
3. Buscá el repositorio `dmg-automotores` y elegí **Import**.
4. Vercel detectará automáticamente Next.js. No modifiques la configuración.
5. Presioná **Deploy**.
6. Al finalizar recibirás un enlace público similar a `dmg-automotores.vercel.app`.

## Actualizar el catálogo

El stock se encuentra en `app/page.tsx`. Las imágenes se guardan dentro de `public/`.
Cada vez que se cambie un archivo en GitHub, Vercel volverá a publicar la web automáticamente.

## Uso local opcional

```bash
npm install
npm run dev
```

Luego abrí http://localhost:3000.
