/* ==========================================================================
   CURRÍCULO DE PRIMARIA (1° A 6° GRADO) - ASTROAULA
   ========================================================================== */
window.CURRICULUM_PRIMARY = [
    {
        grade: 1,
        title: "1er Grado",
        age: "6 - 7 años",
        planet: "Planeta Semilla",
        icon: "🌱",
        gradient: "linear-gradient(135deg, #34d399, #059669)",
        badge: { id: "p_grad_1", name: "Explorador de 1er Grado", icon: "🌱" },
        phases: [
            {
                id: "p_1_1",
                title: "Fase 1: Conteo y Números hasta 20",
                icon: "🔢",
                guide: "Contar es asignar un número a cada objeto. El <b>anterior</b> es uno menos (-1) y el <b>posterior</b> es uno más (+1). Comparar ayuda a ver qué grupo tiene más o menos.",
                missions: [
                    { id: "p_1_1_1", title: "Contar Objetos", type: "g1_count" },
                    { id: "p_1_1_2", title: "Anterior y Posterior", type: "g1_prev_next" },
                    { id: "p_1_1_3", title: "Mayor, Menor o Igual", type: "g1_compare" }
                ]
            },
            {
                id: "p_1_2",
                title: "Fase 2: Primeras Sumas",
                icon: "➕",
                guide: "Sumar es reunir dos cantidades. Si falta un sumando como <b>? + 4 = 9</b>, cuenta cuánto falta desde 4 hasta 9.",
                missions: [
                    { id: "p_1_2_1", title: "Sumas Visuales hasta 10", type: "g1_add_visual" },
                    { id: "p_1_2_2", title: "Sumas Mentales hasta 20", type: "g1_add_20" },
                    { id: "p_1_2_3", title: "El Número Misterioso", type: "g1_missing_add" }
                ]
            },
            {
                id: "p_1_3",
                title: "Fase 3: Primeras Restas y Reto Final",
                icon: "➖",
                guide: "Restar es quitar elementos o retroceder pasos. Demuestra lo aprendido en el reto final de 1er grado.",
                missions: [
                    { id: "p_1_3_1", title: "Restas hasta 10", type: "g1_sub_10" },
                    { id: "p_1_3_2", title: "Restas hasta 20", type: "g1_sub_20" },
                    { id: "p_1_3_3", title: "👑 Jefe Final 1er Grado", type: "g1_boss" }
                ]
            }
        ]
    },
    {
        grade: 2,
        title: "2do Grado",
        age: "7 - 8 años",
        planet: "Isla Decena",
        icon: "🏝️",
        gradient: "linear-gradient(135deg, #38bdf8, #2563eb)",
        badge: { id: "p_grad_2", name: "Capitán de 2do Grado", icon: "🏝️" },
        phases: [
            {
                id: "p_2_1",
                title: "Fase 1: Números hasta 100",
                icon: "🧱",
                guide: "Una <b>Decena (D)</b> equivale a 10 unidades. En las series, observa de cuánto en cuánto avanza cada salto.",
                missions: [
                    { id: "p_2_1_1", title: "Decenas y Unidades", type: "g2_place_value" },
                    { id: "p_2_1_2", title: "Series de 2, 5 y 10", type: "g2_series" },
                    { id: "p_2_1_3", title: "Comparación hasta 100", type: "g2_compare_100" }
                ]
            },
            {
                id: "p_2_2",
                title: "Fase 2: Sumas y Restas de 2 Cifras",
                icon: "🧮",
                guide: "Resuelve primero las unidades y luego las decenas. Si las unidades suman 10 o más, llevas 1 decena.",
                missions: [
                    { id: "p_2_2_1", title: "Sumas sin Llevar", type: "g2_add_nocarry" },
                    { id: "p_2_2_2", title: "Restas sin Prestar", type: "g2_sub_noborrow" },
                    { id: "p_2_2_3", title: "Sumas y Restas con Llevadas", type: "g2_carry_borrow" }
                ]
            },
            {
                id: "p_2_3",
                title: "Fase 3: Dobles, Mitades y Tablas Base",
                icon: "✨",
                guide: "El <b>doble</b> es sumar dos veces (×2) y la <b>mitad</b> es partir en dos partes iguales (÷2).",
                missions: [
                    { id: "p_2_3_1", title: "Dobles y Mitades", type: "g2_doubles_halves" },
                    { id: "p_2_3_2", title: "Tablas del 2, 5 y 10", type: "g2_tables_2_5_10" },
                    { id: "p_2_3_3", title: "👑 Jefe Final 2do Grado", type: "g2_boss" }
                ]
            }
        ]
    },
    {
        grade: 3,
        title: "3er Grado",
        age: "8 - 9 años",
        planet: "Reino Multiplicador",
        icon: "🏰",
        gradient: "linear-gradient(135deg, #fbbf24, #ea580c)",
        badge: { id: "p_grad_3", name: "Caballero de 3er Grado", icon: "🏰" },
        phases: [
            {
                id: "p_3_1",
                title: "Fase 1: Números hasta 1,000",
                icon: "💯",
                guide: "Una <b>Centena (C)</b> equivale a 100 unidades. Identifica qué operación resuelve cada situación cotidiana.",
                missions: [
                    { id: "p_3_1_1", title: "Centenas, Decenas y Unidades", type: "g3_place_1000" },
                    { id: "p_3_1_2", title: "Sumas y Restas de 3 Cifras", type: "g3_add_sub_3d" },
                    { id: "p_3_1_3", title: "Problemas Cotidianos", type: "g3_word_problems" }
                ]
            },
            {
                id: "p_3_2",
                title: "Fase 2: Tablas de Multiplicar",
                icon: "⚔️",
                guide: "Multiplicar es sumar grupos iguales. Recuerda que el orden de los factores no altera el producto.",
                missions: [
                    { id: "p_3_2_1", title: "Tablas del 3, 4 y 6", type: "g3_tables_3_4_6" },
                    { id: "p_3_2_2", title: "Tablas del 7, 8 y 9", type: "g3_tables_7_8_9" },
                    { id: "p_3_2_3", title: "Reto de Todas las Tablas", type: "g3_tables_all" }
                ]
            },
            {
                id: "p_3_3",
                title: "Fase 3: División y Fracciones Visuales",
                icon: "🍕",
                guide: "Dividir es repartir en partes iguales. En una fracción, el denominador indica el total de partes y el numerador las seleccionadas.",
                missions: [
                    { id: "p_3_3_1", title: "Reparto Exacto (División)", type: "g3_div_basic" },
                    { id: "p_3_3_2", title: "Fracciones Visuales", type: "g3_fractions_visual" },
                    { id: "p_3_3_3", title: "👑 Jefe Final 3er Grado", type: "g3_boss" }
                ]
            }
        ]
    },
    {
        grade: 4,
        title: "4to Grado",
        age: "9 - 10 años",
        planet: "Estación Órbita",
        icon: "🛰️",
        gradient: "linear-gradient(135deg, #8b5cf6, #4338ca)",
        badge: { id: "p_grad_4", name: "Comandante de 4to Grado", icon: "🛰️" },
        phases: [
            {
                id: "p_4_1",
                title: "Fase 1: Multiplicación y Propiedades",
                icon: "⚡",
                guide: "Multiplicar por 10, 100 o 1000 agrega ceros. Con la propiedad distributiva puedes descomponer números para calcular más rápido.",
                missions: [
                    { id: "p_4_1_1", title: "Multiplicar por 10, 100 y 1000", type: "g4_mult_zeros" },
                    { id: "p_4_1_2", title: "2 Cifras por 1 Cifra", type: "g4_mult_2x1" },
                    { id: "p_4_1_3", title: "Propiedad Distributiva", type: "g4_distributive" }
                ]
            },
            {
                id: "p_4_2",
                title: "Fase 2: Divisiones, Múltiplos y 2 Pasos",
                icon: "➗",
                guide: "Un múltiplo resulta de multiplicar un número por otro entero. En problemas de dos pasos, resuelve primero el agrupamiento o multiplicación.",
                missions: [
                    { id: "p_4_2_1", title: "Divisiones Exactas", type: "g4_div_exact" },
                    { id: "p_4_2_2", title: "Múltiplos", type: "g4_mult_div" },
                    { id: "p_4_2_3", title: "Problemas de 2 Pasos", type: "g4_two_step" }
                ]
            },
            {
                id: "p_4_3",
                title: "Fase 3: Fracciones y Perímetro",
                icon: "📐",
                guide: "Para sumar fracciones con igual denominador, suma solo los numeradores. El perímetro es el contorno total de la figura.",
                missions: [
                    { id: "p_4_3_1", title: "Suma de Fracciones Homogéneas", type: "g4_frac_ops" },
                    { id: "p_4_3_2", title: "Perímetro de Polígonos", type: "g4_perimeter" },
                    { id: "p_4_3_3", title: "👑 Jefe Final 4to Grado", type: "g4_boss" }
                ]
            }
        ]
    },
    {
        grade: 5,
        title: "5to Grado",
        age: "10 - 11 años",
        planet: "Nebulosa Decimal",
        icon: "🌌",
        gradient: "linear-gradient(135deg, #ec4899, #be123c)",
        badge: { id: "p_grad_5", name: "Almirante de 5to Grado", icon: "🌌" },
        phases: [
            {
                id: "p_5_1",
                title: "Fase 1: Fracciones y Decimales",
                icon: "🔟",
                guide: "Una fracción se convierte a decimal dividiendo numerador entre denominador. Compara decimales alineando posiciones.",
                missions: [
                    { id: "p_5_1_1", title: "Fracciones a Decimales", type: "g5_frac_to_dec" },
                    { id: "p_5_1_2", title: "Suma de Decimales", type: "g5_dec_add_sub" },
                    { id: "p_5_1_3", title: "Comparar Decimales", type: "g5_dec_compare" }
                ]
            },
            {
                id: "p_5_2",
                title: "Fase 2: Jerarquía, Potencias y MCM",
                icon: "🔋",
                guide: "Resuelve primero multiplicaciones y divisiones antes que sumas y restas. Una potencia indica cuántas veces se multiplica la base.",
                missions: [
                    { id: "p_5_2_1", title: "Jerarquía de Operaciones", type: "g5_pemdas" },
                    { id: "p_5_2_2", title: "Cuadrados y Cubos", type: "g5_powers" },
                    { id: "p_5_2_3", title: "Mínimo Común Múltiplo", type: "g5_lcm_gcd" }
                ]
            },
            {
                id: "p_5_3",
                title: "Fase 3: Áreas y Regla de Tres",
                icon: "📏",
                guide: "El área del triángulo es (base × altura) ÷ 2. En proporcionalidad directa, calcula el valor unitario o aplica regla de tres.",
                missions: [
                    { id: "p_5_3_1", title: "Área de Triángulos", type: "g5_areas" },
                    { id: "p_5_3_2", title: "Proporcionalidad Directa", type: "g5_rule_of_three" },
                    { id: "p_5_3_3", title: "👑 Jefe Final 5to Grado", type: "g5_boss" }
                ]
            }
        ]
    },
    {
        grade: 6,
        title: "6to Grado",
        age: "11 - 12 años",
        planet: "Galaxia Maestra",
        icon: "🎓",
        gradient: "linear-gradient(135deg, #f59e0b, #dc2626)",
        badge: { id: "p_grad_6", name: "Graduado de Primaria", icon: "🎓" },
        phases: [
            {
                id: "p_6_1",
                title: "Fase 1: Porcentajes y Razones",
                icon: "💯",
                guide: "El 50% equivale a la mitad, el 25% a un cuarto y el 10% a dividir entre 10. Las razones comparan cantidades proporcionales.",
                missions: [
                    { id: "p_6_1_1", title: "Porcentajes Clave", type: "g6_percent_basic" },
                    { id: "p_6_1_2", title: "Descuentos Porcentuales", type: "g6_discounts" },
                    { id: "p_6_1_3", title: "Razones y Proporciones", type: "g6_ratios" }
                ]
            },
            {
                id: "p_6_2",
                title: "Fase 2: Ecuaciones, Enteros y Patrones",
                icon: "⚖️",
                guide: "Despeja la incógnita aplicando la operación inversa. En enteros, sumar un positivo avanza a la derecha.",
                missions: [
                    { id: "p_6_2_1", title: "Ecuaciones Simples (x)", type: "g6_equations" },
                    { id: "p_6_2_2", title: "Enteros Positivos y Negativos", type: "g6_integers" },
                    { id: "p_6_2_3", title: "Patrones Numéricos", type: "g6_patterns" }
                ]
            },
            {
                id: "p_6_3",
                title: "Fase 3: Volumen, Estadística y Cierre",
                icon: "🏆",
                guide: "El volumen de un prisma rectangular es largo × ancho × alto. El promedio se obtiene sumando los datos y dividiendo entre su cantidad.",
                missions: [
                    { id: "p_6_3_1", title: "Volumen de Prismas", type: "g6_vol_circle" },
                    { id: "p_6_3_2", title: "Promedio de Datos", type: "g6_stats_prob" },
                    { id: "p_6_3_3", title: "👑 Examen Final de Primaria", type: "g6_boss" }
                ]
            }
        ]
    }
];
