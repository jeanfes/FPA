# Productos Financieros - App React Native

App móvil para gestionar productos financieros. Lista, crea, edita y elimina productos conectándose a una API backend.

## Stack

- React Native 0.84.0
- React 19.2.3
- TypeScript 5.8.3
- React Navigation
- Jest para testing

## Funcionalidades

### Listado y búsqueda
- Lista todos los productos
- Búsqueda por nombre o ID
- Contador de resultados
- Recarga automática al volver a la pantalla

### Crear producto
- Formulario con validaciones
- ID único (3-10 caracteres)
- Nombre (5-100 caracteres)
- Descripción (10-200 caracteres)
- Logo (Url requerida)
- Fecha de liberación (hoy en adelante)
- Fecha de revisión (se calcula con fecha liberacion +1 año)

### Editar producto
- Mismo formulario que crear
- ID deshabilitado
- Actualiza en backend y refresca el detalle

### Eliminar producto
- Modal de confirmación
- Elimina en backend y vuelve al listado

## Estructura del proyecto

```
src/
├── api/         
├── components/   
├── screens/      
├── navigation/   
├── models/      
├── utils/       
└── tests/     
```

## Configuración y ejecución

### Paso 1: Backend

1. En una terminal, ir a la carpeta donde este el backend
2. Instalar dependencias: `npm install`
3. Ejecutar: `npm run start:dev`
4. El servidor corre en `http://localhost:3002`

### Paso 2: App con emulador Android

1. Abre Android Studio y lanza el emulador
2. En otra terminal (en la raíz del proyecto):
   ```bash
   npm install
   npm run android
   ```

### Para dispositivo físico

Si necesitas probar en un dispositivo físico:

1. En Windows, abre CMD y ejecuta `ipconfig`
2. Busca la IP local (ej: 192.168.x.x)
3. Edita `src/api/productsApi.ts` línea 4:
   ```typescript
   const BASE_URL = 'http://192.168.x.x:3002';
   ```
4. Reemplaza `192.168.x.x` con tu IP y ejecuta `npm run android`

## Instalar y correr

```bash
npm install

# Android
npm run android

# iOS
npm run ios
```

## Tests

```bash
# Correr tests
npm test

# Con coverage
npm run test:coverage
```