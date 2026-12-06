/* ==========================================================================
   GENERADORES DE EJERCICIOS - PRIMARIA (1° A 6° GRADO)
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

    function makeNumOptions(correct, offsets = [-3, -2, -1, 1, 2, 3, 5]) {
        const set = new Set([String(correct)]);
        let guard = 0;
        while (set.size < 4 && guard < 60) {
            guard++;
            const val = Number(correct) + pick(offsets);
            if (val >= 0 && String(val) !== String(correct)) set.add(String(val));
        }
        let step = 1;
        while (set.size < 4) {
            const candidate = Number(correct) + step;
            if (candidate >= 0 && !set.has(String(candidate))) set.add(String(candidate));
            step++;
        }
        return shuffle(Array.from(set));
    }

    function svgFractionPizza(num, den, fillHex = "#f97316") {
        const size = 110, r = 46, cx = 55, cy = 55;
        let slices = "";
        for (let i = 0; i < den; i++) {
            const a1 = (i * 2 * Math.PI) / den - Math.PI / 2;
            const a2 = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            const large = (a2 - a1) > Math.PI ? 1 : 0;
            const fill = i < num ? fillHex : "#e2e8f0";
            slices += `<path d="M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${large},1 ${x2.toFixed(2)},${y2.toFixed(2)} Z" fill="${fill}" stroke="#1e293b" stroke-width="2"/>`;
        }
        return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="Fracción ${num} de ${den}">${slices}</svg>`;
    }

    function svgPolygon(kind, l1, l2) {
        if (kind === "rect") {
            return `<svg width="210" height="122" viewBox="0 0 210 122">
                <rect x="35" y="22" width="130" height="72" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
                <text x="100" y="15" text-anchor="middle" font-weight="bold" font-size="13" fill="#0f172a">${l1}</text>
                <text x="186" y="62" text-anchor="middle" font-weight="bold" font-size="13" fill="#0f172a">${l2}</text>
            </svg>`;
        }
        return `<svg width="205" height="124" viewBox="0 0 205 124">
            <polygon points="100,18 35,96 165,96" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
            <line x1="100" y1="18" x2="100" y2="96" stroke="#b45309" stroke-width="2" stroke-dasharray="4"/>
            <text x="100" y="115" text-anchor="middle" font-weight="bold" font-size="13" fill="#0f172a">Base: ${l1}</text>
            <text x="134" y="64" text-anchor="middle" font-weight="bold" font-size="12" fill="#92400e">h: ${l2}</text>
        </svg>`;
    }

    window.generatePrimaryQuestion = function (rawType) {
        let type = rawType;
        if (type === "g1_boss") type = pick(["g1_count", "g1_prev_next", "g1_compare", "g1_add_20", "g1_missing_add", "g1_sub_20"]);
        if (type === "g2_boss") type = pick(["g2_place_value", "g2_series", "g2_add_nocarry", "g2_carry_borrow", "g2_doubles_halves", "g2_tables_2_5_10"]);
        if (type === "g3_boss") type = pick(["g3_place_1000", "g3_add_sub_3d", "g3_word_problems", "g3_tables_all", "g3_div_basic", "g3_fractions_visual"]);
        if (type === "g4_boss") type = pick(["g4_mult_zeros", "g4_mult_2x1", "g4_div_exact", "g4_mult_div", "g4_frac_ops", "g4_perimeter"]);
        if (type === "g5_boss") type = pick(["g5_frac_to_dec", "g5_dec_add_sub", "g5_pemdas", "g5_powers", "g5_areas", "g5_rule_of_three"]);
        if (type === "g6_boss") type = pick(["g6_percent_basic", "g6_discounts", "g6_equations", "g6_integers", "g6_vol_circle", "g6_stats_prob"]);

        switch (type) {
            case "g1_count": {
                const n = rand(4, 18);
                const em = pick(["🍎", "⭐", "🚀", "🐶", "🎈", "🍓", "⚽"]);
                const items = Array.from({ length: n }, () => `<span style="font-size:1.75rem;margin:2px;">${em}</span>`).join("");
                return {
                    tag: "1er Grado • Conteo",
                    prompt: `¿Cuántos ${em} hay en total?`,
                    visual: `<div class="aa-math-card" style="max-width:420px;display:flex;flex-wrap:wrap;justify-content:center;">${items}</div>`,
                    correct: n,
                    options: makeNumOptions(n),
                    hint: "Cuenta uno por uno de izquierda a derecha sin saltarte ninguno.",
                    explain: `Hay ${n} elementos en total.`
                };
            }
            case "g1_prev_next": {
                const n = rand(2, 19);
                const next = Math.random() > 0.5;
                const ans = next ? n + 1 : n - 1;
                return {
                    tag: "1er Grado • Sucesión",
                    prompt: next ? `¿Qué número va DESPUÉS del ${n}?` : `¿Qué número va ANTES del ${n}?`,
                    visual: `<div class="aa-math-card">${!next ? "?" : n - 1} — <b>[${n}]</b> — ${next ? "?" : n + 1}</div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-2, -1, 1, 2, 3]),
                    hint: next ? `Suma 1 al número ${n}.` : `Resta 1 al número ${n}.`,
                    explain: next ? `Después de ${n} viene ${ans}.` : `Antes de ${n} está ${ans}.`
                };
            }
            case "g1_compare": {
                const a = rand(1, 20), b = Math.random() < 0.2 ? a : rand(1, 20);
                const ans = a > b ? ">" : (a < b ? "<" : "=");
                return {
                    tag: "1er Grado • Comparación",
                    prompt: "¿Qué signo completa correctamente la comparación?",
                    visual: `<div class="aa-math-card">${a} &nbsp; [ ? ] &nbsp; ${b}</div>`,
                    correct: ans,
                    options: shuffle([">", "<", "=", "≠"]),
                    hint: "El símbolo apunta con su abertura hacia el número mayor.",
                    explain: `${a} ${ans} ${b}.`
                };
            }
            case "g1_add_visual": {
                const a = rand(1, 5), b = rand(1, 5);
                const em = pick(["🍎", "🌟", "🐤", "🍪"]);
                return {
                    tag: "1er Grado • Suma Visual",
                    prompt: `¿Cuánto es ${a} + ${b}?`,
                    visual: `<div class="aa-math-card">${em.repeat(a)} &nbsp;<b>+</b>&nbsp; ${em.repeat(b)}</div>`,
                    correct: a + b,
                    options: makeNumOptions(a + b),
                    hint: `Reúne los ${a} y los ${b} y cuéntalos todos.`,
                    explain: `${a} + ${b} = ${a + b}.`
                };
            }
            case "g1_add_20": {
                const a = rand(6, 12), b = rand(3, 8);
                return {
                    tag: "1er Grado • Suma hasta 20",
                    prompt: `Resuelve la suma: ${a} + ${b}`,
                    visual: `<div class="aa-math-card">${a} + ${b} = ?</div>`,
                    correct: a + b,
                    options: makeNumOptions(a + b),
                    hint: `Parte de ${a} y avanza ${b} unidades.`,
                    explain: `${a} + ${b} = ${a + b}.`
                };
            }
            case "g1_missing_add": {
                const missing = rand(2, 9), known = rand(2, 9), total = missing + known;
                return {
                    tag: "1er Grado • Sumando Faltante",
                    prompt: "¿Qué número falta para completar la suma?",
                    visual: `<div class="aa-math-card">? + ${known} = ${total}</div>`,
                    correct: missing,
                    options: makeNumOptions(missing),
                    hint: `Cuenta cuánto falta desde ${known} hasta ${total}.`,
                    explain: `${missing} + ${known} = ${total}.`
                };
            }
            case "g1_sub_10": {
                const a = rand(5, 10), b = rand(1, a - 1);
                const icons = Array.from({ length: a }, (_, i) =>
                    `<span style="font-size:1.5rem;opacity:${i >= a - b ? 0.28 : 1};text-decoration:${i >= a - b ? 'line-through' : 'none'}">🎈</span>`
                ).join("");
                return {
                    tag: "1er Grado • Resta Visual",
                    prompt: `Había ${a} globos y se soltaron ${b}. ¿Cuántos quedan?`,
                    visual: `<div class="aa-math-card">${icons}</div>`,
                    correct: a - b,
                    options: makeNumOptions(a - b),
                    hint: `Cuenta los globos que siguen visibles.`,
                    explain: `${a} - ${b} = ${a - b}.`
                };
            }
            case "g1_sub_20": {
                const a = rand(12, 20), b = rand(3, 9);
                return {
                    tag: "1er Grado • Resta hasta 20",
                    prompt: `Calcula la diferencia: ${a} - ${b}`,
                    visual: `<div class="aa-math-card">${a} - ${b} = ?</div>`,
                    correct: a - b,
                    options: makeNumOptions(a - b),
                    hint: `Retrocede ${b} pasos desde ${a}.`,
                    explain: `${a} - ${b} = ${a - b}.`
                };
            }
            case "g2_place_value": {
                const d = rand(2, 9), u = rand(1, 9), num = d * 10 + u;
                return {
                    tag: "2do Grado • Valor Posicional",
                    prompt: `¿Qué número forman ${d} Decenas y ${u} Unidades?`,
                    visual: `<div class="aa-math-card">${d}D (${d * 10}) + ${u}U (${u})</div>`,
                    correct: num,
                    options: shuffle([num, u * 10 + d, d + u, num + 10]),
                    hint: `Multiplica ${d} × 10 y suma ${u}.`,
                    explain: `${d * 10} + ${u} = ${num}.`
                };
            }
            case "g2_series": {
                const step = pick([2, 5, 10]);
                const start = step === 10 ? rand(1, 5) * 10 : rand(1, 8) * step;
                const seq = [start, start + step, start + step * 2, start + step * 3];
                const ans = start + step * 4;
                return {
                    tag: "2do Grado • Patrones",
                    prompt: `Completa la secuencia (avanza de ${step} en ${step}):`,
                    visual: `<div class="aa-math-card">${seq.join(" , ")} , <b>?</b></div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-step, step, 1, 2, step * 2]),
                    hint: `Suma ${step} a ${seq[3]}.`,
                    explain: `${seq[3]} + ${step} = ${ans}.`
                };
            }
            case "g2_compare_100": {
                const a = rand(25, 98), b = rand(25, 98);
                const ans = a > b ? ">" : (a < b ? "<" : "=");
                return {
                    tag: "2do Grado • Comparación",
                    prompt: "Compara ambos números hasta 100:",
                    visual: `<div class="aa-math-card">${a} &nbsp; [ ? ] &nbsp; ${b}</div>`,
                    correct: ans,
                    options: shuffle([">", "<", "=", "≠"]),
                    hint: "Compara primero la decena (cifra de la izquierda).",
                    explain: `${a} ${ans} ${b}.`
                };
            }
            case "g2_add_nocarry": {
                const d1 = rand(1, 5), u1 = rand(1, 4), d2 = rand(1, 4), u2 = rand(1, 5);
                const a = d1 * 10 + u1, b = d2 * 10 + u2;
                return {
                    tag: "2do Grado • Suma",
                    prompt: `Suma: ${a} + ${b}`,
                    visual: `<div class="aa-math-card">${a} + ${b} = ?</div>`,
                    correct: a + b,
                    options: makeNumOptions(a + b, [-10, 10, -1, 1, 2]),
                    hint: `Suma unidades (${u1 + u2}) y decenas (${d1 + d2}).`,
                    explain: `${a} + ${b} = ${a + b}.`
                };
            }
            case "g2_sub_noborrow": {
                const d1 = rand(5, 9), u1 = rand(5, 9), d2 = rand(1, 4), u2 = rand(1, 4);
                const a = d1 * 10 + u1, b = d2 * 10 + u2;
                return {
                    tag: "2do Grado • Resta",
                    prompt: `Resta: ${a} - ${b}`,
                    visual: `<div class="aa-math-card">${a} - ${b} = ?</div>`,
                    correct: a - b,
                    options: makeNumOptions(a - b, [-10, 10, -1, 1, 2]),
                    hint: `Resta unidades (${u1 - u2}) y decenas (${d1 - d2}).`,
                    explain: `${a} - ${b} = ${a - b}.`
                };
            }
            case "g2_carry_borrow": {
                if (Math.random() > 0.5) {
                    const a = rand(16, 48), b = rand(15, 39);
                    return {
                        tag: "2do Grado • Suma con Llevada",
                        prompt: `Calcula: ${a} + ${b}`,
                        visual: `<div class="aa-math-card">${a} + ${b} = ?</div>`,
                        correct: a + b,
                        options: makeNumOptions(a + b, [-10, 10, -2, 2, 1]),
                        hint: "Si las unidades suman 10 o más, suma 1 a las decenas.",
                        explain: `${a} + ${b} = ${a + b}.`
                    };
                }
                const a = rand(41, 83), b = rand(15, 29);
                return {
                    tag: "2do Grado • Resta Prestando",
                    prompt: `Calcula: ${a} - ${b}`,
                    visual: `<div class="aa-math-card">${a} - ${b} = ?</div>`,
                    correct: a - b,
                    options: makeNumOptions(a - b, [-10, 10, -2, 2, 1]),
                    hint: "Descompón una decena si la unidad superior es menor.",
                    explain: `${a} - ${b} = ${a - b}.`
                };
            }
            case "g2_doubles_halves": {
                if (Math.random() > 0.5) {
                    const n = rand(4, 15);
                    return {
                        tag: "2do Grado • Doble",
                        prompt: `¿Cuál es el DOBLE de ${n}?`,
                        visual: `<div class="aa-math-card">2 × ${n} = ?</div>`,
                        correct: n * 2,
                        options: makeNumOptions(n * 2, [-2, -1, 1, 2, 4]),
                        hint: `Suma ${n} + ${n}.`,
                        explain: `El doble de ${n} es ${n * 2}.`
                    };
                }
                const half = rand(4, 15), n = half * 2;
                return {
                    tag: "2do Grado • Mitad",
                    prompt: `¿Cuál es la MITAD de ${n}?`,
                    visual: `<div class="aa-math-card">${n} ÷ 2 = ?</div>`,
                    correct: half,
                    options: makeNumOptions(half),
                    hint: `Busca un número que sumado consigo mismo dé ${n}.`,
                    explain: `La mitad de ${n} es ${half}.`
                };
            }
            case "g2_tables_2_5_10": {
                const t = pick([2, 5, 10]), m = rand(2, 10);
                return {
                    tag: "2do Grado • Multiplicación",
                    prompt: `¿Cuánto es ${t} × ${m}?`,
                    visual: `<div class="aa-math-card">${t} × ${m} = ?</div>`,
                    correct: t * m,
                    options: makeNumOptions(t * m, [-t, t, -2, 2, 5]),
                    hint: `Suma ${t} repetido ${m} veces.`,
                    explain: `${t} × ${m} = ${t * m}.`
                };
            }
            case "g3_place_1000": {
                const c = rand(2, 9), d = rand(1, 9), u = rand(1, 9), total = c * 100 + d * 10 + u;
                return {
                    tag: "3er Grado • Valor Posicional",
                    prompt: `¿Qué número corresponde a ${c}C + ${d}D + ${u}U?`,
                    visual: `<div class="aa-math-card">${c * 100} + ${d * 10} + ${u}</div>`,
                    correct: total,
                    options: shuffle([total, c * 100 + u * 10 + d, d * 100 + c * 10 + u, total + 100]),
                    hint: `Suma centenas (${c * 100}), decenas (${d * 10}) y unidades (${u}).`,
                    explain: `${c * 100} + ${d * 10} + ${u} = ${total}.`
                };
            }
            case "g3_add_sub_3d": {
                const add = Math.random() > 0.5;
                const a = rand(240, 650), b = rand(120, 320);
                const ans = add ? a + b : a - b;
                return {
                    tag: "3er Grado • Operación de 3 Cifras",
                    prompt: `Calcula: ${a} ${add ? "+" : "-"} ${b}`,
                    visual: `<div class="aa-math-card">${a} ${add ? "+" : "-"} ${b} = ?</div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-100, 100, -10, 10, -2, 2]),
                    hint: "Opera columna por columna de derecha a izquierda.",
                    explain: `${a} ${add ? "+" : "-"} ${b} = ${ans}.`
                };
            }
            case "g3_word_problems": {
                const boxes = rand(4, 8), perBox = rand(3, 6);
                return {
                    tag: "3er Grado • Problema Verbal",
                    prompt: `Hay ${boxes} cajas con ${perBox} muestras cada una. ¿Cuántas muestras hay en total?`,
                    visual: `<div class="aa-math-card">${boxes} cajas × ${perBox} c/u</div>`,
                    correct: boxes * perBox,
                    options: makeNumOptions(boxes * perBox, [-perBox, perBox, -2, 2, 4]),
                    hint: `Multiplica ${boxes} por ${perBox}.`,
                    explain: `${boxes} × ${perBox} = ${boxes * perBox}.`
                };
            }
            case "g3_tables_3_4_6":
            case "g3_tables_7_8_9":
            case "g3_tables_all": {
                const pool = type === "g3_tables_3_4_6" ? [3, 4, 6] : (type === "g3_tables_7_8_9" ? [7, 8, 9] : [3, 4, 5, 6, 7, 8, 9, 12]);
                const a = pick(pool), b = rand(3, 10);
                return {
                    tag: "3er Grado • Tablas de Multiplicar",
                    prompt: `Calcula el producto: ${a} × ${b}`,
                    visual: `<div class="aa-math-card">${a} × ${b} = ?</div>`,
                    correct: a * b,
                    options: makeNumOptions(a * b, [-a, a, -b, b, 3]),
                    hint: `Piensa en ${a} grupos de ${b}.`,
                    explain: `${a} × ${b} = ${a * b}.`
                };
            }
            case "g3_div_basic": {
                const d = rand(3, 8), q = rand(3, 9), dividend = d * q;
                return {
                    tag: "3er Grado • División Exacta",
                    prompt: `Reparte ${dividend} entre ${d} en partes iguales:`,
                    visual: `<div class="aa-math-card">${dividend} ÷ ${d} = ?</div>`,
                    correct: q,
                    options: makeNumOptions(q),
                    hint: `¿Qué número multiplicado por ${d} da ${dividend}?`,
                    explain: `${dividend} ÷ ${d} = ${q}.`
                };
            }
            case "g3_fractions_visual": {
                const den = pick([3, 4, 5, 6, 8]);
                const num = rand(1, den - 1);
                const ans = `${num}/${den}`;
                return {
                    tag: "3er Grado • Fracciones",
                    prompt: "¿Qué fracción representa la parte coloreada?",
                    visual: svgFractionPizza(num, den),
                    correct: ans,
                    options: shuffle([ans, `${den - num}/${den}`, `${num}/${den + 2}`, `${Math.min(den, num + 1)}/${den}`]),
                    hint: `Partes coloreadas (${num}) sobre total de partes (${den}).`,
                    explain: `La fracción sombreada es ${ans}.`
                };
            }
            case "g4_mult_zeros": {
                const base = rand(12, 65), mult = pick([10, 100, 1000]);
                return {
                    tag: "4to Grado • Potencias de 10",
                    prompt: `Calcula: ${base} × ${mult}`,
                    visual: `<div class="aa-math-card">${base} × ${mult} = ?</div>`,
                    correct: base * mult,
                    options: shuffle([base * mult, base * mult * 10, Math.floor((base * mult) / 10), (base + 1) * mult]),
                    hint: `Agrega tantos ceros a la derecha de ${base} como tenga ${mult}.`,
                    explain: `${base} × ${mult} = ${base * mult}.`
                };
            }
            case "g4_mult_2x1": {
                const a = rand(14, 48), b = rand(3, 8);
                return {
                    tag: "4to Grado • Multiplicación",
                    prompt: `Multiplica: ${a} × ${b}`,
                    visual: `<div class="aa-math-card">${a} × ${b} = ?</div>`,
                    correct: a * b,
                    options: makeNumOptions(a * b, [-10, 10, -b, b, 4]),
                    hint: `Multiplica unidades y decenas por ${b}.`,
                    explain: `${a} × ${b} = ${a * b}.`
                };
            }
            case "g4_distributive": {
                const tens = rand(2, 5) * 10, units = rand(2, 8), mult = rand(3, 6);
                const total = (tens + units) * mult;
                return {
                    tag: "4to Grado • Propiedad Distributiva",
                    prompt: `Resuelve: (${tens} × ${mult}) + (${units} × ${mult})`,
                    visual: `<div class="aa-math-card">${tens * mult} + ${units * mult} = ?</div>`,
                    correct: total,
                    options: makeNumOptions(total, [-10, 10, -mult, mult, 5]),
                    hint: `Suma ambos resultados parciales.`,
                    explain: `${tens * mult} + ${units * mult} = ${total}.`
                };
            }
            case "g4_div_exact": {
                const d = rand(4, 9), q = rand(12, 34), dividend = d * q;
                return {
                    tag: "4to Grado • División",
                    prompt: `Divide: ${dividend} ÷ ${d}`,
                    visual: `<div class="aa-math-card">${dividend} ÷ ${d} = ?</div>`,
                    correct: q,
                    options: makeNumOptions(q),
                    hint: `Busca el cociente tal que ${d} × cociente = ${dividend}.`,
                    explain: `${dividend} ÷ ${d} = ${q}.`
                };
            }
            case "g4_mult_div": {
                const base = rand(4, 9), ans = base * rand(3, 8);
                const distractors = [];
                for (let n = 13; n <= 72 && distractors.length < 3; n++) {
                    if (n % base !== 0) distractors.push(String(n));
                }
                return {
                    tag: "4to Grado • Múltiplos",
                    prompt: `¿Cuál de estos números es MÚLTIPLO de ${base}?`,
                    visual: `<div class="aa-math-card">Múltiplo de ${base}</div>`,
                    correct: String(ans),
                    options: shuffle([String(ans), ...distractors]),
                    hint: `El número debe ser divisible exactamente entre ${base}.`,
                    explain: `${ans} = ${base} × ${ans / base}.`
                };
            }
            case "g4_two_step": {
                const packs = rand(3, 6), perPack = rand(4, 8), broken = rand(2, 5);
                const ans = packs * perPack - broken;
                return {
                    tag: "4to Grado • Dos Pasos",
                    prompt: `Hay ${packs} paquetes de ${perPack} unidades y se retiran ${broken}. ¿Cuántas quedan?`,
                    visual: `<div class="aa-math-card">(${packs} × ${perPack}) - ${broken} = ?</div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-3, -2, 2, 3, broken]),
                    hint: `Primero multiplica ${packs} × ${perPack} y luego resta ${broken}.`,
                    explain: `${packs * perPack} - ${broken} = ${ans}.`
                };
            }
            case "g4_frac_ops": {
                const den = pick([5, 6, 7, 8, 9, 10]);
                const a = rand(1, Math.floor(den / 2)), b = rand(1, Math.floor(den / 2));
                const ans = `${a + b}/${den}`;
                return {
                    tag: "4to Grado • Suma de Fracciones",
                    prompt: `Calcula: ${a}/${den} + ${b}/${den}`,
                    visual: `<div class="aa-math-card">${a}/${den} + ${b}/${den} = ?</div>`,
                    correct: ans,
                    options: shuffle([ans, `${a + b}/${den * 2}`, `${a + b + 1}/${den}`, `${Math.max(1, a + b - 1)}/${den}`]),
                    hint: `Mantén el denominador ${den} y suma ${a} + ${b}.`,
                    explain: `${a}/${den} + ${b}/${den} = ${ans}.`
                };
            }
            case "g4_perimeter": {
                const w = rand(5, 14), h = rand(3, 9), perim = 2 * (w + h);
                return {
                    tag: "4to Grado • Perímetro",
                    prompt: "Calcula el PERÍMETRO de este rectángulo:",
                    visual: svgPolygon("rect", `${w} cm`, `${h} cm`),
                    correct: `${perim} cm`,
                    options: shuffle([`${perim} cm`, `${w * h} cm`, `${w + h} cm`, `${perim + 4} cm`]),
                    hint: `Suma los 4 lados: ${w} + ${h} + ${w} + ${h}.`,
                    explain: `Perímetro = 2 × (${w} + ${h}) = ${perim} cm.`
                };
            }
            case "g5_frac_to_dec": {
                const list = [
                    { f: "1/2", d: "0.5" }, { f: "1/4", d: "0.25" }, { f: "3/4", d: "0.75" },
                    { f: "1/5", d: "0.2" }, { f: "2/5", d: "0.4" }, { f: "3/10", d: "0.3" }, { f: "7/10", d: "0.7" }
                ];
                const item = pick(list);
                const others = shuffle(list.filter(x => x.d !== item.d)).slice(0, 3).map(x => x.d);
                return {
                    tag: "5to Grado • Fracción a Decimal",
                    prompt: `Expresa ${item.f} como número decimal:`,
                    visual: `<div class="aa-math-card">${item.f} = ?</div>`,
                    correct: item.d,
                    options: shuffle([item.d, ...others]),
                    hint: "Divide el numerador entre el denominador.",
                    explain: `${item.f} = ${item.d}.`
                };
            }
            case "g5_dec_add_sub": {
                const a = rand(15, 65) / 10, b = rand(11, 35) / 10;
                const ans = Number((a + b).toFixed(1)).toFixed(1);
                return {
                    tag: "5to Grado • Decimales",
                    prompt: `Suma: ${a.toFixed(1)} + ${b.toFixed(1)}`,
                    visual: `<div class="aa-math-card">${a.toFixed(1)} + ${b.toFixed(1)} = ?</div>`,
                    correct: ans,
                    options: shuffle([ans, (Number(ans) + 0.1).toFixed(1), (Number(ans) - 0.1).toFixed(1), (Number(ans) + 1).toFixed(1)]),
                    hint: "Alinea el punto decimal y suma décimas y enteros.",
                    explain: `${a.toFixed(1)} + ${b.toFixed(1)} = ${ans}.`
                };
            }
            case "g5_dec_compare": {
                const base = rand(2, 8);
                const pairs = [[`${base}.5`, `${base}.25`, ">"], [`${base}.08`, `${base}.8`, "<"], [`${base}.4`, `${base}.40`, "="], [`${base}.7`, `${base}.69`, ">"]];
                const [a, b, ans] = pick(pairs);
                return {
                    tag: "5to Grado • Orden Decimal",
                    prompt: "Compara ambos números decimales:",
                    visual: `<div class="aa-math-card">${a} &nbsp; [ ? ] &nbsp; ${b}</div>`,
                    correct: ans,
                    options: shuffle([">", "<", "=", "≠"]),
                    hint: "Compara posición por posición desde la izquierda; 0.5 equivale a 0.50.",
                    explain: `${a} ${ans} ${b}.`
                };
            }
            case "g5_pemdas": {
                const a = rand(2, 6), b = rand(3, 8), c = rand(4, 15), ans = a * b + c;
                return {
                    tag: "5to Grado • Jerarquía",
                    prompt: `Calcula: ${c} + ${a} × ${b}`,
                    visual: `<div class="aa-math-card">${c} + ${a} × ${b} = ?</div>`,
                    correct: ans,
                    options: shuffle([ans, (c + a) * b, ans + a, Math.max(1, ans - 2)]),
                    hint: `Primero resuelve ${a} × ${b} = ${a * b}, luego suma ${c}.`,
                    explain: `${c} + ${a * b} = ${ans}.`
                };
            }
            case "g5_powers": {
                const sq = Math.random() > 0.35, base = sq ? rand(2, 10) : rand(2, 4), exp = sq ? 2 : 3;
                const ans = Math.pow(base, exp);
                return {
                    tag: "5to Grado • Potencias",
                    prompt: `Calcula la potencia:`,
                    visual: `<div class="aa-math-card">${base}<sup>${exp}</sup> = ?</div>`,
                    correct: ans,
                    options: shuffle([ans, base * exp, ans + base, Math.max(1, ans - base)]),
                    hint: `Multiplica ${base} por sí mismo ${exp} veces.`,
                    explain: `${base}^${exp} = ${ans}.`
                };
            }
            case "g5_lcm_gcd": {
                const pairs = [{ a: 4, b: 6, mcm: 12 }, { a: 3, b: 5, mcm: 15 }, { a: 6, b: 8, mcm: 24 }, { a: 4, b: 10, mcm: 20 }, { a: 6, b: 9, mcm: 18 }];
                const p = pick(pairs);
                return {
                    tag: "5to Grado • MCM",
                    prompt: `Halla el Mínimo Común Múltiplo de ${p.a} y ${p.b}:`,
                    visual: `<div class="aa-math-card">MCM(${p.a}, ${p.b}) = ?</div>`,
                    correct: p.mcm,
                    options: shuffle([p.mcm, p.mcm + p.a, Math.max(2, p.mcm - 2), p.a + p.b]),
                    hint: `Busca el menor múltiplo positivo común a ${p.a} y ${p.b}.`,
                    explain: `MCM(${p.a}, ${p.b}) = ${p.mcm}.`
                };
            }
            case "g5_areas": {
                const base = rand(4, 12) * 2, h = rand(3, 9), area = (base * h) / 2;
                return {
                    tag: "5to Grado • Área de Triángulo",
                    prompt: "Calcula el ÁREA del triángulo:",
                    visual: svgPolygon("tri", `${base} m`, `${h} m`),
                    correct: `${area} m²`,
                    options: shuffle([`${area} m²`, `${base * h} m²`, `${base + h} m²`, `${area + 6} m²`]),
                    hint: `Área = (Base × Altura) ÷ 2 = (${base} × ${h}) ÷ 2.`,
                    explain: `Área = ${area} m².`
                };
            }
            case "g5_rule_of_three": {
                const unit = rand(3, 9), q1 = 2, q2 = rand(4, 7), cost1 = unit * q1, ans = unit * q2;
                return {
                    tag: "5to Grado • Proporcionalidad",
                    prompt: `Si ${q1} unidades cuestan ${cost1}, ¿cuánto cuestan ${q2} unidades al mismo ritmo?`,
                    visual: `<div class="aa-math-card">${q1} → ${cost1} &nbsp;|&nbsp; ${q2} → ?</div>`,
                    correct: String(ans),
                    options: makeNumOptions(ans, [-unit, unit, -2, 2]),
                    hint: `El valor unitario es ${cost1} ÷ ${q1} = ${unit}; multiplica por ${q2}.`,
                    explain: `${q2} × ${unit} = ${ans}.`
                };
            }
            case "g6_percent_basic": {
                const pct = pick([10, 25, 50, 75]);
                const base = pct === 10 ? rand(2, 15) * 10 : rand(2, 12) * 4;
                const ans = (base * pct) / 100;
                return {
                    tag: "6to Grado • Porcentajes",
                    prompt: `Calcula el ${pct}% de ${base}:`,
                    visual: `<div class="aa-math-card">${pct}% de ${base} = ?</div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-5, 5, -2, 2, 10]),
                    hint: `Multiplica ${base} por ${pct / 100}.`,
                    explain: `El ${pct}% de ${base} es ${ans}.`
                };
            }
            case "g6_discounts": {
                const price = rand(4, 12) * 10, disc = pick([10, 20, 50]);
                const finalPrice = price - (price * disc) / 100;
                return {
                    tag: "6to Grado • Descuentos",
                    prompt: `Un artículo de ${price} tiene ${disc}% de descuento. ¿Cuál es el precio final?`,
                    visual: `<div class="aa-math-card">${price} - ${disc}%</div>`,
                    correct: finalPrice,
                    options: shuffle([finalPrice, (price * disc) / 100, price + (price * disc) / 100, Math.max(5, finalPrice - 5)]),
                    hint: `Calcula el descuento y réstalo de ${price}.`,
                    explain: `Precio final = ${finalPrice}.`
                };
            }
            case "g6_ratios": {
                const r = rand(2, 5), mult = rand(3, 6), a = mult, ans = r * mult;
                return {
                    tag: "6to Grado • Razones",
                    prompt: `La razón es 1 : ${r}. Si la primera parte es ${a}, ¿cuál es la segunda?`,
                    visual: `<div class="aa-math-card">1 : ${r} = ${a} : ?</div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-r, r, -2, 2]),
                    hint: `Multiplica ${r} por ${a}.`,
                    explain: `${a} : ${ans} mantiene la razón 1 : ${r}.`
                };
            }
            case "g6_equations": {
                if (Math.random() > 0.5) {
                    const a = rand(3, 8), x = rand(3, 11), b = a * x;
                    return {
                        tag: "6to Grado • Ecuación Lineal",
                        prompt: "Resuelve para x:",
                        visual: `<div class="aa-math-card">${a}x = ${b}</div>`,
                        correct: `x = ${x}`,
                        options: shuffle([`x = ${x}`, `x = ${b - a}`, `x = ${b + a}`, `x = ${x + 2}`]),
                        hint: `Divide ${b} entre ${a}.`,
                        explain: `x = ${b} ÷ ${a} = ${x}.`
                    };
                }
                const x = rand(5, 22), a = rand(6, 18), b = x + a;
                return {
                    tag: "6to Grado • Ecuación Lineal",
                    prompt: "Resuelve para x:",
                    visual: `<div class="aa-math-card">x + ${a} = ${b}</div>`,
                    correct: `x = ${x}`,
                    options: shuffle([`x = ${x}`, `x = ${b + a}`, `x = ${x + 1}`, `x = ${Math.max(1, x - 2)}`]),
                    hint: `Resta ${a} a ambos lados.`,
                    explain: `x = ${b} - ${a} = ${x}.`
                };
            }
            case "g6_integers": {
                const start = rand(-6, -1), rise = rand(3, 9), ans = start + rise;
                return {
                    tag: "6to Grado • Enteros",
                    prompt: `La temperatura era ${start}°C y subió ${rise}°C. ¿Cuál es la nueva temperatura?`,
                    visual: `<div class="aa-math-card">${start} + ${rise} = ?</div>`,
                    correct: `${ans}°C`,
                    options: shuffle([`${ans}°C`, `${start - rise}°C`, `${-ans}°C`, `${ans + 2}°C`]),
                    hint: `Suma ${start} + ${rise} en la recta numérica.`,
                    explain: `${start} + ${rise} = ${ans}°C.`
                };
            }
            case "g6_patterns": {
                const mult = rand(2, 5), offset = rand(1, 4);
                const seq = [1, 2, 3, 4].map(n => n * mult + offset);
                const ans = 5 * mult + offset;
                return {
                    tag: "6to Grado • Patrones",
                    prompt: "Halla el siguiente término de la sucesión:",
                    visual: `<div class="aa-math-card">${seq.join(", ")}, <b>?</b></div>`,
                    correct: ans,
                    options: makeNumOptions(ans, [-mult, mult, -1, 1]),
                    hint: `Cada paso suma ${mult}.`,
                    explain: `${seq[3]} + ${mult} = ${ans}.`
                };
            }
            case "g6_vol_circle": {
                const l = rand(2, 5), w = rand(2, 4), h = rand(2, 5), vol = l * w * h;
                return {
                    tag: "6to Grado • Volumen",
                    prompt: `Calcula el volumen de un prisma de ${l} cm × ${w} cm × ${h} cm:`,
                    visual: `<div class="aa-math-card">V = ${l} × ${w} × ${h}</div>`,
                    correct: `${vol} cm³`,
                    options: shuffle([`${vol} cm³`, `${l + w + h} cm³`, `${l * w} cm³`, `${vol + 4} cm³`]),
                    hint: `Multiplica largo × ancho × alto.`,
                    explain: `V = ${vol} cm³.`
                };
            }
            case "g6_stats_prob":
            default: {
                const n1 = rand(6, 10), n2 = rand(6, 10), n3 = rand(6, 10) * 3 - n1 - n2;
                const avg = Math.round((n1 + n2 + n3) / 3);
                return {
                    tag: "6to Grado • Promedio",
                    prompt: `Calcula el promedio de: ${n1}, ${n2} y ${n3}`,
                    visual: `<div class="aa-math-card">[ ${n1}, ${n2}, ${n3} ]</div>`,
                    correct: avg,
                    options: makeNumOptions(avg),
                    hint: `Suma los tres valores y divide entre 3.`,
                    explain: `(${n1} + ${n2} + ${n3}) ÷ 3 = ${avg}.`
                };
            }
        }
    };
})();
