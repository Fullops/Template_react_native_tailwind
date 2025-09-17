# Plantilla React Native Expo TailwindCSS

Una plantilla inicial para proyectos de React Native que utilizan Expo y NativeWind (Tailwind CSS).

## Características

- **React Native**: Desarrolla aplicaciones móviles nativas usando JavaScript y React.
- **Expo**: Un framework y plataforma para aplicaciones universales de React.
- **NativeWind**: Utiliza Tailwind CSS para estilizar tus componentes de React Native.

## Prerrequisitos

Antes de comenzar, asegúrate de tener lo siguiente instalado:

- Node.js (se recomienda la versión LTS)
- npm o Yarn
- Expo CLI: `npm install -g expo-cli`

## Instalación

1.  **Clona el repositorio**:

    ```bash
    git clone https://github.com/tu-usuario/tu-repositorio.git
    cd tu-repositorio
    ```

2.  **Instala las dependencias**:

    ```bash
    npm install
    # o
    yarn install
    ```

## Ejecutando la Aplicación

Para iniciar el servidor de desarrollo y ejecutar la aplicación en varias plataformas:

- **Inicia el servidor de desarrollo**:

  ```bash
  npx expo start
  ```

  Esto abrirá las herramientas de desarrollo de Expo en tu navegador. Luego puedes elegir ejecutar en Android, iOS o web.

- **Ejecutar en Android**:

  ```bash
  npm run android
  # o
  yarn android
  ```

- **Ejecutar en iOS** (requiere macOS y Xcode):

  ```bash
  npm run ios
  # o
  yarn ios
  ```

- **Ejecutar en Web**:

  ```bash
  npm run web
  # o
  yarn web
  ```

## Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

- `npx expo start`: Inicia el servidor de desarrollo de Expo.
- `npm run android` o `yarn android`: Abre la aplicación en un dispositivo o emulador Android conectado.
- `npm run ios` o `yarn ios`: Abre la aplicación en un simulador de iOS (solo macOS).
- `npm run web` o `yarn web`: Ejecuta la aplicación en tu navegador web.
- `npm run prebuild` o `yarn prebuild`: Crea archivos de proyecto nativos para Android e iOS.
- `npm run lint` o `yarn lint`: Ejecuta ESLint para verificar problemas de estilo de código.
- `npm run format` o `yarn format`: Corrige problemas de ESLint y Prettier.

## Estructura de Carpetas

```
.expo/
assets/
components/
node_modules/
...
App.jsx
babel.config.js
package.json
tailwind.config.js
tscofig.json
```
