# Andilini — Menú digital con panel del operador

Este sistema tiene dos partes:

- **El menú del cliente** (`index.html`): el cliente escanea el QR de su mesa, pide, llama al mesero, pide la cuenta y ve en vivo cuando su pedido entra al horno y cuando está listo. Incluye el menú inmersivo 3D (`3d/menu.html`).
- **El panel del operador** (`operador.html`): ahí te llegan los pedidos con sonido, las llamadas al mesero y las solicitudes de cuenta. Desde ahí mueves cada pedido (Al horno → Listo → Entregado), cambias precios, marcas productos como agotados, editas el Wi-Fi y los datos del negocio, ves las ventas del día e imprimes los QR de las mesas.

Sin configurar nada funciona en **modo demo**: abre `operador.html` (clave `demo`) y `index.html` en dos pestañas del mismo navegador. Para que funcione entre teléfonos reales, sigue los pasos de abajo (unos 15 minutos).

## 1. Crear la base de datos (Firebase, gratis)

1. Entra a https://console.firebase.google.com y toca **Crear un proyecto** (ej. "andilini-menu"). Puedes desactivar Google Analytics.
2. En el proyecto, toca el ícono **</>** (Web) para registrar una app. Ponle un nombre y toca **Registrar app**.
3. Firebase te muestra un bloque `firebaseConfig`. Copia esos valores dentro de `docs/firebase-config.js`.
4. Menú izquierdo → **Compilación → Firestore Database → Crear base de datos**. Elige **modo de producción** y una región cercana (ej. `nam5`).
5. En Firestore, pestaña **Reglas**: borra lo que hay, pega todo el contenido de `firestore.rules`, cambia `TU_CORREO@gmail.com` por tu correo y toca **Publicar**.
6. Menú izquierdo → **Compilación → Authentication → Comenzar**. Activa **Correo electrónico/contraseña**.
7. En Authentication → **Usuarios → Agregar usuario**: escribe el mismo correo del paso 5 y una clave. Con ese correo y esa clave entras al panel.

Para agregar más operadores (un cajero, por ejemplo): créalos en Authentication y agrega sus correos en la lista de `firestore.rules`, separados por coma: `['tu@gmail.com', 'cajero@gmail.com']`.

## 2. Publicar las páginas en internet

La forma más fácil, sin instalar nada:

1. Entra a https://app.netlify.com/drop (crea una cuenta gratis).
2. Arrastra la carpeta **`docs`** completa a la página.
3. Netlify te da una dirección, por ejemplo `https://andilini-menu.netlify.app`. Puedes cambiarle el nombre o conectar un dominio propio.

- Menú del cliente: `https://TU-SITIO.netlify.app/`
- Panel del operador: `https://TU-SITIO.netlify.app/operador.html`

(Si prefieres Firebase Hosting: instala Firebase CLI y en esta carpeta corre `firebase deploy`. El archivo `firebase.json` ya está listo.)

## 3. Primer uso

1. Abre `operador.html` y toca **Configuración inicial (solo la primera vez)**.
2. Elige tu usuario de dueño (ej. `luis`), una clave y escribe el **código de activación** que te dio Claude. Esto se hace una sola vez.
3. Pestaña **Equipo**: crea un usuario y una clave para cada persona (cajero, mesero, cocina). Hasta 30.
4. Pestaña **Negocio**: llena Wi-Fi, Instagram, dirección, horario y el enlace del mapa.
5. Pestaña **QR de mesas**: genera e imprime los QR.

Cada persona entra en la misma página con su usuario y su clave. Si alguien olvida su clave, el dueño lo quita en Equipo y le crea un usuario nuevo.

Deja el panel abierto mientras el local esté abierto: suena con cada pedido nuevo y vuelve a sonar cada 20 segundos mientras haya pedidos sin aceptar o mesas esperando.

## Archivos

| Archivo | Qué es |
|---|---|
| `docs/index.html` | Menú del cliente |
| `docs/3d/menu.html` | Menú inmersivo 3D (comparte el carrito con el menú) |
| `docs/operador.html` | Panel del operador |
| `docs/menu-data.js` | Menú base: nombres, descripciones, fotos y precios iniciales |
| `docs/db.js` | Conexión con la base de datos (Firebase o modo demo) |
| `docs/firebase-config.js` | Tus datos de Firebase (paso 1.3) |
| `firestore.rules` | Reglas de seguridad de la base de datos (paso 1.5) |

Para agregar un producto nuevo o cambiar una foto o una descripción, se edita `docs/menu-data.js`. Los precios, los agotados y "Más pedida" se cambian desde el panel.
