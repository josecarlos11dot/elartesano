// === IMÁGENES ===
export const IMG = {
  smoothies: [
    "assets/img/mango.jpeg",
    "assets/img/berrie.jpeg",
    "assets/img/verde.jpeg",
    "assets/img/rojo.jpeg",
    "assets/img/matcha.jpeg",
    "assets/img/frutos_rojos.jpeg"
  ],
  bebidas:    "assets/img/refrescos.jpg",
  ensaladas:  "assets/img/ensalada.jpeg",
  focaccias:  "assets/img/focaccia.jpeg",
  sandwiches: "assets/img/sandwiches.jpeg",
  pizzapita:  "assets/img/pizza.jpeg"
};


// === DATOS ===
export const DATA = {
  smoothies: [
    { id:"sm_mango", nombre:"Mango", desc:"Mango natural" },
    { id:"sm_berryyog", nombre:"Berrie Yogurth*", desc:"Blueberries, plátano, crema de cacahuate sin azúcar y yogurth" },
    { id:"sm_verde", nombre:"Verde*", desc:"Piña, manzana, pepino, apio, jengibre y espinaca" },
    { id:"sm_betabel", nombre:"Betabel*", desc:"Betabel, fresa y apio" },
    { id:"sm_matcha", nombre:"Matcha", desc:"Con leche entera, deslactosada o kéfir" },
    { id:"sm_frutos", nombre:"Frutos rojos", desc:"Fresa, blueberries, zarzamora y frambuesa" },
    { id:"sm_pinacoco", nombre:"Piña–Coco Yogurth*", desc:"Piña, mango, coco y yogurth sin azúcar" },
    { id:"sm_banana", nombre:"Banana–Dátil*", desc:"Plátano, avena, dátil, cocoa y crema de cacahuate" }
  ],
  bebidas: [
    { id:"b_refresco", nombre:"Refresco", precio:30 },
    { id:"b_aguadeldia", nombre:"Vaso de agua del día", precio:30 },
    { id:"b_te", nombre:"Té", precio:18 },
    { id:"b_agua_ch", nombre:"Botella de agua (chica)", precio:10 },
    { id:"b_agua_gr", nombre:"Botella de agua (grande)", precio:20 },
    { id:"b_pellegrino", nombre:"San Pellegrino", precio:35 },
    { id:"b_perrier", nombre:"Perrier", precio:38 },
    { id:"b_manzanaesp", nombre:"Jugo manzana espumoso", precio:45 },
    { id:"b_americano", nombre:"Café americano", precio:30 },
    { id:"b_capuchino", nombre:"Capuchino", precio:35 },
    { id:"b_mocca", nombre:"Mocca", precio:40 },
    { id:"b_latte", nombre:"Latte frío o caliente", precio:40 }
  ],
  ensaladas: [
    { id:"ens_art_ch", nombre:"Ensalada Artesano (Chica)", precio:75, desc:"Lechuga, jitomate, pepino, germen de alfalfa, mix de nueces, arándanos, cebolla morada y fresas" },
    { id:"ens_art_gr", nombre:"Ensalada Artesano (Grande)", precio:120, desc:"Lechuga, jitomate, pepino, germen de alfalfa, mix de nueces, arándanos, cebolla morada y fresas" },
    { id:"ens_griega", nombre:"Griega", precio:170, desc:"Lechuga, jitomate, pepino, pimiento verde, aceituna negra, cebolla morada y queso feta" },
    { id:"ens_azul", nombre:"Azul", precio:170, desc:"Lechuga, jitomate, queso azul, nuez garapiñada, uvas, fresas, cebolla morada, AOVE, balsámico, miel mostaza" },
    { id:"ens_higocabra", nombre:"Higo–Cabra", precio:170, desc:"Lechuga, arúgula, jamón serrano, higos, jitomate, cebolla morada, queso de cabra, miel y balsámico" },
    { id:"ens_alcachofa", nombre:"Alcachofa", precio:180, desc:"Lechuga, arúgula, alcachofa, tomates deshidratados, queso feta, manchego, cebolla, nueces, alcaparras, aceite de olivo" },
    { id:"ens_betabel", nombre:"Betabel", precio:170, desc:"Lechuga, arúgula, betabel, pepino, queso de cabra, nueces, cebolla morada, aceite de olivo y balsámico" }
  ],
  ensaladasExtras: [
    { id:"ex_aguacate",   nombre:"Aguacate",             precio:20 },
    { id:"ex_atun",       nombre:"Atún",                 precio:25 },
    { id:"ex_salmon",     nombre:"Salmón ahumado",       precio:35 },
    { id:"ex_cabra",      nombre:"Queso de cabra",       precio:18 },
    { id:"ex_pavo",       nombre:"Pechuga de Pavo",      precio:20 },
    { id:"ex_panela",     nombre:"Queso panela",         precio:25 },
    { id:"ex_manchego",   nombre:"Queso manchego",       precio:15 },
    { id:"ex_champ",      nombre:"Champiñones al grill", precio:20 }
  ],
  focaccias: [
    { id:"f_americana", nombre:"Americana", precio:150, desc:"Pastrami, roasted beef, champiñones a la parrilla y queso suizo" },
    { id:"f_ternera", nombre:"Ternera", precio:150, desc:"Pastel de ternera, jamón de pierna extra fino, mozzarella, manchego, gouda" },
    { id:"f_higo", nombre:"Higo", precio:150, desc:"Jamón serrano, manchego, queso de oveja, higos caramelizados" },
    { id:"f_mexicana", nombre:"La Mexicana", precio:160, desc:"Pavo, jamón con miel, salami calabrese, manchego, tomate deshidratado, panela, aguacate" },
    { id:"f_capresse", nombre:"Capresse", precio:150, desc:"Mozzarella fresca, pesto, jitomate, balsámico, aceitunas negras y aceite de olivo" },
    { id:"f_pesto", nombre:"Pesto", precio:150, desc:"Jamón serrano, chorizo pamplona, provolone ahumado, manchego, cabra y pesto" },
    { id:"f_burrata", nombre:"Burrata", precio:200, desc:"Queso burrata, pesto, jitomate, tomate deshidratado, balsámico y aceite de olivo" },
    { id:"f_alcachofa", nombre:"Alcachofa", precio:160, desc:"Jamón de pierna, salami, soppressata, alcachofas braseadas y grana padano" },
    { id:"f_salmon", nombre:"Salmón", precio:180, desc:"Salmón ahumado, queso de cabra y aceitunas" },
    { id:"f_veggie", nombre:"Veggie", precio:150, desc:"Champiñones, pimientos asados y queso suizo" },
    { id:"f_nutella", nombre:"Nutella", precio:150, desc:"Nutella, fresas y nueces" }
  ],
  focacciasExtras: [
    { id:"ex_f_queso",     nombre:"Queso extra",            precio:15 },
    { id:"ex_f_jserrano",  nombre:"Jamón serrano extra",    precio:30 },
    { id:"ex_f_pesto",     nombre:"Pesto extra",            precio:12 },
    { id:"ex_f_tomdes",    nombre:"Tomate deshidratado",    precio:12 },
    { id:"ex_f_aceitunas", nombre:"Aceitunas",              precio:10 },
    { id:"ex_f_arugula",   nombre:"Arúgula",                precio:10 },
    { id:"ex_f_champ",     nombre:"Champiñones",            precio:15 }
  ],
  sandwiches: [
    { id:"s_ligero", nombre:"Ligero", precio:85, desc:"Pavo, queso panela y aguacate" },
    { id:"s_veggie", nombre:"Veggie", precio:85, desc:"Champiñones al grill con queso suizo" },
    { id:"s_atun", nombre:"Atún", precio:85, desc:"Atún en agua, queso panela y aguacate" },
    { id:"s_espanol", nombre:"Español", precio:90, desc:"Jamón serrano con queso manchego" },
    { id:"s_iberico", nombre:"Ibérico", precio:80, desc:"Chorizo pamplona, salami soppressata y queso manchego" },
    { id:"s_americano", nombre:"Americano", precio:90, desc:"Roast beef, queso suizo y manchego" },
    { id:"s_nordico", nombre:"Nórdico", precio:95, desc:"Salmón ahumado, queso crema, aceitunas y cebolla morada" },
    { id:"s_especial", nombre:"Especial Arte-Sano", precio:85, desc:"Mezcla de quesos, aderezo especial, jamón de pierna ahumado con miel, chiles en vinagre y toque de mantequilla" },
    { id:"s_combo", nombre:"Hazlo combo +75", precio:75, desc:"Agua del día + (Macarrones con queso / Ensalada chica / Postre del día +$40)" }
  ],
  pizzapita: [
    { id:"p_margarita", nombre:"Margarita", precio:75, desc:"Jitomate, albahaca y mozzarella" },
    { id:"p_veggie", nombre:"Veggie", precio:80, desc:"Champiñones, pimientos, cebolla morada y mozzarella" },
    { id:"p_carnes", nombre:"Carnes frías", precio:85, desc:"Salami, pepperoni, jamón con miel, jamón de pavo y mozzarella" },
    { id:"p_3q", nombre:"3 quesos", precio:75, desc:"Cabra, provolone y mozzarella" },
    { id:"p_jserrano", nombre:"Jamón serrano", precio:90, desc:"Jamón serrano, albahaca y mozzarella" },
    { id:"p_salmon", nombre:"Salmón", precio:90, desc:"Salmón ahumado, aceitunas, cebolla morada, queso crema y mozzarella" },
    { id:"p_burrata", nombre:"Burrata", precio:200, desc:"Queso burrata, jamón serrano, arúgula e higos" },
    { id:"p_3qesp", nombre:"3 quesos especial", precio:80, desc:"Jamón con miel, cabra, provolone y mozzarella" },
    { id:"p_pepperoni", nombre:"Pepperoni", precio:75, desc:"Pepperoni, champiñones y mozzarella" },
    { id:"p_bluecheese", nombre:"Bluecheese", precio:90, desc:"Queso azul, higos cristalizados y mozzarella" },
    { id:"p_pesto", nombre:"Pesto", precio:90, desc:"Cabra, chorizo pamplona, pesto y tomates cherry" },
    { id:"p_blueberries", nombre:"Blue-berries", precio:70, desc:"Queso de cabra, blueberries" }
  ],
  pizzapitaExtras: [
    { id:"ex_p_queso",     nombre:"Queso extra",       precio:15 },
    { id:"ex_p_pepperoni", nombre:"Pepperoni extra",   precio:20 },
    { id:"ex_p_champ",     nombre:"Champiñones",       precio:15 },
    { id:"ex_p_aceitunas", nombre:"Aceitunas",         precio:10 },
    { id:"ex_p_cebolla",   nombre:"Cebolla morada",    precio:8 },
    { id:"ex_p_pesto",     nombre:"Pesto extra",       precio:12 },
    { id:"ex_p_jserrano",  nombre:"Jamón serrano",     precio:30 },
    { id:"ex_p_arugula",   nombre:"Arúgula",           precio:10 }
  ]
};
