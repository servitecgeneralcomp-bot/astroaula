/* ==========================================================================
   GENERADORES DE EJERCICIOS - BACHILLERATO / SECUNDARIA (1° A 6° AÑO)
   ========================================================================== */
(function () {
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = (arr) => {
        const unique = Array.from(new Map(arr.map(item => [
            item !== null && typeof item === "object" ? item : String(item),
            item
        ])).values());
        for (let i = unique.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [unique[i], unique[j]] = [unique[j], unique[i]];
        }
        return unique;
    };

    function makeOptions(correct, candidates) {
        const set = new Set([String(correct)]);
        for (const c of candidates) {
            if (set.size >= 4) break;
            if (String(c) !== String(correct) && String(c) !== "NaN") set.add(String(c));
        }
        let k = 1;
        while (set.size < 4) {
            const alt = typeof correct === "number" ? correct + k : `${correct} + ${k}`;
            if (!set.has(String(alt))) set.add(String(alt));
            k++;
        }
        return shuffle(Array.from(set));
    }

    window.generateSecondaryQuestion = function (rawType) {
        let type = rawType;
        if (type === "m1_boss") type = pick(["m1_integers", "m1_abs_val", "m1_exp_laws", "m1_roots", "m1_lin_eq", "m1_angles"]);
        if (type === "m2_boss") type = pick(["m2_frac_muldiv", "m2_frac_addsub", "m2_like_terms", "m2_eval_expr", "m2_prop", "m2_stats_basic"]);
        if (type === "m3_boss") type = pick(["m3_sq_binom", "m3_diff_sq", "m3_common_factor", "m3_sys_2x2", "m3_slope", "m3_pythagoras"]);
        if (type === "m4_boss") type = pick(["m4_quad_eq", "m4_radicals", "m4_log_def", "m4_log_props", "m4_trig_ratio", "m4_trig_special"]);
        if (type === "m5_boss") type = pick(["m5_deg_rad", "m5_trig_id", "m5_dist_pts", "m5_midpoint", "m5_seq", "m5_comb"]);
        if (type === "m6_boss") type = pick(["m6_limits", "m6_deriv", "m6_deriv_eval", "m6_prob", "m6_quant", "m6_synth_alg"]);

        switch (type) {
            case "m1_integers": {
                const a = rand(-14, 14), b = rand(-12, 12);
                const mul = Math.random() > 0.5;
                if (mul) {
                    const ans = a * b;
                    return {
                        tag: "1er Año • Enteros (ℤ)",
                        prompt: "Calcula el producto con signos:",
                        visual: `<div class="aa-math-card">(${a}) × (${b}) = ?</div>`,
                        correct: ans,
                        options: makeOptions(ans, [-ans, a + b, ans + Math.abs(b), ans - Math.abs(a)]),
                        hint: "Signos iguales dan resultado positivo (+); signos distintos dan negativo (-).",
                        explain: `(${a}) × (${b}) = ${ans}.`
                    };
                }
                const ans = a - b;
                return {
                    tag: "1er Año • Enteros (ℤ)",
                    prompt: "Resuelve la operación combinada de enteros:",
                    visual: `<div class="aa-math-card">(${a}) - (${b}) = ?</div>`,
                    correct: ans,
                    options: makeOptions(ans, [a + b, -ans, ans + 2, ans - 2]),
                    hint: `Restar (${b}) equivale a sumar (${-b}): ${a} + (${-b}).`,
                    explain: `(${a}) - (${b}) = ${ans}.`
                };
            }
            case "m1_abs_val": {
                const x = rand(-18, -3), y = rand(2, 12);
                const ans = Math.abs(x) - y;
                return {
                    tag: "1er Año • Valor Absoluto",
                    prompt: "Evalúa la expresión con valor absoluto:",
                    visual: `<div class="aa-math-card">|${x}| - ${y} = ?</div>`,
                    correct: ans,
                    options: makeOptions(ans, [x - y, Math.abs(x) + y, ans + 3, ans - 3]),
                    hint: `Primero calcula |${x}| = ${Math.abs(x)}, luego resta ${y}.`,
                    explain: `|${x}| - ${y} = ${Math.abs(x)} - ${y} = ${ans}.`
                };
            }
            case "m1_temp_delta": {
                const ini = rand(-8, 5), fin = rand(6, 18), delta = fin - ini;
                return {
                    tag: "1er Año • Variación",
                    prompt: `Un sensor registra variación de ${ini}°C a ${fin}°C. ¿Cuál fue el cambio total (ΔT)?`,
                    visual: `<div class="aa-math-card">ΔT = ${fin} - (${ini}) = ?</div>`,
                    correct: `${delta}°C`,
                    options: makeOptions(`${delta}°C`, [`${ini + fin}°C`, `${-delta}°C`, `${delta + 2}°C`]),
                    hint: "Variación = valor final menos valor inicial.",
                    explain: `${fin} - (${ini}) = ${delta}°C.`
                };
            }
            case "m1_exp_laws": {
                const base = pick(["x", "a", "m", "n"]), e1 = rand(2, 6), e2 = rand(2, 5);
                const isDiv = Math.random() > 0.5;
                if (isDiv) {
                    const big = Math.max(e1, e2), small = Math.min(e1, e2);
                    const ans = `${base}^${big - small}`;
                    return {
                        tag: "1er Año • Exponentes",
                        prompt: "Simplifica usando leyes de potencias:",
                        visual: `<div class="aa-math-card">${base}<sup>${big}</sup> ÷ ${base}<sup>${small}</sup></div>`,
                        correct: ans,
                        options: makeOptions(ans, [`${base}^${big + small}`, `${base}^${big * small}`, `${base}^1`]),
                        hint: "Al dividir potencias de igual base, resta los exponentes.",
                        explain: `${base}^(${big}-${small}) = ${ans}.`
                    };
                }
                const ans = `${base}^${e1 + e2}`;
                return {
                    tag: "1er Año • Exponentes",
                    prompt: "Simplifica el producto de potencias:",
                    visual: `<div class="aa-math-card">${base}<sup>${e1}</sup> · ${base}<sup>${e2}</sup></div>`,
                    correct: ans,
                    options: makeOptions(ans, [`${base}^${e1 * e2}`, `${base}^${Math.abs(e1 - e2)}`, `${base}^${e1 + e2 + 1}`]),
                    hint: "Al multiplicar potencias de igual base, suma los exponentes.",
                    explain: `${base}^(${e1}+${e2}) = ${ans}.`
                };
            }
            case "m1_roots": {
                const root = rand(3, 12), sq = root * root;
                return {
                    tag: "1er Año • Radicación",
                    prompt: "Calcula la raíz cuadrada principal:",
                    visual: `<div class="aa-math-card">√${sq} = ?</div>`,
                    correct: root,
                    options: makeOptions(root, [sq / 2, root + 2, Math.max(1, root - 1), root * 2]),
                    hint: `Busca un número positivo que multiplicado por sí mismo dé ${sq}.`,
                    explain: `√${sq} = ${root} porque ${root}² = ${sq}.`
                };
            }
            case "m1_gcd_lcm": {
                const cases = [
                    { a: 12, b: 18, mcd: 6 }, { a: 16, b: 24, mcd: 8 },
                    { a: 15, b: 25, mcd: 5 }, { a: 18, b: 30, mcd: 6 }
                ];
                const c = pick(cases);
                return {
                    tag: "1er Año • MCD",
                    prompt: `Halla el Máximo Común Divisor de ${c.a} y ${c.b}:`,
                    visual: `<div class="aa-math-card">MCD(${c.a}, ${c.b}) = ?</div>`,
                    correct: c.mcd,
                    options: makeOptions(c.mcd, [c.mcd * 2, 2, c.a + c.b, 12]),
                    hint: "Es el mayor número que divide exactamente a ambos.",
                    explain: `MCD(${c.a}, ${c.b}) = ${c.mcd}.`
                };
            }
            case "m1_lin_eq": {
                const a = rand(2, 7), x = rand(-6, 9), b = rand(-10, 12), c = a * x + b;
                const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
                return {
                    tag: "1er Año • Ecuación Lineal",
                    prompt: "Resuelve la ecuación para x:",
                    visual: `<div class="aa-math-card">${a}x ${sign} = ${c}</div>`,
                    correct: `x = ${x}`,
                    options: makeOptions(`x = ${x}`, [`x = ${x + 1}`, `x = ${x - 1}`, `x = ${-x}`]),
                    hint: `Pasa ${b} restando al otro lado (${c - b}) y divide entre ${a}.`,
                    explain: `${a}x = ${c - b} ⇒ x = ${x}.`
                };
            }
            case "m1_angles": {
                const ang = rand(25, 135), supp = 180 - ang;
                return {
                    tag: "1er Año • Geometría",
                    prompt: `Dos ángulos son suplementarios (suman 180°). Si uno mide ${ang}°, ¿cuánto mide el otro?`,
                    visual: `<div class="aa-math-card">α + ${ang}° = 180°</div>`,
                    correct: `${supp}°`,
                    options: makeOptions(`${supp}°`, [`${90 - Math.min(89, ang)}°`, `${supp + 10}°`, `${supp - 10}°`]),
                    hint: "Resta 180° - " + ang + "°.",
                    explain: `180° - ${ang}° = ${supp}°.`
                };
            }
            case "m2_frac_muldiv": {
                const a = rand(1, 5), b = rand(2, 6), c = rand(1, 5), d = rand(2, 6);
                const num = a * c, den = b * d;
                return {
                    tag: "2do Año • Fracciones (ℚ)",
                    prompt: "Calcula el producto de fracciones:",
                    visual: `<div class="aa-math-card">(${a}/${b}) × (${c}/${d}) = ?</div>`,
                    correct: `${num}/${den}`,
                    options: makeOptions(`${num}/${den}`, [`${a + c}/${b + d}`, `${a * d}/${b * c}`, `${num}/${den + 1}`]),
                    hint: "Multiplica numerador por numerador y denominador por denominador.",
                    explain: `(${a}×${c}) / (${b}×${d}) = ${num}/${den}.`
                };
            }
            case "m2_frac_addsub": {
                const den = pick([6, 8, 10, 12]);
                const n1 = rand(1, 3), n2 = rand(1, 3);
                const ansNum = n1 + n2;
                return {
                    tag: "2do Año • Suma Racional",
                    prompt: "Suma las fracciones:",
                    visual: `<div class="aa-math-card">${n1}/${den} + ${n2}/${den} = ?</div>`,
                    correct: `${ansNum}/${den}`,
                    options: makeOptions(`${ansNum}/${den}`, [`${ansNum}/${den * 2}`, `${ansNum + 1}/${den}`, `${n1 * n2}/${den}`]),
                    hint: "Con igual denominador, suma solo los numeradores.",
                    explain: `${n1}/${den} + ${n2}/${den} = ${ansNum}/${den}.`
                };
            }
            case "m2_frac_dec": {
                const items = [
                    { f: "3/5", d: "0.6" }, { f: "4/5", d: "0.8" }, { f: "1/8", d: "0.125" }, { f: "5/8", d: "0.625" }
                ];
                const it = pick(items);
                return {
                    tag: "2do Año • Racionales",
                    prompt: `Convierte ${it.f} a su forma decimal exacta:`,
                    visual: `<div class="aa-math-card">${it.f} = ?</div>`,
                    correct: it.d,
                    options: makeOptions(it.d, ["0.6", "0.8", "0.125", "0.625", "0.25"]),
                    hint: "Divide el numerador entre el denominador.",
                    explain: `${it.f} = ${it.d}.`
                };
            }
            case "m2_like_terms": {
                const a = rand(3, 9), b = rand(2, 8), c = rand(1, 6);
                const total = a + b - c;
                return {
                    tag: "2do Año • Álgebra",
                    prompt: "Reduce los términos semejantes:",
                    visual: `<div class="aa-math-card">${a}x + ${b}x - ${c}x</div>`,
                    correct: `${total}x`,
                    options: makeOptions(`${total}x`, [`${a + b + c}x`, `${total}x²`, `${Math.max(1, total - 1)}x`]),
                    hint: `Opera los coeficientes: ${a} + ${b} - ${c}.`,
                    explain: `(${a} + ${b} - ${c})x = ${total}x.`
                };
            }
            case "m2_eval_expr": {
                const m = rand(2, 6), n = rand(1, 7), x = rand(2, 5);
                const val = m * x + n;
                return {
                    tag: "2do Año • Evaluación",
                    prompt: `Si x = ${x}, calcula el valor numérico de la expresión:`,
                    visual: `<div class="aa-math-card">${m}x + ${n} &nbsp;(x = ${x})</div>`,
                    correct: val,
                    options: makeOptions(val, [m + x + n, val + m, val - n]),
                    hint: `Sustituye x por ${x}: ${m}×${x} + ${n}.`,
                    explain: `${m}(${x}) + ${n} = ${val}.`
                };
            }
            case "m2_monomial_prod": {
                const c1 = rand(2, 6), c2 = rand(2, 5), e1 = rand(1, 3), e2 = rand(1, 3);
                return {
                    tag: "2do Año • Monomios",
                    prompt: "Multiplica los monomios:",
                    visual: `<div class="aa-math-card">(${c1}x<sup>${e1}</sup>)(${c2}x<sup>${e2}</sup>)</div>`,
                    correct: `${c1 * c2}x^${e1 + e2}`,
                    options: makeOptions(`${c1 * c2}x^${e1 + e2}`, [`${c1 + c2}x^${e1 + e2}`, `${c1 * c2}x^${e1 * e2}`, `${c1 * c2}x`]),
                    hint: "Multiplica coeficientes y suma los exponentes de x.",
                    explain: `${c1 * c2}x^${e1 + e2}.`
                };
            }
            case "m2_prop": {
                const k = rand(3, 8), x1 = rand(2, 5), x2 = rand(6, 9);
                const y2 = k * x2;
                return {
                    tag: "2do Año • Proporcionalidad Directa",
                    prompt: `Si y es directamente proporcional a x, y cuando x = ${x1} entonces y = ${k * x1}, ¿cuánto vale y cuando x = ${x2}?`,
                    visual: `<div class="aa-math-card">y / x = ${k} &nbsp;|&nbsp; x = ${x2} ⇒ y = ?</div>`,
                    correct: y2,
                    options: makeOptions(y2, [k + x2, y2 + k, Math.max(2, y2 - k)]),
                    hint: `La constante de proporcionalidad es ${k}; multiplica ${k} × ${x2}.`,
                    explain: `y = ${k} × ${x2} = ${y2}.`
                };
            }
            case "m2_stats_basic": {
                const set = [4, 7, 7, 9, 13];
                const mean = set.reduce((a, b) => a + b, 0) / set.length;
                return {
                    tag: "2do Año • Estadística",
                    prompt: `Calcula la media aritmética del conjunto: ${set.join(", ")}`,
                    visual: `<div class="aa-math-card">Media de [${set.join(", ")}]</div>`,
                    correct: mean,
                    options: makeOptions(mean, [7, 9, mean + 2, mean - 1]),
                    hint: `Suma los ${set.length} datos (${set.reduce((a, b) => a + b, 0)}) y divide entre ${set.length}.`,
                    explain: `40 ÷ 5 = ${mean}.`
                };
            }
            case "m3_sq_binom": {
                const a = rand(2, 7);
                const ans = `x^2 + ${2 * a}x + ${a * a}`;
                return {
                    tag: "3er Año • Producto Notable",
                    prompt: "Desarrolla el binomio al cuadrado:",
                    visual: `<div class="aa-math-card">(x + ${a})<sup>2</sup></div>`,
                    correct: ans,
                    options: makeOptions(ans, [`x^2 + ${a * a}`, `x^2 + ${a}x + ${a * a}`, `x^2 - ${2 * a}x + ${a * a}`]),
                    hint: "(x + a)² = x² + 2ax + a².",
                    explain: `(x + ${a})² = ${ans}.`
                };
            }
            case "m3_diff_sq": {
                const k = rand(2, 9);
                const ans = `(x - ${k})(x + ${k})`;
                return {
                    tag: "3er Año • Factorización",
                    prompt: "Factoriza la diferencia de cuadrados:",
                    visual: `<div class="aa-math-card">x<sup>2</sup> - ${k * k}</div>`,
                    correct: ans,
                    options: makeOptions(ans, [`(x - ${k})^2`, `(x + ${k})^2`, `(x - ${k * k})(x + 1)`]),
                    hint: "a² - b² = (a - b)(a + b).",
                    explain: `x² - ${k * k} = ${ans}.`
                };
            }
            case "m3_common_factor": {
                const f = rand(2, 6), b = rand(2, 7);
                const ans = `${f}x(x + ${b})`;
                return {
                    tag: "3er Año • Factor Común",
                    prompt: "Extrae el factor común:",
                    visual: `<div class="aa-math-card">${f}x<sup>2</sup> + ${f * b}x</div>`,
                    correct: ans,
                    options: makeOptions(ans, [`x(${f}x + ${b})`, `${f}(x^2 + ${b})`, `${f * b}x(x + ${f})`]),
                    hint: `El factor común máximo de ${f}x² y ${f * b}x es ${f}x.`,
                    explain: `${f}x² + ${f * b}x = ${ans}.`
                };
            }
            case "m3_sys_2x2": {
                const x = rand(2, 6), y = rand(1, 5);
                const s = x + y, d = x - y;
                return {
                    tag: "3er Año • Sistema 2×2",
                    prompt: `Si x + y = ${s} y x - y = ${d}, ¿cuál es el valor de x?`,
                    visual: `<div class="aa-math-card">x + y = ${s} &nbsp;;&nbsp; x - y = ${d}</div>`,
                    correct: x,
                    options: makeOptions(x, [y, s + d, Math.max(1, x + 1)]),
                    hint: "Suma ambas ecuaciones: 2x = " + (s + d) + ", luego divide entre 2.",
                    explain: `2x = ${s + d} ⇒ x = ${x}.`
                };
            }
            case "m3_slope": {
                const x1 = 1, y1 = 2, x2 = 4, m = rand(2, 4);
                const y2 = y1 + m * (x2 - x1);
                return {
                    tag: "3er Año • Geometría Lineal",
                    prompt: `Halla la pendiente (m) de la recta que pasa por (${x1}, ${y1}) y (${x2}, ${y2}):`,
                    visual: `<div class="aa-math-card">m = (y₂ - y₁) / (x₂ - x₁)</div>`,
                    correct: m,
                    options: makeOptions(m, [m + 1, Math.max(1, m - 1), y2 - y1]),
                    hint: `m = (${y2} - ${y1}) / (${x2} - ${x1}).`,
                    explain: `m = ${y2 - y1}/${x2 - x1} = ${m}.`
                };
            }
            case "m3_lin_func": {
                const m = rand(2, 5), b = rand(-4, 7), x = rand(2, 5), y = m * x + b;
                const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
                return {
                    tag: "3er Año • Función Lineal",
                    prompt: `Dada f(x) = ${m}x ${sign}, calcula f(${x}):`,
                    visual: `<div class="aa-math-card">f(${x}) = ${m}(${x}) ${sign}</div>`,
                    correct: y,
                    options: makeOptions(y, [m + x + b, y + m, y - 2]),
                    hint: `Multiplica ${m} × ${x} y luego suma ${b}.`,
                    explain: `f(${x}) = ${y}.`
                };
            }
            case "m3_pythagoras": {
                const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
                const [a, b, c] = pick(triples);
                return {
                    tag: "3er Año • Pitágoras",
                    prompt: `En un triángulo rectángulo con catetos ${a} y ${b}, ¿cuánto mide la hipotenusa?`,
                    visual: `<div class="aa-math-card">c = √(${a}<sup>2</sup> + ${b}<sup>2</sup>)</div>`,
                    correct: c,
                    options: makeOptions(c, [a + b, c + 2, Math.abs(b - a)]),
                    hint: `c² = ${a * a} + ${b * b} = ${c * c}, entonces c = ${c}.`,
                    explain: `La hipotenusa mide ${c}.`
                };
            }
            case "m3_eq_parens": {
                const k = rand(2, 5), x = rand(2, 7), c = rand(1, 6), rhs = k * (x + c);
                return {
                    tag: "3er Año • Ecuaciones",
                    prompt: "Resuelve para x:",
                    visual: `<div class="aa-math-card">${k}(x + ${c}) = ${rhs}</div>`,
                    correct: x,
                    options: makeOptions(x, [x + c, x - 1, rhs / k]),
                    hint: `Divide ambos lados entre ${k}: x + ${c} = ${rhs / k}, luego resta ${c}.`,
                    explain: `x = ${x}.`
                };
            }
            case "m4_quad_eq": {
                const r1 = rand(1, 5), r2 = rand(2, 6);
                const b = -(r1 + r2), c = r1 * r2;
                const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
                return {
                    tag: "4to Año • Ecuación Cuadrática",
                    prompt: `Una raíz de x² ${bStr} + ${c} = 0 es:`,
                    visual: `<div class="aa-math-card">x<sup>2</sup> ${bStr} + ${c} = 0</div>`,
                    correct: `x = ${r1}`,
                    options: makeOptions(`x = ${r1}`, [`x = ${-r1}`, `x = ${r2 + 2}`, `x = ${-r2}`]),
                    hint: `Busca dos números que multiplicados den ${c} y sumados den ${-b}.`,
                    explain: `Se factoriza como (x - ${r1})(x - ${r2}) = 0 ⇒ x = ${r1} o x = ${r2}.`
                };
            }
            case "m4_radicals": {
                const k = rand(2, 6), n = k * k * 2;
                return {
                    tag: "4to Año • Radicales",
                    prompt: "Simplifica el radical:",
                    visual: `<div class="aa-math-card">√${n}</div>`,
                    correct: `${k}√2`,
                    options: makeOptions(`${k}√2`, [`${k * 2}√2`, `${k}√3`, `√${k}`]),
                    hint: `Escribe ${n} como ${k * k} × 2 y saca ${k} fuera de la raíz.`,
                    explain: `√(${k * k}·2) = ${k}√2.`
                };
            }
            case "m4_quad_eval": {
                const x = rand(2, 5), val = x * x + 2 * x + 1;
                return {
                    tag: "4to Año • Función Cuadrática",
                    prompt: `Si f(x) = x² + 2x + 1, calcula f(${x}):`,
                    visual: `<div class="aa-math-card">f(${x}) = (${x} + 1)<sup>2</sup></div>`,
                    correct: val,
                    options: makeOptions(val, [(x + 1) * 2, val + 3, x * x + 1]),
                    hint: `Observa que x² + 2x + 1 = (x + 1)².`,
                    explain: `(${x} + 1)² = ${val}.`
                };
            }
            case "m4_log_def": {
                const base = pick([2, 3, 5, 10]), exp = rand(2, 4), arg = Math.pow(base, exp);
                return {
                    tag: "4to Año • Logaritmos",
                    prompt: "Calcula el logaritmo:",
                    visual: `<div class="aa-math-card">log<sub>${base}</sub>(${arg}) = ?</div>`,
                    correct: exp,
                    options: makeOptions(exp, [arg / base, exp + 1, Math.max(1, exp - 1)]),
                    hint: `¿A qué potencia hay que elevar ${base} para obtener ${arg}?`,
                    explain: `${base}^${exp} = ${arg}, por tanto el logaritmo es ${exp}.`
                };
            }
            case "m4_log_props": {
                return {
                    tag: "4to Año • Propiedades de Log",
                    prompt: "Expresa como un solo logaritmo:",
                    visual: `<div class="aa-math-card">log(a) + log(b)</div>`,
                    correct: "log(ab)",
                    options: makeOptions("log(ab)", ["log(a + b)", "log(a/b)", "2·log(ab)"]),
                    hint: "La suma de logaritmos de igual base equivale al logaritmo del producto.",
                    explain: "log(a) + log(b) = log(ab)."
                };
            }
            case "m4_exp_eq": {
                const x = rand(2, 5), rhs = Math.pow(2, x);
                return {
                    tag: "4to Año • Exponenciales",
                    prompt: "Resuelve para x:",
                    visual: `<div class="aa-math-card">2<sup>x</sup> = ${rhs}</div>`,
                    correct: `x = ${x}`,
                    options: makeOptions(`x = ${x}`, [`x = ${rhs / 2}`, `x = ${x + 1}`, `x = ${x - 1}`]),
                    hint: `Expresa ${rhs} como potencia de base 2.`,
                    explain: `2^${x} = ${rhs} ⇒ x = ${x}.`
                };
            }
            case "m4_trig_ratio": {
                return {
                    tag: "4to Año • Trigonometría",
                    prompt: "En un triángulo rectángulo, ¿a qué equivale sen(θ)?",
                    visual: `<div class="aa-math-card">sen(θ) = ?</div>`,
                    correct: "Cateto opuesto / Hipotenusa",
                    options: makeOptions("Cateto opuesto / Hipotenusa", [
                        "Cateto adyacente / Hipotenusa",
                        "Cateto opuesto / Cateto adyacente",
                        "Hipotenusa / Cateto opuesto"
                    ]),
                    hint: "Seno relaciona el lado opuesto al ángulo con la hipotenusa.",
                    explain: "sen(θ) = cateto opuesto / hipotenusa."
                };
            }
            case "m4_trig_special": {
                const list = [
                    { expr: "sen(30°)", val: "1/2" },
                    { expr: "cos(60°)", val: "1/2" },
                    { expr: "tan(45°)", val: "1" }
                ];
                const it = pick(list);
                return {
                    tag: "4to Año • Ángulos Notables",
                    prompt: "Determina el valor exacto:",
                    visual: `<div class="aa-math-card">${it.expr} = ?</div>`,
                    correct: it.val,
                    options: makeOptions(it.val, ["1/2", "1", "√3", "0"]),
                    hint: "Recuerda los valores trigonométricos de 30°, 45° y 60°.",
                    explain: `${it.expr} = ${it.val}.`
                };
            }
            case "m5_deg_rad": {
                const list = [
                    { d: "180°", r: "π rad" },
                    { d: "90°", r: "π/2 rad" },
                    { d: "60°", r: "π/3 rad" },
                    { d: "45°", r: "π/4 rad" }
                ];
                const it = pick(list);
                return {
                    tag: "5to Año • Radianes",
                    prompt: `Convierte ${it.d} a radianes:`,
                    visual: `<div class="aa-math-card">${it.d} → ?</div>`,
                    correct: it.r,
                    options: makeOptions(it.r, ["π rad", "π/2 rad", "π/3 rad", "π/4 rad"]),
                    hint: "Multiplica los grados por π/180°.",
                    explain: `${it.d} = ${it.r}.`
                };
            }
            case "m5_trig_id": {
                return {
                    tag: "5to Año • Identidades",
                    prompt: "¿Cuál es el resultado de la identidad pitagórica fundamental?",
                    visual: `<div class="aa-math-card">sen<sup>2</sup>(θ) + cos<sup>2</sup>(θ) = ?</div>`,
                    correct: "1",
                    options: makeOptions("1", ["0", "2", "tan(θ)"]),
                    hint: "Es una identidad válida para cualquier ángulo real θ.",
                    explain: "sen²(θ) + cos²(θ) = 1."
                };
            }
            case "m5_trig_eval": {
                return {
                    tag: "5to Año • Trigonometría",
                    prompt: "Simplifica la expresión trigonométrica:",
                    visual: `<div class="aa-math-card">sen(θ) / cos(θ)</div>`,
                    correct: "tan(θ)",
                    options: makeOptions("tan(θ)", ["cot(θ)", "sec(θ)", "1"]),
                    hint: "La tangente es el cociente entre seno y coseno.",
                    explain: "sen(θ) / cos(θ) = tan(θ)."
                };
            }
            case "m5_dist_pts": {
                return {
                    tag: "5to Año • Geometría Analítica",
                    prompt: "Calcula la distancia entre los puntos A(0, 0) y B(3, 4):",
                    visual: `<div class="aa-math-card">d(A, B) = √(3<sup>2</sup> + 4<sup>2</sup>)</div>`,
                    correct: "5",
                    options: makeOptions("5", ["7", "25", "1"]),
                    hint: "√(9 + 16) = √25.",
                    explain: "La distancia es 5 unidades."
                };
            }
            case "m5_midpoint": {
                const x1 = rand(0, 4), x2 = x1 + rand(2, 6) * 2;
                const y1 = rand(0, 4), y2 = y1 + rand(1, 5) * 2;
                const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
                return {
                    tag: "5to Año • Punto Medio",
                    prompt: `Halla el punto medio entre (${x1}, ${y1}) y (${x2}, ${y2}):`,
                    visual: `<div class="aa-math-card">M = ((x₁+x₂)/2 , (y₁+y₂)/2)</div>`,
                    correct: `(${mx}, ${my})`,
                    options: makeOptions(`(${mx}, ${my})`, [`(${mx + 1}, ${my})`, `(${x2 - x1}, ${y2 - y1})`, `(${mx}, ${my + 1})`]),
                    hint: "Promedia las coordenadas x y promedia las coordenadas y.",
                    explain: `M = (${mx}, ${my}).`
                };
            }
            case "m5_circle_eq": {
                const r = rand(2, 7);
                return {
                    tag: "5to Año • Circunferencia",
                    prompt: `¿Cuál es el radio de la circunferencia x² + y² = ${r * r}?`,
                    visual: `<div class="aa-math-card">x<sup>2</sup> + y<sup>2</sup> = ${r * r}</div>`,
                    correct: `${r}`,
                    options: makeOptions(`${r}`, [`${r * r}`, `${r * 2}`, `${r + 1}`]),
                    hint: "En x² + y² = r², el término independiente es r².",
                    explain: `r² = ${r * r} ⇒ r = ${r}.`
                };
            }
            case "m5_seq": {
                const a1 = rand(2, 8), d = rand(3, 7), n = 5;
                const ans = a1 + (n - 1) * d;
                return {
                    tag: "5to Año • Sucesión Aritmética",
                    prompt: `En una progresión aritmética con a₁ = ${a1} y diferencia d = ${d}, halla a₅:`,
                    visual: `<div class="aa-math-card">a<sub>n</sub> = a<sub>1</sub> + (n - 1)d</div>`,
                    correct: ans,
                    options: makeOptions(ans, [a1 + n * d, ans - d, ans + d]),
                    hint: `a₅ = ${a1} + 4 × ${d}.`,
                    explain: `a₅ = ${a1} + ${4 * d} = ${ans}.`
                };
            }
            case "m5_comb": {
                const n = rand(4, 7), comb = (n * (n - 1)) / 2;
                return {
                    tag: "5to Año • Combinatoria",
                    prompt: `¿Cuántos pares distintos se pueden formar con ${n} elementos sin importar el orden?`,
                    visual: `<div class="aa-math-card">C(${n}, 2) = ${n}×${n - 1} / 2</div>`,
                    correct: comb,
                    options: makeOptions(comb, [n * (n - 1), n * 2, comb + 2]),
                    hint: `Aplica C(n, 2) = n(n - 1) / 2.`,
                    explain: `C(${n}, 2) = ${comb}.`
                };
            }
            case "m6_limits": {
                const a = rand(2, 5), b = rand(1, 7), x0 = rand(1, 4);
                const ans = a * x0 + b;
                return {
                    tag: "6to Año • Límites",
                    prompt: "Calcula el límite:",
                    visual: `<div class="aa-math-card">lim<sub>x→${x0}</sub> (${a}x + ${b})</div>`,
                    correct: ans,
                    options: makeOptions(ans, [ans + a, Math.max(0, ans - b), a + x0 + b]),
                    hint: `Evalúa directamente sustituyendo x = ${x0}.`,
                    explain: `${a}(${x0}) + ${b} = ${ans}.`
                };
            }
            case "m6_deriv": {
                const exp = rand(2, 5), coef = rand(1, 4);
                const newCoef = coef * exp, newExp = exp - 1;
                const xPart = newExp === 1 ? "x" : `x^${newExp}`;
                return {
                    tag: "6to Año • Derivadas",
                    prompt: "Deriva respecto a x:",
                    visual: `<div class="aa-math-card">d/dx (${coef}x<sup>${exp}</sup>)</div>`,
                    correct: `${newCoef}${xPart}`,
                    options: makeOptions(`${newCoef}${xPart}`, [`${coef}x^${newExp}`, `${newCoef}x^${exp}`, `${newCoef}`]),
                    hint: "Baja el exponente a multiplicar y réstale 1 al exponente original.",
                    explain: `d/dx (${coef}x^${exp}) = ${newCoef}${xPart}.`
                };
            }
            case "m6_deriv_eval": {
                const a = rand(2, 4), x0 = rand(1, 4);
                const slope = 2 * a * x0;
                return {
                    tag: "6to Año • Derivada en un Punto",
                    prompt: `Si f(x) = ${a}x², halla f '(${x0}):`,
                    visual: `<div class="aa-math-card">f '(x) = ${2 * a}x &nbsp;|&nbsp; x = ${x0}</div>`,
                    correct: slope,
                    options: makeOptions(slope, [a * x0 * x0, 2 * a + x0, slope + 2]),
                    hint: `Primero deriva: f '(x) = ${2 * a}x, luego evalúa en x = ${x0}.`,
                    explain: `f '(${x0}) = ${2 * a}(${x0}) = ${slope}.`
                };
            }
            case "m6_prob": {
                return {
                    tag: "6to Año • Probabilidad",
                    prompt: "Al lanzar un dado equilibrado de 6 caras, ¿cuál es la probabilidad de obtener un número par?",
                    visual: `<div class="aa-math-card">P(par) = ?</div>`,
                    correct: "1/2",
                    options: makeOptions("1/2", ["1/3", "1/6", "2/3"]),
                    hint: "Hay 3 resultados pares (2, 4, 6) de 6 posibles: 3/6 = 1/2.",
                    explain: "3/6 se simplifica a 1/2."
                };
            }
            case "m6_quant": {
                const p = rand(20, 50) * 10, inc = 20;
                const afterInc = p * 1.2, finalVal = Math.round(afterInc * 0.8);
                return {
                    tag: "6to Año • Razonamiento Cuantitativo",
                    prompt: `Un valor de ${p} sube un 20% y luego el nuevo resultado baja un 20%. ¿Cuál es el valor final?`,
                    visual: `<div class="aa-math-card">${p} → +20% → -20%</div>`,
                    correct: finalVal,
                    options: makeOptions(finalVal, [p, Math.round(afterInc), p - 20]),
                    hint: `Primero calcula ${p} × 1.20 = ${afterInc}, y a ese resultado aplícale × 0.80.`,
                    explain: `${afterInc} × 0.80 = ${finalVal}.`
                };
            }
            case "m6_func_model":
            case "m6_synth_alg":
            case "m6_synth_calc":
            default: {
                const a = rand(2, 5), x = rand(2, 5), b = rand(1, 6);
                const ans = a * x * x + b;
                return {
                    tag: "6to Año • Síntesis Pre-U",
                    prompt: `Evalúa la función g(x) = ${a}x² + ${b} cuando x = ${x}:`,
                    visual: `<div class="aa-math-card">g(${x}) = ${a}(${x})<sup>2</sup> + ${b}</div>`,
                    correct: ans,
                    options: makeOptions(ans, [a * x + b, ans + a, Math.max(1, ans - b)]),
                    hint: `Calcula primero ${x}² = ${x * x}, multiplica por ${a} y suma ${b}.`,
                    explain: `g(${x}) = ${ans}.`
                };
            }
        }
    };
})();
