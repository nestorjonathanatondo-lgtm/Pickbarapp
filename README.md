# LiveBarHouse - Drinks Factory - APK GitHub

Proyecto listo para generar APK desde GitHub Actions.

## 1. Subir a GitHub

1. Crea un repo nuevo en GitHub: `livebarhouse-apk`
2. Sube este proyecto:

```bash
git init
git add .
git commit -m "LiveBarHouse v1 - logo centrado PNG"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/livebarhouse-apk.git
git push -u origin main
```

## 2. Generar APK automático

- Al hacer push a `main`, GitHub Actions corre `Build APK`
- Ve a pestaña **Actions** > último workflow > descarga `livebarhouse-debug-apk`
- El APK está en `android/app/build/outputs/apk/debug/app-debug.apk`

## 3. Local (Android Studio)

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

En Android Studio: Build > Build APK.

## 4. Datos del proyecto

- Splash: LiveBarHouse arriba + JM abajo 1/3 simultáneos 0-100% 1s, barra % en medio
- Texto centrado: pulpa natural...
- Logo principal: PNG transparente centrado sobre Drinks Factory, dimensión igual a texto anterior, abarcando línea marcada
- Un solo logo por lugar, sin duplicados
- Botones: Agregar 🍹, carita feliz neón, enviar pedido WhatsApp 844-297-7011 con JPG ticket
- WhatsApp empresa recibe JPG del ticket

## 5. Personalizar appId / icono

- Cambia `appId` en `capacitor.config.json`
- Reemplaza iconos en `android/app/src/main/res/` después de `cap add android`
- Usa tu logo PNG: `src/assets/pickbarr_3d_transparent.png`

## APK listo para instalar en Android
