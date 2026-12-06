/* ==========================================================================
   CURRÍCULO DE BACHILLERATO / SECUNDARIA (1° A 6° AÑO) - ASTROAULA
   ========================================================================== */
window.CURRICULUM_SECONDARY = [
    {
        grade: 1,
        title: "1er Año Bachillerato",
        age: "12 - 13 años",
        planet: "Laboratorio Entero",
        icon: "⚛️",
        gradient: "linear-gradient(135deg, #0284c7, #1d4ed8)",
        badge: { id: "s_grad_1", name: "Investigador de 1er Año", icon: "⚛️" },
        phases: [
            {
                id: "s_1_1",
                title: "Fase 1: Números Enteros (ℤ) y Valor Absoluto",
                icon: "🌡️",
                guide: "El valor absoluto |a| representa la distancia desde 0 (siempre ≥ 0). Al sumar enteros de distinto signo, resta magnitudes y conserva el signo del mayor.",
                missions: [
                    { id: "s_1_1_1", title: "Operaciones con Enteros", type: "m1_integers" },
                    { id: "s_1_1_2", title: "Valor Absoluto y Orden", type: "m1_abs_val" },
                    { id: "s_1_1_3", title: "Variaciones en Contexto", type: "m1_temp_delta" }
                ]
            },
            {
                id: "s_1_2",
                title: "Fase 2: Potenciación, Raíces y Divisibilidad",
                icon: "📐",
                guide: "Leyes de potencias: aᵐ · aⁿ = aᵐ⁺ⁿ y (aᵐ)ⁿ = aᵐⁿ. Una raíz cuadrada principal √(x²) = x para x ≥ 0.",
                missions: [
                    { id: "s_1_2_1", title: "Leyes de Exponentes", type: "m1_exp_laws" },
                    { id: "s_1_2_2", title: "Raíces Exactas y Potencias", type: "m1_roots" },
                    { id: "s_1_2_3", title: "MCD y MCM Aplicado", type: "m1_gcd_lcm" }
                ]
            },
            {
                id: "s_1_3",
                title: "Fase 3: Ecuaciones Lineales y Geometría Plana",
                icon: "📏",
                guide: "En ecuaciones de primer grado, aísla x operando ambos lados. Ángulos suplementarios suman 180° y complementarios suman 90°.",
                missions: [
                    { id: "s_1_3_1", title: "Ecuaciones de 1er Grado", type: "m1_lin_eq" },
                    { id: "s_1_3_2", title: "Ángulos y Triángulos", type: "m1_angles" },
                    { id: "s_1_3_3", title: "👑 Evaluación 1er Año", type: "m1_boss" }
                ]
            }
        ]
    },
    {
        grade: 2,
        title: "2do Año Bachillerato",
        age: "13 - 14 años",
        planet: "Observatorio Racional",
        icon: "🔭",
        gradient: "linear-gradient(135deg, #0d9488, #0369a1)",
        badge: { id: "s_grad_2", name: "Analista de 2do Año", icon: "🔭" },
        phases: [
            {
                id: "s_2_1",
                title: "Fase 1: Racionales (ℚ) y Fracciones",
                icon: "➗",
                guide: "Para multiplicar fracciones, multiplica numeradores y denominadores. Para dividir, multiplica por el recíproco.",
                missions: [
                    { id: "s_2_1_1", title: "Multiplicación y División de Fracciones", type: "m2_frac_muldiv" },
                    { id: "s_2_1_2", title: "Suma y Resta con Distinto Denominador", type: "m2_frac_addsub" },
                    { id: "s_2_1_3", title: "Fracciones y Notación Decimal", type: "m2_frac_dec" }
                ]
            },
            {
                id: "s_2_2",
                title: "Fase 2: Expresiones Algebraicas",
                icon: "🧮",
                guide: "Reduce términos semejantes sumando coeficientes de la misma variable y grado. Evalúa sustituyendo el valor numérico.",
                missions: [
                    { id: "s_2_2_1", title: "Reducción de Términos Semejantes", type: "m2_like_terms" },
                    { id: "s_2_2_2", title: "Valor Numérico de Expresiones", type: "m2_eval_expr" },
                    { id: "s_2_2_3", title: "Producto de Monomios", type: "m2_monomial_prod" }
                ]
            },
            {
                id: "s_2_3",
                title: "Fase 3: Proporcionalidad y Estadística",
                icon: "📊",
                guide: "En proporcionalidad directa, y/x es constante; en inversa, x·y es constante. La moda es el dato más frecuente.",
                missions: [
                    { id: "s_2_3_1", title: "Proporción Directa e Inversa", type: "m2_prop" },
                    { id: "s_2_3_2", title: "Media, Mediana y Moda", type: "m2_stats_basic" },
                    { id: "s_2_3_3", title: "👑 Evaluación 2do Año", type: "m2_boss" }
                ]
            }
        ]
    },
    {
        grade: 3,
        title: "3er Año Bachillerato",
        age: "14 - 15 años",
        planet: "Núcleo Algebraico",
        icon: "🧬",
        gradient: "linear-gradient(135deg, #4f46e5, #0284c7)",
        badge: { id: "s_grad_3", name: "Especialista de 3er Año", icon: "🧬" },
        phases: [
            {
                id: "s_3_1",
                title: "Fase 1: Productos Notables y Factorización",
                icon: "🧩",
                guide: "(a + b)² = a² + 2ab + b² y a² - b² = (a - b)(a + b). Factorizar es expresar un polinomio como producto de factores.",
                missions: [
                    { id: "s_3_1_1", title: "Binomio al Cuadrado", type: "m3_sq_binom" },
                    { id: "s_3_1_2", title: "Diferencia de Cuadrados", type: "m3_diff_sq" },
                    { id: "s_3_1_3", title: "Factor Común Algebraico", type: "m3_common_factor" }
                ]
            },
            {
                id: "s_3_2",
                title: "Fase 2: Sistemas Lineales 2×2 y Rectas",
                icon: "📈",
                guide: "La pendiente m entre (x₁,y₁) y (x₂,y₂) es (y₂ - y₁)/(x₂ - x₁). En un sistema 2×2 buscamos (x, y) que cumpla ambas ecuaciones.",
                missions: [
                    { id: "s_3_2_1", title: "Sistemas de Ecuaciones 2×2", type: "m3_sys_2x2" },
                    { id: "s_3_2_2", title: "Pendiente de una Recta", type: "m3_slope" },
                    { id: "s_3_2_3", title: "Evaluación de Función Lineal", type: "m3_lin_func" }
                ]
            },
            {
                id: "s_3_3",
                title: "Fase 3: Teorema de Pitágoras y Reto",
                icon: "🔺",
                guide: "En todo triángulo rectángulo: a² + b² = c², donde c es la hipotenusa (lado opuesto al ángulo de 90°).",
                missions: [
                    { id: "s_3_3_1", title: "Teorema de Pitágoras", type: "m3_pythagoras" },
                    { id: "s_3_3_2", title: "Ecuaciones con Paréntesis", type: "m3_eq_parens" },
                    { id: "s_3_3_3", title: "👑 Evaluación 3er Año", type: "m3_boss" }
                ]
            }
        ]
    },
    {
        grade: 4,
        title: "4to Año Bachillerato",
        age: "15 - 16 años",
        planet: "Estación Cuadrática",
        icon: "🛸",
        gradient: "linear-gradient(135deg, #7c3aed, #2563eb)",
        badge: { id: "s_grad_4", name: "Ingeniero de 4to Año", icon: "🛸" },
        phases: [
            {
                id: "s_4_1",
                title: "Fase 1: Ecuaciones Cuadráticas y Raíces",
                icon: "✖️",
                guide: "Una ecuación ax² + bx + c = 0 puede tener hasta dos soluciones reales. Revisa factorización o fórmula general.",
                missions: [
                    { id: "s_4_1_1", title: "Ecuaciones Cuadráticas Factorizables", type: "m4_quad_eq" },
                    { id: "s_4_1_2", title: "Simplificación de Radicales", type: "m4_radicals" },
                    { id: "s_4_1_3", title: "Vértice y Evaluación Cuadrática", type: "m4_quad_eval" }
                ]
            },
            {
                id: "s_4_2",
                title: "Fase 2: Logaritmos y Exponenciales",
                icon: "📉",
                guide: "log_b(a) = c significa que bᶜ = a. Propiedades: log(xy) = log(x) + log(y) y log(xⁿ) = n·log(x).",
                missions: [
                    { id: "s_4_2_1", title: "Definición de Logaritmo", type: "m4_log_def" },
                    { id: "s_4_2_2", title: "Propiedades Logarítmicas", type: "m4_log_props" },
                    { id: "s_4_2_3", title: "Ecuaciones Exponenciales Simples", type: "m4_exp_eq" }
                ]
            },
            {
                id: "s_4_3",
                title: "Fase 3: Trigonometría en Triángulo Rectángulo",
                icon: "📐",
                guide: "En un triángulo rectángulo: sen(θ) = opuesto/hipotenusa, cos(θ) = adyacente/hipotenusa, tan(θ) = opuesto/adyacente.",
                missions: [
                    { id: "s_4_3_1", title: "Razones Trigonométricas Básicas", type: "m4_trig_ratio" },
                    { id: "s_4_3_2", title: "Ángulos Notables (30°, 45°, 60°)", type: "m4_trig_special" },
                    { id: "s_4_3_3", title: "👑 Evaluación 4to Año", type: "m4_boss" }
                ]
            }
        ]
    },
    {
        grade: 5,
        title: "5to Año Bachillerato",
        age: "16 - 17 años",
        planet: "Sector Analítico",
        icon: "🛰️",
        gradient: "linear-gradient(135deg, #0ea5e9, #1e40af)",
        badge: { id: "s_grad_5", name: "Científico de 5to Año", icon: "🛰️" },
        phases: [
            {
                id: "s_5_1",
                title: "Fase 1: Identidades y Radianes",
                icon: "🌀",
                guide: "180° = π rad. Identidad pitagórica fundamental: sen²(θ) + cos²(θ) = 1; además tan(θ) = sen(θ)/cos(θ).",
                missions: [
                    { id: "s_5_1_1", title: "Grados a Radianes y Viceversa", type: "m5_deg_rad" },
                    { id: "s_5_1_2", title: "Identidades Trigonométricas", type: "m5_trig_id" },
                    { id: "s_5_1_3", title: "Resolución Trigonométrica Directa", type: "m5_trig_eval" }
                ]
            },
            {
                id: "s_5_2",
                title: "Fase 2: Geometría Analítica",
                icon: "📍",
                guide: "Distancia entre (x₁,y₁) y (x₂,y₂): √[(x₂-x₁)² + (y₂-y₁)²]. Punto medio: ((x₁+x₂)/2, (y₁+y₂)/2).",
                missions: [
                    { id: "s_5_2_1", title: "Distancia entre Dos Puntos", type: "m5_dist_pts" },
                    { id: "s_5_2_2", title: "Punto Medio y Ecuación de Recta", type: "m5_midpoint" },
                    { id: "s_5_2_3", title: "Circunferencia y Parábola Básica", type: "m5_circle_eq" }
                ]
            },
            {
                id: "s_5_3",
                title: "Fase 3: Sucesiones y Combinatoria",
                icon: "🎲",
                guide: "Sucesión aritmética: aₙ = a₁ + (n-1)d. Combinatoria: C(n,2) = n(n-1)/2 y factorial n!.",
                missions: [
                    { id: "s_5_3_1", title: "Término General de Sucesiones", type: "m5_seq" },
                    { id: "s_5_3_2", title: "Factoriales y Combinaciones", type: "m5_comb" },
                    { id: "s_5_3_3", title: "👑 Evaluación 5to Año", type: "m5_boss" }
                ]
            }
        ]
    },
    {
        grade: 6,
        title: "6to Año (Pre-Universitario)",
        age: "17 - 18 años",
        planet: "Galaxia Cálculo",
        icon: "🎓",
        gradient: "linear-gradient(135deg, #0f766e, #1e1b4b)",
        badge: { id: "s_grad_6", name: "Maestro Pre-Universitario", icon: "🎓" },
        phases: [
            {
                id: "s_6_1",
                title: "Fase 1: Límites y Derivadas",
                icon: "∫",
                guide: "Regla de la potencia para derivar: d/dx (k·xⁿ) = k·n·xⁿ⁻¹. El límite evalúa la tendencia de f(x) al acercarse a un punto.",
                missions: [
                    { id: "s_6_1_1", title: "Límites Algebraicos Directos", type: "m6_limits" },
                    { id: "s_6_1_2", title: "Derivadas de Polinomios", type: "m6_deriv" },
                    { id: "s_6_1_3", title: "Derivada Evaluada en un Punto", type: "m6_deriv_eval" }
                ]
            },
            {
                id: "s_6_2",
                title: "Fase 2: Probabilidad y Razonamiento Cuantitativo",
                icon: "🎲",
                guide: "Probabilidad clásica = casos favorables / casos totales. En eventos independientes, P(A y B) = P(A) · P(B).",
                missions: [
                    { id: "s_6_2_1", title: "Probabilidad Clásica y Compuesta", type: "m6_prob" },
                    { id: "s_6_2_2", title: "Razonamiento Cuantitativo", type: "m6_quant" },
                    { id: "s_6_2_3", title: "Modelado y Funciones", type: "m6_func_model" }
                ]
            },
            {
                id: "s_6_3",
                title: "Fase 3: Simulacro Integral Pre-U",
                icon: "🏅",
                guide: "Simulacro integrador de álgebra, trigonometría, geometría analítica, probabilidad y cálculo diferencial.",
                missions: [
                    { id: "s_6_3_1", title: "Síntesis Álgebra y Funciones", type: "m6_synth_alg" },
                    { id: "s_6_3_2", title: "Síntesis Geometría y Cálculo", type: "m6_synth_calc" },
                    { id: "s_6_3_3", title: "👑 Gran Simulacro 6to Año", type: "m6_boss" }
                ]
            }
        ]
    }
];
