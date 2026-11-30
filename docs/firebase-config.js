/* =========================================================
   CONEXIÓN CON FIREBASE
   1. En console.firebase.google.com crea un proyecto y una "app web".
   2. Copia aquí los datos que Firebase te muestra (firebaseConfig).
   Mientras esto esté vacío, el sistema funciona en MODO DEMO:
   los pedidos solo viajan entre pestañas del mismo navegador.
   ========================================================= */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDc4mLRXFn5inPDFapiHhzic3-sl5OEpms",
  authDomain: "andilini-menu.firebaseapp.com",
  projectId: "andilini-menu",
  storageBucket: "andilini-menu.firebasestorage.app",
  messagingSenderId: "797973028766",
  appId: "1:797973028766:web:daa24229e3b58cd2d0c08f"
};

/* Correo del dueño: es el único que puede agregar o quitar operadores desde el panel (pestaña Equipo).
   Si lo cambias aquí, cámbialo también en firestore.rules. */
window.ANDILINI_DUENO = "tavarezparedesluisjose@gmail.com";
