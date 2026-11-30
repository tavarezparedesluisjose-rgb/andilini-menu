/* =========================================================
   MENÚ BASE DE ANDILINI — textos, fotos y precios iniciales.
   Precios, "agotado" y "más pedida" se cambian desde el panel del
   operador (operador.html); lo de aquí es el valor por defecto.
   ========================================================= */
window.ANDILINI_MENU = {
  negocio: "Andilini Pizzería",
  whatsapp: "",            // número con código de país, solo dígitos. Ej: "18095551234". Vacío = la comanda se muestra al mesero
  instagram: "",           // usuario sin @. Ej: "andilinipizzeria"
  wifi: { red: "", clave: "" },
  direccion: "",           // Ej: "Calle Principal #12, Santiago"
  horario: "",             // Ej: "Lun a Dom · 4:00 p.m. – 11:00 p.m."
  telefono: "",
  mapa: "",                // enlace de Google Maps
  tasaUSD: 63,             // RD$ por 1 US$ (para mostrar precios en dólares)
  impuestos: { itbis: .18, propina: .10 }, // ley dominicana: se suman en la cuenta
  categorias: [
    { id: "clasicas",   es: "Clásicas",        en: "Classics",        img: "img/clasica.webp" },
    { id: "especiales", es: "Especiales",      en: "Specials",        img: "img/especial.webp" },
    { id: "dulce",      es: "Calzone y dulce", en: "Calzone & sweet", img: "img/calzone.webp" },
    { id: "bebidas",    es: "Bebidas",         en: "Drinks",          emoji: "🥤" }
  ],
  // agotado:true muestra la etiqueta AGOTADO. top:true muestra "LA MÁS PEDIDA".
  // ing = lo que se puede quitar. extra = precio por adicional (0 = sin adicionales). incl = adicionales incluidos gratis.
  productos: [
    { id:"clasica", c:"clasicas", es:"Andilini Clásica", en:"Andilini Classic", precio:700, img:"img/clasica.webp", tile:"#ffd9c2,#ff9f7a", extra:80, incl:1,
      d_es:"Pizza mediana con un ingrediente extra a tu elección.", d_en:"Medium pizza with one extra topping of your choice.", ing:["Queso mozzarella","Salsa de tomate"] },
    { id:"pollo", c:"clasicas", es:"Pizza de Pollo", en:"Chicken Pizza", precio:800, img:"img/pollo.webp", tile:"#ffe8b8,#ffc061", extra:80,
      d_es:"Pizza mediana de pollo con queso.", d_en:"Medium chicken pizza with cheese.", ing:["Pollo","Queso mozzarella","Salsa de tomate"] },
    { id:"hawaiana", c:"clasicas", es:"Andilini Hawaiana", en:"Andilini Hawaiian", precio:850, img:"img/hawaiana.webp", tile:"#fff1b0,#ffd23f", extra:80, top:true,
      d_es:"La internacional de siempre: piña, jamón y queso.", d_en:"The classic: pineapple, ham and cheese.", ing:["Piña","Jamón","Queso mozzarella"] },
    { id:"cuatroquesos", c:"clasicas", es:"Cuatro Quesos", en:"Four Cheese", precio:950, img:"img/cuatroquesos.webp", tile:"#fdf0d5,#f4cf86", extra:80,
      d_es:"Queso, mozzarella, cheddar, rúcula y burrata.", d_en:"Cheese, mozzarella, cheddar, arugula and burrata.", ing:["Mozzarella","Cheddar","Rúcula","Burrata"] },
    { id:"ejecutivo", c:"clasicas", es:"Andilini Ejecutivo", en:"Andilini Executive", precio:350, img:"img/ejecutivo.webp", tile:"#ffd2cc,#ff8a7a", extra:47,
      d_es:"Pizza regular de 4 pedazos con los ingredientes de tu preferencia.", d_en:"Regular 4-slice pizza with the toppings you like.", ing:["Queso mozzarella","Salsa de tomate"] },
    { id:"carnes", c:"especiales", es:"Especial Carnes", en:"Meat Lovers", precio:1100, img:"img/carnes.webp", tile:"#ffcfc4,#f7735b", extra:80, top:true,
      d_es:"Queso, tocineta, carne, pepperoni, jamón y salchicha italiana.", d_en:"Cheese, bacon, beef, pepperoni, ham and Italian sausage.", ing:["Tocineta","Carne","Pepperoni","Jamón","Salchicha italiana"] },
    { id:"especial", c:"especiales", es:"Andilini Especial", en:"Andilini Special", precio:1250, img:"img/especial.webp", tile:"#d9f2d0,#8fd47a", extra:80,
      d_es:"Vegetariana: maíz, ajíes, cebolla, aceitunas negras y hongos.", d_en:"Vegetarian: corn, peppers, onion, black olives and mushrooms.", ing:["Maíz","Ajíes","Cebolla","Aceitunas negras","Hongos"] },
    { id:"burger", c:"especiales", es:"Andilini Burger", en:"Andilini Burger", precio:850, img:"img/burger.webp", tile:"#ffe0c7,#ffab6b", extra:80,
      d_es:"Mozzarella, cheddar, tomate, cebolla y carne de hamburguesa.", d_en:"Mozzarella, cheddar, tomato, onion and burger beef.", ing:["Cheddar","Tomate","Cebolla","Carne de hamburguesa"] },
    { id:"mexicana", c:"especiales", es:"Pizza Mexicana", en:"Mexican Pizza", precio:950, img:"img/mexicana.webp", tile:"#ffd6b3,#ff8c3a", extra:80,
      d_es:"Pepperoni, salchicha italiana, ají morrón, pimienta roja, cebolla y nachos.", d_en:"Pepperoni, Italian sausage, bell pepper, red pepper flakes, onion and nachos.", ing:["Pepperoni","Salchicha italiana","Ají morrón","Pimienta roja","Cebolla","Nachos"] },
    { id:"dominicana", c:"especiales", es:"Pizza Dominicana", en:"Dominican Pizza", precio:950, img:"img/dominicana.webp", tile:"#cfe3ff,#ff9aa5", extra:80,
      d_es:"Plátano maduro, tocineta, res, cheddar, mozzarella y aguacate.", d_en:"Sweet plantain, bacon, beef, cheddar, mozzarella and avocado.", ing:["Plátano maduro","Tocineta","Res","Cheddar","Aguacate"] },
    { id:"bufalo", c:"especiales", es:"Pizza Búfalo", en:"Buffalo Pizza", precio:800, img:"img/bufalo.webp", tile:"#f3dccb,#c98a5b", extra:80,
      d_es:"Mozzarella, salsa BBQ, pollo y cebolla.", d_en:"Mozzarella, BBQ sauce, chicken and onion.", ing:["Salsa BBQ","Pollo","Cebolla"] },
    { id:"calzone", c:"dulce", es:"Calzone", en:"Calzone", img:"img/calzone.webp", tile:"#fbe3c4,#e8b06a", extra:0,
      tamanos:[{es:"Pequeño",en:"Small",d:"4 pedazos",p:550},{es:"Mediano",en:"Medium",d:"8 pedazos",p:750}],
      d_es:"Calzone de queso mozzarella y queso ricotta, dorado al horno.", d_en:"Mozzarella and ricotta calzone, baked golden.", ing:["Mozzarella","Ricotta"] },
    { id:"dulce", c:"dulce", es:"Pizza Dulce", en:"Sweet Pizza", precio:450, img:"img/dulce.webp", tile:"#f1ddcf,#b9805c", extra:0,
      d_es:"Pizza personal rellena de Nutella, para los amantes del dulce.", d_en:"Personal pizza filled with Nutella, for sweet lovers.", ing:["Malvaviscos"] },
    { id:"corona", c:"bebidas", es:"Corona", en:"Corona", precio:225, emoji:"🍺", tile:"#fff3c4,#ffd84d", d_es:"Cerveza bien fría.", d_en:"Ice-cold beer." },
    { id:"presidente", c:"bebidas", es:"Presidente", en:"Presidente", precio:200, emoji:"🍺", tile:"#d7f0dc,#6cc583", top:true, d_es:"La cerveza dominicana, vestida de novia.", d_en:"The Dominican beer, ice cold." },
    { id:"modelo", c:"bebidas", es:"Modelo", en:"Modelo", precio:225, emoji:"🍺", tile:"#fbe7c6,#e9b45c", d_es:"Cerveza bien fría.", d_en:"Ice-cold beer." },
    { id:"smirnoff", c:"bebidas", es:"Smirnoff Ice", en:"Smirnoff Ice", precio:225, emoji:"🍹", tile:"#e3e9ff,#9fb2ff", d_es:"Bebida preparada, bien fría.", d_en:"Ready-to-drink, ice cold." },
    { id:"agua", c:"bebidas", es:"Agua", en:"Water", precio:50, emoji:"💧", tile:"#dff4ff,#8fd3ff", d_es:"Botella de agua.", d_en:"Bottled water." },
    { id:"refresco", c:"bebidas", es:"Refresco", en:"Soda", precio:50, emoji:"🥤", tile:"#ffe0e3,#ff8e9b", d_es:"Refresco en lata.", d_en:"Canned soda." }
  ],
  adicionales: ["Carne de res","Pepperoni","Jamón","Doble queso","Tomate fresco","Maíz","Salchicha italiana","Tocineta","Hongos","Aceitunas negras"],
  acompanar: ["presidente","refresco","agua","dulce","corona"] // sugerencias "Acompáñalo con"
};
