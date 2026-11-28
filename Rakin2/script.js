"use strict";

const PESOS_DIFICULTAD = Object.freeze({
  facil: 10,
  media: 20,
  dificil: 30
});

const ETIQUETAS_DIFICULTAD = Object.freeze({
  facil: { texto: "Fácil", clase: "badge--easy" },
  media: { texto: "Media", clase: "badge--medium" },
  dificil: { texto: "Difícil", clase: "badge--hard" }
});

const ETIQUETAS_SECCION = Object.freeze({
  aritmetica: "Aritmética",
  algebra: "Álgebra",
  geometria: "Geometría",
  trigonometria: "Trigonometría",
  calculo: "Cálculo",
  estadistica: "Estadística",
  probabilidad: "Probabilidad",
  "logica-acertijos": "Lógica y acertijos matemáticos",
  "calculo-mental": "Cálculo mental",
  "historia-matematicas": "Historia de las matemáticas"
});

const BANCO_PREGUNTAS = [
  // ============================================================
  // 1. ARITMÉTICA (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 1,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el resultado de 48 + 37?",
    opciones: ["75", "85", "83", "95"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "48 + 30 = 78; 78 + 7 = 85."
  },
  {
    id: 2,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el resultado de 9 * 7?",
    opciones: ["56", "63", "72", "49"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "9 multiplicado por 7 es 63."
  },
  {
    id: 3,
    seccion: "aritmetica",
    enunciado: "¿Cuánto es 144 / 12?",
    opciones: ["10", "11", "12", "14"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "12 * 12 = 144, por lo tanto 144 / 12 = 12."
  },
  {
    id: 4,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el residuo (módulo) de dividir 29 entre 5?",
    opciones: ["2", "3", "4", "5"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "5 * 5 = 25, y 29 - 25 = 4."
  },
  {
    id: 5,
    seccion: "aritmetica",
    enunciado: "¿Cuál de los siguientes números es primo?",
    opciones: ["15", "21", "17", "27"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "17 solo es divisible por 1 y por sí mismo."
  },
  {
    id: 6,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el resultado de 1/4 + 3/8?",
    opciones: ["4/12", "5/8", "7/8", "1/2"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "1/4 equivale a 2/8; 2/8 + 3/8 = 5/8."
  },
  {
    id: 7,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el máximo común divisor (MCD) de 24 y 36?",
    opciones: ["6", "8", "12", "18"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "Los divisores comunes de 24 y 36 son 1, 2, 3, 4, 6 y 12; el mayor es 12."
  },
  {
    id: 8,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el mínimo común múltiplo (mcm) de 6 y 15?",
    opciones: ["20", "30", "45", "90"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "Los múltiplos de 6 y 15 coinciden por primera vez en 30."
  },
  {
    id: 9,
    seccion: "aritmetica",
    enunciado: "¿Cuánto es el 15% de 200?",
    opciones: ["25", "30", "35", "40"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "El 10% de 200 es 20 y el 5% es 10; 20 + 10 = 30."
  },
  {
    id: 10,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el valor de (-3) * (-4) + (-5)?",
    opciones: ["7", "17", "-7", "-17"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "(-3) * (-4) = 12; luego 12 + (-5) = 7."
  },
  {
    id: 11,
    seccion: "aritmetica",
    enunciado: "¿Cuál es el resto de dividir 7¹⁰⁰ entre 6?",
    opciones: ["0", "1", "3", "5"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Como 7 ≡ 1 (mod 6), 7¹⁰⁰ ≡ 1¹⁰⁰ = 1 (mod 6)."
  },
  {
    id: 12,
    seccion: "aritmetica",
    enunciado: "¿Cuántos divisores positivos tiene el número 12?",
    opciones: ["4", "5", "6", "8"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "12 = 2² * 3¹; el número de divisores es (2 + 1)(1 + 1) = 6."
  },
  {
    id: 13,
    seccion: "aritmetica",
    enunciado: "¿En qué dígito termina 3²⁰?",
    opciones: ["1", "3", "7", "9"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Las unidades de 3ⁿ ciclan cada 4 (3, 9, 7, 1). Como 20 es múltiplo de 4, termina en 1."
  },
  {
    id: 14,
    seccion: "aritmetica",
    enunciado: "¿Cuál es la suma de todos los números enteros del 1 al 50?",
    opciones: ["1225", "1250", "1275", "1300"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "n(n + 1)/2 con n = 50: 50 * 51 / 2 = 1275."
  },
  {
    id: 15,
    seccion: "aritmetica",
    enunciado: "Si dos números tienen MCD = 6 y mcm = 60, ¿cuál es el producto de ambos números?",
    opciones: ["66", "120", "360", "720"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "a * b = MCD(a, b) * mcm(a, b) = 6 * 60 = 360."
  },

  // ============================================================
  // 2. ÁLGEBRA (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 16,
    seccion: "algebra",
    enunciado: "Resuelve para x: x + 9 = 21",
    opciones: ["10", "11", "12", "13"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "x = 21 - 9 = 12."
  },
  {
    id: 17,
    seccion: "algebra",
    enunciado: "¿Cuál es el resultado de simplificar 4a + 3a - 2a?",
    opciones: ["3a", "5a", "7a", "9a"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "4 + 3 - 2 = 5, resultando en 5a."
  },
  {
    id: 18,
    seccion: "algebra",
    enunciado: "Si y = 3, ¿cuál es el valor de 2y + 5?",
    opciones: ["10", "11", "13", "16"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "2(3) + 5 = 6 + 5 = 11."
  },
  {
    id: 19,
    seccion: "algebra",
    enunciado: "Resuelve para x: 4x = 28",
    opciones: ["6", "7", "8", "24"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "x = 28 / 4 = 7."
  },
  {
    id: 20,
    seccion: "algebra",
    enunciado: "¿Cuál es el resultado de expandir 3(x + 4)?",
    opciones: ["3x + 4", "3x + 7", "3x + 12", "x + 12"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "Aplicando propiedad distributiva: 3*x + 3*4 = 3x + 12."
  },
  {
    id: 21,
    seccion: "algebra",
    enunciado: "¿A qué es igual el binomio al cuadrado (x + 5)²?",
    opciones: ["x² + 25", "x² + 5x + 25", "x² + 10x + 25", "2x + 10"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "(a + b)² = a² + 2ab + b², por lo que (x + 5)² = x² + 10x + 25."
  },
  {
    id: 22,
    seccion: "algebra",
    enunciado: "Factoriza la diferencia de cuadrados: x² - 16",
    opciones: ["(x - 4)²", "(x + 4)²", "(x - 4)(x + 4)", "(x - 8)(x + 2)"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "a² - b² = (a - b)(a + b), con a = x y b = 4."
  },
  {
    id: 23,
    seccion: "algebra",
    enunciado: "Resuelve la inecuación: 2x - 3 > 7",
    opciones: ["x > 2", "x > 5", "x < 5", "x >= 5"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "2x > 10 => x > 5."
  },
  {
    id: 24,
    seccion: "algebra",
    enunciado: "En el sistema x + y = 10 y x - y = 4, ¿cuánto vale x?",
    opciones: ["3", "6", "7", "14"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "Sumando ambas ecuaciones: 2x = 14 => x = 7."
  },
  {
    id: 25,
    seccion: "algebra",
    enunciado: "¿Cuál es la pendiente m de la recta y = -3x + 7?",
    opciones: ["3", "-3", "7", "-7"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "En y = mx + b, la pendiente m es -3."
  },
  {
    id: 26,
    seccion: "algebra",
    enunciado: "¿Cuáles son las raíces reales de x² - 5x + 6 = 0?",
    opciones: ["x = 1 y x = 6", "x = 2 y x = 3", "x = -2 y x = -3", "x = -1 y x = -6"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "(x - 2)(x - 3) = 0, por lo que las raíces son 2 y 3."
  },
  {
    id: 27,
    seccion: "algebra",
    enunciado: "¿Cuál es el discriminante Δ = b² - 4ac de 2x² + 4x + 2 = 0?",
    opciones: ["0", "8", "16", "-8"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Δ = 4² - 4(2)(2) = 16 - 16 = 0."
  },
  {
    id: 28,
    seccion: "algebra",
    enunciado: "Si f(x) = 2x - 1 y g(x) = x², ¿cuánto vale (f ∘ g)(3)?",
    opciones: ["17", "25", "11", "35"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Primero g(3) = 9; luego f(9) = 2(9) - 1 = 17."
  },
  {
    id: 29,
    seccion: "algebra",
    enunciado: "¿Para qué valor de k el vector (k, 4) es perpendicular a (2, -3)?",
    opciones: ["6", "-6", "12", "-12"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "2k + 4(-3) = 0 => 2k = 12 => k = 6."
  },
  {
    id: 30,
    seccion: "algebra",
    enunciado: "Si r₁ y r₂ son las raíces de x² - 8x + 12 = 0, ¿cuánto vale 1/r₁ + 1/r₂?",
    opciones: ["2/3", "3/2", "8/12", "4/3"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "(r₁ + r₂) / (r₁ * r₂) = 8 / 12 = 2/3."
  },

  // ============================================================
  // 3. GEOMETRÍA (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 31,
    seccion: "geometria",
    enunciado: "¿Cuánto suman los ángulos interiores de cualquier triángulo en el plano euclidiano?",
    opciones: ["90°", "180°", "270°", "360°"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "La suma de los ángulos interiores de un triángulo siempre es 180°."
  },
  {
    id: 32,
    seccion: "geometria",
    enunciado: "¿Cuál es el área de un rectángulo de base 8 cm y altura 5 cm?",
    opciones: ["13 cm²", "26 cm²", "40 cm²", "80 cm²"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "Área = base * altura = 8 * 5 = 40 cm²."
  },
  {
    id: 33,
    seccion: "geometria",
    enunciado: "¿Cuál es el perímetro de un cuadrado cuyo lado mide 7 cm?",
    opciones: ["14 cm", "21 cm", "28 cm", "49 cm"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "Perímetro = 4 * lado = 4 * 7 = 28 cm."
  },
  {
    id: 34,
    seccion: "geometria",
    enunciado: "¿Cómo se llama un polígono de 6 lados?",
    opciones: ["Pentágono", "Hexágono", "Heptágono", "Octágono"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "Un polígono de 6 lados es un hexágono."
  },
  {
    id: 35,
    seccion: "geometria",
    enunciado: "Si el radio de un círculo mide 5 cm, ¿cuánto mide su diámetro?",
    opciones: ["2.5 cm", "5 cm", "10 cm", "25 cm"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "El diámetro es el doble del radio: 2 * 5 = 10 cm."
  },
  {
    id: 36,
    seccion: "geometria",
    enunciado: "En un triángulo rectángulo con catetos de 6 cm y 8 cm, ¿cuánto mide la hipotenusa?",
    opciones: ["10 cm", "12 cm", "14 cm", "9 cm"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "Por Pitágoras: √(6² + 8²) = √100 = 10 cm."
  },
  {
    id: 37,
    seccion: "geometria",
    enunciado: "¿Cuánto suman los ángulos interiores de un pentágono regular?",
    opciones: ["360°", "540°", "720°", "900°"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "(5 - 2) * 180° = 540°."
  },
  {
    id: 38,
    seccion: "geometria",
    enunciado: "¿Cuál es el volumen de un cubo de arista 4 cm?",
    opciones: ["12 cm³", "16 cm³", "48 cm³", "64 cm³"],
    indiceCorrecto: 3,
    dificultad: "media",
    explicacion: "Volumen = 4³ = 64 cm³."
  },
  {
    id: 39,
    seccion: "geometria",
    enunciado: "¿Cuál es el área de un triángulo con base 10 cm y altura 6 cm?",
    opciones: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "Área = (10 * 6) / 2 = 30 cm²."
  },
  {
    id: 40,
    seccion: "geometria",
    enunciado: "¿Cuál es la distancia entre los puntos A(0, 0) y B(3, 4) en el plano cartesiano?",
    opciones: ["5", "7", "12", "25"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "d = √(3² + 4²) = 5."
  },
  {
    id: 41,
    seccion: "geometria",
    enunciado: "¿Cuántas diagonales tiene un hexágono convexo?",
    opciones: ["6", "9", "12", "15"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "n(n - 3)/2 con n = 6: 6 * 3 / 2 = 9 diagonales."
  },
  {
    id: 42,
    seccion: "geometria",
    enunciado: "En una circunferencia, un ángulo central mide 80°. ¿Cuánto mide el ángulo inscrito que subtiende el mismo arco?",
    opciones: ["20°", "40°", "80°", "160°"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Un ángulo inscrito mide la mitad del central: 80° / 2 = 40°."
  },
  {
    id: 43,
    seccion: "geometria",
    enunciado: "¿Cuál es el área de un sector circular de 90° en un círculo de radio 6?",
    opciones: ["3π", "6π", "9π", "36π"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "90° es 1/4 del círculo: (1/4) * π * 6² = 9π."
  },
  {
    id: 44,
    seccion: "geometria",
    enunciado: "¿Cuál es el volumen de un cilindro de radio 3 cm y altura 5 cm?",
    opciones: ["15π cm³", "30π cm³", "45π cm³", "75π cm³"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "V = π * 3² * 5 = 45π cm³."
  },
  {
    id: 45,
    seccion: "geometria",
    enunciado: "Si el radio de una esfera se duplica, ¿por qué factor se multiplica su volumen?",
    opciones: ["2", "4", "6", "8"],
    indiceCorrecto: 3,
    dificultad: "dificil",
    explicacion: "El volumen varía con el cubo del radio: (2r)³ = 8r³."
  },

  // ============================================================
  // 4. TRIGONOMETRÍA (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 46,
    seccion: "trigonometria",
    enunciado: "¿A cuántos grados equivale π radianes?",
    opciones: ["90°", "180°", "270°", "360°"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "π rad = 180°."
  },
  {
    id: 47,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor de sin(0°)?",
    opciones: ["0", "1", "-1", "√2/2"],
    indiceCorrecto: 0,
    dificultad: "facil",
    explicacion: "El seno de 0° es 0."
  },
  {
    id: 48,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor de cos(0°)?",
    opciones: ["0", "1", "-1", "1/2"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "El coseno de 0° es 1."
  },
  {
    id: 49,
    seccion: "trigonometria",
    enunciado: "En un triángulo rectángulo, ¿cómo se define la tangente de un ángulo agudo θ?",
    opciones: [
      "Cateto opuesto / Hipotenusa",
      "Cateto adyacente / Hipotenusa",
      "Cateto opuesto / Cateto adyacente",
      "Hipotenusa / Cateto opuesto"
    ],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "tan(θ) = cateto opuesto / cateto adyacente."
  },
  {
    id: 50,
    seccion: "trigonometria",
    enunciado: "¿A cuántos radianes equivalen 90°?",
    opciones: ["π/4", "π/3", "π/2", "π"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "90° * (π / 180°) = π/2 radianes."
  },
  {
    id: 51,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor de sin(30°)?",
    opciones: ["0", "1/2", "√2/2", "√3/2"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "sin(30°) = 1/2."
  },
  {
    id: 52,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor de cos(60°)?",
    opciones: ["0", "1/2", "√2/2", "√3/2"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "cos(60°) = 1/2."
  },
  {
    id: 53,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor de tan(45°)?",
    opciones: ["0", "1", "√3", "No está definida"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "En un triángulo rectángulo isósceles de 45°, tan(45°) = 1."
  },
  {
    id: 54,
    seccion: "trigonometria",
    enunciado: "Según la identidad pitagórica fundamental, ¿a qué equivale sin²(θ) + cos²(θ)?",
    opciones: ["0", "1", "2", "tan(θ)"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "Para cualquier ángulo θ, sin²(θ) + cos²(θ) = 1."
  },
  {
    id: 55,
    seccion: "trigonometria",
    enunciado: "¿En qué cuadrante son positivos tanto el seno como el coseno?",
    opciones: ["Primer cuadrante", "Segundo cuadrante", "Tercer cuadrante", "Cuarto cuadrante"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "En el primer cuadrante (0° a 90°), ambos son positivos."
  },
  {
    id: 56,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor de sin(150°)?",
    opciones: ["-1/2", "1/2", "-√3/2", "√3/2"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "sin(150°) = sin(30°) = 1/2."
  },
  {
    id: 57,
    seccion: "trigonometria",
    enunciado: "¿A qué equivale la identidad del ángulo doble sin(2θ)?",
    opciones: ["2sin(θ)", "sin²(θ) - cos²(θ)", "2sin(θ)cos(θ)", "cos²(θ) - sin²(θ)"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "sin(2θ) = 2sin(θ)cos(θ)."
  },
  {
    id: 58,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el valor exacto de cos(π)?",
    opciones: ["0", "1", "-1", "∞"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "cos(180°) = -1."
  },
  {
    id: 59,
    seccion: "trigonometria",
    enunciado: "Si sin(θ) = 3/5 y θ está en el primer cuadrante, ¿cuánto vale cos(θ)?",
    opciones: ["3/4", "4/5", "5/4", "2/5"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "cos(θ) = √(1 - 9/25) = 4/5."
  },
  {
    id: 60,
    seccion: "trigonometria",
    enunciado: "¿Cuál es el periodo fundamental de la función f(x) = cos(3x)?",
    opciones: ["2π", "2π/3", "π/3", "6π"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "El periodo de cos(bx) es 2π/|b| = 2π/3."
  },

  // ============================================================
  // 5. CÁLCULO (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 61,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de una función constante f(x) = 7?",
    opciones: ["7", "1", "0", "7x"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "La derivada de una constante es 0."
  },
  {
    id: 62,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de f(x) = x?",
    opciones: ["0", "1", "x", "x²"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "d/dx(x) = 1."
  },
  {
    id: 63,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de f(x) = x³?",
    opciones: ["3x", "3x²", "x²", "3x³"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "Por regla de la potencia: 3x²."
  },
  {
    id: 64,
    seccion: "calculo",
    enunciado: "¿Cuál es el límite cuando x tiende a 2 de f(x) = 3x + 1?",
    opciones: ["5", "6", "7", "8"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "3(2) + 1 = 7."
  },
  {
    id: 65,
    seccion: "calculo",
    enunciado: "¿Cuál es la integral indefinida ∫ 1 dx?",
    opciones: ["0", "1", "x + C", "x²/2 + C"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "La antiderivada de 1 es x + C."
  },
  {
    id: 66,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de f(x) = 4x³ - 5x² + 2x - 9?",
    opciones: ["12x² - 10x + 2", "12x² - 5x + 2", "4x² - 10x + 2", "12x³ - 10x² + 2x"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "Derivando término a término: 12x² - 10x + 2."
  },
  {
    id: 67,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de f(x) = sin(x)?",
    opciones: ["-sin(x)", "cos(x)", "-cos(x)", "tan(x)"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "d/dx(sin(x)) = cos(x)."
  },
  {
    id: 68,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de f(x) = eˣ?",
    opciones: ["xeˣ⁻¹", "eˣ", "ln(x)", "eˣ⁺¹"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "La derivada de eˣ es eˣ."
  },
  {
    id: 69,
    seccion: "calculo",
    enunciado: "¿Cuál es el resultado de ∫ x dx?",
    opciones: ["1", "x² + C", "x²/2 + C", "2x + C"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "∫ x dx = x²/2 + C."
  },
  {
    id: 70,
    seccion: "calculo",
    enunciado: "¿Cuál es el límite cuando x tiende a infinito de 1/x?",
    opciones: ["1", "∞", "0", "-1"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "Al crecer x sin límite, 1/x tiende a 0."
  },
  {
    id: 71,
    seccion: "calculo",
    enunciado: "¿Cuál es la derivada de f(x) = ln(x) para x > 0?",
    opciones: ["eˣ", "1/x", "-1/x²", "ln(x)/x"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "d/dx(ln(x)) = 1/x."
  },
  {
    id: 72,
    seccion: "calculo",
    enunciado: "¿Cuál es el valor de la integral definida ∫₀² 3x² dx?",
    opciones: ["4", "6", "8", "12"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "Evaluando x³ de 0 a 2: 2³ - 0³ = 8."
  },
  {
    id: 73,
    seccion: "calculo",
    enunciado: "¿Cuál es el límite cuando x tiende a 0 de sin(x)/x?",
    opciones: ["0", "1", "∞", "No existe"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Es un límite trigonométrico notable igual a 1."
  },
  {
    id: 74,
    seccion: "calculo",
    enunciado: "Por regla de la cadena, ¿cuál es la derivada de f(x) = (2x + 1)⁴?",
    opciones: ["4(2x + 1)³", "8(2x + 1)³", "2(2x + 1)³", "8(2x + 1)⁴"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "4(2x + 1)³ * 2 = 8(2x + 1)³."
  },
  {
    id: 75,
    seccion: "calculo",
    enunciado: "¿En qué punto x tiene un mínimo local la función f(x) = x² - 6x + 5?",
    opciones: ["x = -3", "x = 3", "x = 5", "x = 6"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "f'(x) = 2x - 6 = 0 => x = 3."
  },

  // ============================================================
  // 6. ESTADÍSTICA (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 76,
    seccion: "estadistica",
    enunciado: "¿Cuál es la media aritmética (promedio) de los datos [4, 6, 8, 10]?",
    opciones: ["6", "7", "8", "28"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "(4 + 6 + 8 + 10) / 4 = 28 / 4 = 7."
  },
  {
    id: 77,
    seccion: "estadistica",
    enunciado: "¿Cuál es la moda en el conjunto [2, 5, 3, 5, 8, 5, 1]?",
    opciones: ["2", "3", "5", "8"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "El 5 es el dato que más veces se repite."
  },
  {
    id: 78,
    seccion: "estadistica",
    enunciado: "¿Cuál es la mediana de los datos ordenados [3, 7, 9, 12, 15]?",
    opciones: ["7", "9", "10", "12"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "El valor central de los 5 datos ordenados es 9."
  },
  {
    id: 79,
    seccion: "estadistica",
    enunciado: "¿Cuál es el rango de los datos [12, 4, 19, 8, 15]?",
    opciones: ["7", "11", "15", "19"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "Rango = máximo - mínimo = 19 - 4 = 15."
  },
  {
    id: 80,
    seccion: "estadistica",
    enunciado: "Si la media de 5 números es 10, ¿cuál es la suma total de esos 5 números?",
    opciones: ["15", "25", "50", "100"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "Suma = 10 * 5 = 50."
  },
  {
    id: 81,
    seccion: "estadistica",
    enunciado: "¿Cuál es la mediana del conjunto [2, 8, 4, 10]?",
    opciones: ["5", "6", "7", "8"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "Ordenados: [2, 4, 8, 10]. Promedio de los dos centrales: (4 + 8)/2 = 6."
  },
  {
    id: 82,
    seccion: "estadistica",
    enunciado: "¿Cuál medida de tendencia central es menos sensible a valores atípicos (outliers)?",
    opciones: ["La media aritmética", "La mediana", "El rango", "La varianza"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "La mediana depende de la posición central, no de valores extremos."
  },
  {
    id: 83,
    seccion: "estadistica",
    enunciado: "En una distribución simétrica unimodal, ¿qué relación suele cumplirse?",
    opciones: [
      "Media = Mediana = Moda",
      "Media > Mediana > Moda",
      "Moda > Mediana > Media",
      "La mediana es siempre 0"
    ],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "En una distribución simétrica con un solo pico, media, mediana y moda coinciden."
  },
  {
    id: 84,
    seccion: "estadistica",
    enunciado: "¿Cuál es la varianza poblacional de los datos [2, 2, 2, 2]?",
    opciones: ["0", "1", "2", "4"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "No hay dispersión respecto a la media, así que la varianza es 0."
  },
  {
    id: 85,
    seccion: "estadistica",
    enunciado: "¿Qué percentil equivale exactamente a la mediana?",
    opciones: ["Percentil 25", "Percentil 50", "Percentil 75", "Percentil 90"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "El percentil 50 divide los datos ordenados en dos mitades iguales."
  },
  {
    id: 86,
    seccion: "estadistica",
    enunciado: "¿Cuál es la desviación estándar poblacional de los datos [4, 8]?",
    opciones: ["1", "2", "4", "16"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Media = 6; varianza = ((-2)² + 2²)/2 = 4; desviación estándar = √4 = 2."
  },
  {
    id: 87,
    seccion: "estadistica",
    enunciado: "Si se suma 5 a cada dato de un conjunto, ¿qué ocurre con la desviación estándar?",
    opciones: [
      "Aumenta en 5",
      "Se multiplica por 5",
      "Permanece igual",
      "Disminuye en 5"
    ],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "Sumar una constante desplaza los datos sin alterar su dispersión."
  },
  {
    id: 88,
    seccion: "estadistica",
    enunciado: "Si la correlación lineal de Pearson entre X e Y es r = -0.92, ¿cómo es la relación?",
    opciones: [
      "Lineal positiva fuerte",
      "Lineal negativa fuerte",
      "Sin relación",
      "Lineal negativa débil"
    ],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Un valor cercano a -1 indica una fuerte correlación lineal negativa."
  },
  {
    id: 89,
    seccion: "estadistica",
    enunciado: "¿Cómo se define el rango intercuartílico (RIC)?",
    opciones: ["Q4 - Q1", "Q3 - Q1", "Q3 - Q2", "Máximo - Q3"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "RIC = Q3 - Q1."
  },
  {
    id: 90,
    seccion: "estadistica",
    enunciado: "En una distribución normal con media μ = 100 y desviación estándar σ = 15, ¿cuál es el puntaje Z de x = 130?",
    opciones: ["1", "2", "-2", "30"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Z = (130 - 100) / 15 = 2."
  },

  // ============================================================
  // 7. PROBABILIDAD (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 91,
    seccion: "probabilidad",
    enunciado: "¿Cuál es la probabilidad de obtener cara al lanzar una moneda justa?",
    opciones: ["1/4", "1/3", "1/2", "1"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "1 caso favorable entre 2 posibles = 1/2."
  },
  {
    id: 92,
    seccion: "probabilidad",
    enunciado: "¿Cuál es la probabilidad de sacar un número par al lanzar un dado justo de 6 caras?",
    opciones: ["1/6", "1/3", "1/2", "2/3"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "3 pares ({2, 4, 6}) entre 6 caras = 3/6 = 1/2."
  },
  {
    id: 93,
    seccion: "probabilidad",
    enunciado: "¿Entre qué valores está comprendida siempre la probabilidad de cualquier evento?",
    opciones: ["-1 y 1", "0 y 1", "0 y 10", "1 y 100"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "Toda probabilidad cumple 0 <= P(A) <= 1."
  },
  {
    id: 94,
    seccion: "probabilidad",
    enunciado: "En una bolsa con 3 bolas rojas y 7 azules, ¿cuál es la probabilidad de sacar una roja?",
    opciones: ["3/10", "7/10", "3/7", "1/3"],
    indiceCorrecto: 0,
    dificultad: "facil",
    explicacion: "3 rojas de 10 bolas en total = 3/10."
  },
  {
    id: 95,
    seccion: "probabilidad",
    enunciado: "Si la probabilidad de que llueva hoy es 0.25, ¿cuál es la probabilidad de que NO llueva?",
    opciones: ["0.25", "0.50", "0.75", "1.00"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "1 - 0.25 = 0.75."
  },
  {
    id: 96,
    seccion: "probabilidad",
    enunciado: "Al lanzar un dado justo de 6 caras, ¿cuál es la probabilidad de obtener un número mayor que 4?",
    opciones: ["1/6", "1/3", "1/2", "2/3"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "{5, 6} son 2 casos de 6: 2/6 = 1/3."
  },
  {
    id: 97,
    seccion: "probabilidad",
    enunciado: "Si lanzas dos monedas justas, ¿cuál es la probabilidad de obtener dos caras?",
    opciones: ["1/2", "1/3", "1/4", "3/4"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "(1/2) * (1/2) = 1/4."
  },
  {
    id: 98,
    seccion: "probabilidad",
    enunciado: "¿Qué significa que dos eventos A y B sean mutuamente excluyentes?",
    opciones: [
      "Que no pueden ocurrir ambos al mismo tiempo",
      "Que P(A) + P(B) = 1",
      "Que uno depende del otro",
      "Que tienen la misma probabilidad"
    ],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "No pueden ocurrir de forma simultánea: P(A ∩ B) = 0."
  },
  {
    id: 99,
    seccion: "probabilidad",
    enunciado: "En una baraja estándar de 52 cartas, ¿cuál es la probabilidad de sacar un As?",
    opciones: ["1/52", "1/13", "4/13", "1/4"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "4 ases de 52 cartas = 4/52 = 1/13."
  },
  {
    id: 100,
    seccion: "probabilidad",
    enunciado: "¿Cuál es el valor esperado (esperanza matemática) al lanzar un dado justo de 6 caras?",
    opciones: ["3", "3.5", "4", "4.5"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "(1 + 2 + 3 + 4 + 5 + 6) / 6 = 21 / 6 = 3.5."
  },
  {
    id: 101,
    seccion: "probabilidad",
    enunciado: "Si lanzas dos dados justos de 6 caras, ¿cuál es la probabilidad de que la suma sea 7?",
    opciones: ["1/6", "1/12", "1/9", "5/36"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "6 combinaciones suman 7 de 36 resultados posibles: 6/36 = 1/6."
  },
  {
    id: 102,
    seccion: "probabilidad",
    enunciado: "En una caja hay 4 bolas blancas y 6 negras. Se sacan 2 bolas SIN reposición. ¿Probabilidad de que ambas sean blancas?",
    opciones: ["4/25", "2/15", "1/5", "6/25"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "(4/10) * (3/9) = 12/90 = 2/15."
  },
  {
    id: 103,
    seccion: "probabilidad",
    enunciado: "Si P(A) = 0.6, P(B) = 0.5 y P(A ∩ B) = 0.3, ¿cuál es P(A ∪ B)?",
    opciones: ["0.8", "1.1", "0.9", "0.3"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "0.6 + 0.5 - 0.3 = 0.8."
  },
  {
    id: 104,
    seccion: "probabilidad",
    enunciado: "¿Cuál es la probabilidad de obtener al menos un sello al lanzar 3 monedas justas?",
    opciones: ["1/8", "3/8", "7/8", "3/4"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "1 - P(3 caras) = 1 - 1/8 = 7/8."
  },
  {
    id: 105,
    seccion: "probabilidad",
    enunciado: "¿Qué teorema permite actualizar la probabilidad de una hipótesis a partir de nueva evidencia?",
    opciones: [
      "Teorema de Pitágoras",
      "Teorema de Bayes",
      "Teorema de Rolle",
      "Ley de los grandes números"
    ],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "El teorema de Bayes calcula probabilidades condicionales ante nueva evidencia."
  },

  // ============================================================
  // 8. LÓGICA Y ACERTIJOS MATEMÁTICOS (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 106,
    seccion: "logica-acertijos",
    enunciado: "Si un lápiz y un borrador cuestan $11 en total, y el lápiz cuesta $10 más que el borrador, ¿cuánto cuesta el borrador?",
    opciones: ["$1", "$0.50", "$5", "$1.50"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "Borrador = $0.50 y lápiz = $10.50; suman $11 y su diferencia es $10."
  },
  {
    id: 107,
    seccion: "logica-acertijos",
    enunciado: "¿Cuál es el siguiente número en la secuencia 2, 4, 8, 16, ...?",
    opciones: ["20", "24", "32", "64"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "Se multiplica por 2 en cada paso: 16 * 2 = 32."
  },
  {
    id: 108,
    seccion: "logica-acertijos",
    enunciado: "Tienes 6 manzanas y tomas 4. ¿Cuántas manzanas tienes?",
    opciones: ["2", "4", "6", "10"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "Tú tomaste 4 manzanas, así que tienes 4."
  },
  {
    id: 109,
    seccion: "logica-acertijos",
    enunciado: "¿Cuántos meses del año tienen 28 días?",
    opciones: ["1", "2", "6", "12"],
    indiceCorrecto: 3,
    dificultad: "facil",
    explicacion: "Los 12 meses tienen al menos 28 días."
  },
  {
    id: 110,
    seccion: "logica-acertijos",
    enunciado: "Un granjero tiene 17 ovejas y todas menos 9 mueren. ¿Cuántas ovejas le quedan?",
    opciones: ["8", "9", "17", "0"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "'Todas menos 9' significa que quedan 9 vivas."
  },
  {
    id: 111,
    seccion: "logica-acertijos",
    enunciado: "Si 5 máquinas tardan 5 minutos en hacer 5 piezas, ¿cuánto tardan 100 máquinas en hacer 100 piezas?",
    opciones: ["100 minutos", "20 minutos", "5 minutos", "1 minuto"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "Cada máquina hace 1 pieza en 5 minutos; 100 máquinas tardan 5 minutos."
  },
  {
    id: 112,
    seccion: "logica-acertijos",
    enunciado: "¿Qué número sigue en la sucesión de Fibonacci: 1, 1, 2, 3, 5, 8, ...?",
    opciones: ["11", "12", "13", "16"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "5 + 8 = 13."
  },
  {
    id: 113,
    seccion: "logica-acertijos",
    enunciado: "Un nenúfar duplica su tamaño cada día. Si cubre todo el estanque en 20 días, ¿en qué día cubría la mitad?",
    opciones: ["Día 10", "Día 15", "Día 19", "Día 18"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "Al duplicar cada día, el día anterior (día 19) cubría la mitad."
  },
  {
    id: 114,
    seccion: "logica-acertijos",
    enunciado: "En una habitación hay 3 interruptores afuera y 1 bombilla adentro (apagada). Puedes entrar una vez. ¿Cómo sabes cuál corresponde?",
    opciones: [
      "Encendiendo los 3 a la vez",
      "Encendiendo uno unos minutos, apagándolo, encendiendo otro y entrando",
      "No se puede saber",
      "Golpeando la puerta"
    ],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "Encendida = segundo; apagada y tibia = primero; apagada y fría = tercero."
  },
  {
    id: 115,
    seccion: "logica-acertijos",
    enunciado: "Si 'Si llueve, entonces el suelo está mojado' es verdadero, ¿qué podemos concluir si el suelo NO está mojado?",
    opciones: [
      "Que llovió poco",
      "Que NO llovió",
      "No se puede concluir nada",
      "Que va a llover"
    ],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "Por contraposición (modus tollens), si no está mojado entonces no llovió."
  },
  {
    id: 116,
    seccion: "logica-acertijos",
    enunciado: "Tienes 8 monedas idénticas a simple vista; 7 pesan igual y 1 es más pesada. Usando una balanza de platillos, ¿cuál es el mínimo de pesajes garantizado?",
    opciones: ["1", "2", "3", "4"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Pesa 3 contra 3 y luego resuelve el grupo correspondiente en 1 pesaje más (2 en total)."
  },
  {
    id: 117,
    seccion: "logica-acertijos",
    enunciado: "¿Cuál es el mínimo de calcetines que debes sacar a oscuras de un cajón con 10 negros y 10 blancos para asegurar un par del mismo color?",
    opciones: ["2", "3", "10", "11"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Con 3 calcetines y 2 colores, por principio del palomar siempre hay un par igual."
  },
  {
    id: 118,
    seccion: "logica-acertijos",
    enunciado: "En una isla hay caballeros (siempre dicen la verdad) y escuderos (siempre mienten). A dice: 'B es un escudero'. B dice: 'A y yo somos de distinto tipo'. ¿Qué es A?",
    opciones: ["Caballero", "Escudero", "Ambos son caballeros", "No se puede determinar"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Si A es escudero y B es caballero, A miente y B dice una verdad consistente (son de distinto tipo)."
  },
  {
    id: 119,
    seccion: "logica-acertijos",
    enunciado: "¿Cuántos cuadrados de cualquier tamaño hay en un tablero de 2×2?",
    opciones: ["4", "5", "6", "8"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "4 cuadrados de 1×1 más 1 cuadrado de 2×2 = 5."
  },
  {
    id: 120,
    seccion: "logica-acertijos",
    enunciado: "Un caracol sube 3 metros de día y resbala 2 metros de noche en un pozo de 10 metros. ¿En qué día llega a la cima?",
    opciones: ["Día 7", "Día 8", "Día 10", "Día 9"],
    indiceCorrecto: 1,
    dificultad: "dificil",
    explicacion: "Al fin del día 7 está en 7 m; en el día 8 sube 3 m y llega a 10 m."
  },

  // ============================================================
  // 9. CÁLCULO MENTAL (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 121,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 25 * 4?",
    opciones: ["80", "90", "100", "125"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "25 * 4 = 100."
  },
  {
    id: 122,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 100 - 37?",
    opciones: ["53", "63", "67", "73"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "100 - 37 = 63."
  },
  {
    id: 123,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 15 * 2?",
    opciones: ["20", "25", "30", "35"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "15 * 2 = 30."
  },
  {
    id: 124,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 80 / 4?",
    opciones: ["15", "20", "25", "40"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "80 / 4 = 20."
  },
  {
    id: 125,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 19 + 26?",
    opciones: ["35", "43", "45", "55"],
    indiceCorrecto: 2,
    dificultad: "facil",
    explicacion: "19 + 26 = 45."
  },
  {
    id: 126,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 15 * 15?",
    opciones: ["125", "200", "225", "250"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "1 * 2 = 2 seguido de 25 => 225."
  },
  {
    id: 127,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 250 * 0.2?",
    opciones: ["25", "50", "75", "125"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "250 / 5 = 50."
  },
  {
    id: 128,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 99 * 6?",
    opciones: ["546", "594", "606", "584"],
    indiceCorrecto: 1,
    dificultad: "media",
    explicacion: "(100 - 1) * 6 = 600 - 6 = 594."
  },
  {
    id: 129,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 125 * 8?",
    opciones: ["800", "900", "1000", "1250"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "125 * 8 = 1000."
  },
  {
    id: 130,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es el 50% de 340?",
    opciones: ["120", "150", "170", "180"],
    indiceCorrecto: 2,
    dificultad: "media",
    explicacion: "340 / 2 = 170."
  },
  {
    id: 131,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 35 * 35?",
    opciones: ["1025", "1125", "1225", "1325"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "3 * 4 = 12 seguido de 25 => 1225."
  },
  {
    id: 132,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 102 * 98?",
    opciones: ["9996", "10004", "9904", "9896"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "(100 + 2)(100 - 2) = 10000 - 4 = 9996."
  },
  {
    id: 133,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 75 * 12?",
    opciones: ["800", "850", "900", "950"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "75 * 4 = 300; 300 * 3 = 900."
  },
  {
    id: 134,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es 14 * 16?",
    opciones: ["204", "214", "224", "244"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "(15 - 1)(15 + 1) = 225 - 1 = 224."
  },
  {
    id: 135,
    seccion: "calculo-mental",
    enunciado: "¿Cuánto es el 75% de 160?",
    opciones: ["100", "110", "120", "140"],
    indiceCorrecto: 2,
    dificultad: "dificil",
    explicacion: "3/4 de 160 = 3 * 40 = 120."
  },

  // ============================================================
  // 10. HISTORIA DE LAS MATEMÁTICAS (15 preguntas: 5 fácil, 5 media, 5 difícil)
  // ============================================================
  {
    id: 136,
    seccion: "historia-matematicas",
    enunciado: "¿Qué civilización antigua desarrolló un sistema numérico vigesimal (base 20) y el concepto de cero posicional?",
    opciones: ["Los mayas", "Los romanos", "Los fenicios", "Los vikingos"],
    indiceCorrecto: 0,
    dificultad: "facil",
    explicacion: "La civilización maya empleó un sistema vigesimal con cero posicional."
  },
  {
    id: 137,
    seccion: "historia-matematicas",
    enunciado: "¿Qué símbolo representa el número 50 en la numeración romana?",
    opciones: ["X", "L", "C", "D"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "En numeración romana, L equivale a 50."
  },
  {
    id: 138,
    seccion: "historia-matematicas",
    enunciado: "¿A qué matemático griego se asocia comúnmente el teorema sobre triángulos rectángulos a² + b² = c²?",
    opciones: ["Pitágoras", "Arquímedes", "Euler", "Gauss"],
    indiceCorrecto: 0,
    dificultad: "facil",
    explicacion: "Se asocia tradicionalmente a Pitágoras."
  },
  {
    id: 139,
    seccion: "historia-matematicas",
    enunciado: "¿En qué continente se originó el sistema decimal posicional moderno que popularizaron los matemáticos árabes?",
    opciones: ["Europa", "Asia (India)", "África", "América"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "Surgió en la India y llegó a Europa a través del mundo islámico."
  },
  {
    id: 140,
    seccion: "historia-matematicas",
    enunciado: "¿Qué instrumento antiguo se usaba para realizar cálculos aritméticos mediante cuentas deslizantes?",
    opciones: ["Astrolabio", "Ábaco", "Compás", "Gnomon"],
    indiceCorrecto: 1,
    dificultad: "facil",
    explicacion: "El ábaco."
  },
  {
    id: 141,
    seccion: "historia-matematicas",
    enunciado: "¿Qué obra monumental de Euclides sistematizó la geometría en la Antigua Grecia?",
    opciones: ["Los Elementos", "El Almagesto", "Arithmetica", "Disquisitiones Arithmeticae"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "Los Elementos de Euclides."
  },
  {
    id: 142,
    seccion: "historia-matematicas",
    enunciado: "¿Qué matemático del siglo IX escribió un tratado clave que dio origen al término 'álgebra'?",
    opciones: ["Al-Juarismi", "Fibonacci", "René Descartes", "Blaise Pascal"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "Al-Juarismi (por 'al-jabr')."
  },
  {
    id: 143,
    seccion: "historia-matematicas",
    enunciado: "¿A quién se le atribuye la conexión sistemática entre el álgebra y la geometría mediante coordenadas (geometría analítica)?",
    opciones: ["René Descartes", "Isaac Newton", "Leonhard Euler", "Carl Friedrich Gauss"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "René Descartes."
  },
  {
    id: 144,
    seccion: "historia-matematicas",
    enunciado: "¿Qué famoso matemático suizo introdujo notaciones como f(x), e y π en su uso moderno?",
    opciones: ["Leonhard Euler", "Arquímedes", "Euclides", "Georg Cantor"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "Leonhard Euler."
  },
  {
    id: 145,
    seccion: "historia-matematicas",
    enunciado: "¿Qué matemático italiano popularizó en Europa la secuencia que lleva su nombre mediante el libro Liber Abaci (1202)?",
    opciones: ["Fibonacci", "Galileo Galilei", "Tartaglia", "Cardano"],
    indiceCorrecto: 0,
    dificultad: "media",
    explicacion: "Fibonacci (Leonardo de Pisa)."
  },
  {
    id: 146,
    seccion: "historia-matematicas",
    enunciado: "¿Qué dos figuras del siglo XVII desarrollaron de forma independiente las bases del cálculo infinitesimal?",
    opciones: [
      "Newton y Leibniz",
      "Euler y Gauss",
      "Fermat y Pascal",
      "Riemann y Hilbert"
    ],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Isaac Newton y Gottfried Wilhelm Leibniz."
  },
  {
    id: 147,
    seccion: "historia-matematicas",
    enunciado: "¿Qué problema de grafos resolvió Leonhard Euler en 1736 sentando las bases de la teoría de grafos y la topología?",
    opciones: [
      "Los siete puentes de Königsberg",
      "El problema de los cuatro colores",
      "La conjetura de Goldbach",
      "El último teorema de Fermat"
    ],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Los siete puentes de Königsberg."
  },
  {
    id: 148,
    seccion: "historia-matematicas",
    enunciado: "¿Qué matemático formuló la teoría de conjuntos transfinitos y demostró que existen distintos tamaños de infinito?",
    opciones: ["Georg Cantor", "Kurt Gödel", "Alan Turing", "David Hilbert"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Georg Cantor."
  },
  {
    id: 149,
    seccion: "historia-matematicas",
    enunciado: "¿Qué teoremas demostró Kurt Gödel en 1931 sobre los sistemas formales consistentes capaces de expresar aritmética?",
    opciones: [
      "Teoremas de incompletitud",
      "Teorema fundamental del álgebra",
      "Teorema del valor medio",
      "Teorema de Green"
    ],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Los teoremas de incompletitud de Gödel."
  },
  {
    id: 150,
    seccion: "historia-matematicas",
    enunciado: "¿Quién demostró en 1994–1995 el Último Teorema de Fermat (que xⁿ + yⁿ = zⁿ no tiene soluciones enteras positivas para n > 2)?",
    opciones: ["Andrew Wiles", "Grigori Perelman", "Terence Tao", "John von Neumann"],
    indiceCorrecto: 0,
    dificultad: "dificil",
    explicacion: "Andrew Wiles."
  }
];

const estado = {
  nombre: "",
  seccionSeleccionada: "todas",
  dificultadSeleccionada: "todas",
  preguntasActivas: [],
  puntajeMaximo: 0,
  indiceActual: 0,
  vectorRespuestas: [],
  puntaje: 0,
  racha: 0,
  mejorRacha: 0,
  respondida: false
};

const $ = (selector) => document.querySelector(selector);

const pantallas = {
  bienvenida: $("#screen-welcome"),
  quiz: $("#screen-quiz"),
  resultados: $("#screen-results")
};

const startForm = $("#start-form");
const nameInput = $("#student-name");
const sectionSelect = $("#question-section");
const difficultySelect = $("#question-difficulty");
const nameError = $("#name-error");
const nameField = nameInput.closest(".field");

const questionCounter = $("#question-counter");
const sectionBadge = $("#section-badge");
const difficultyBadge = $("#difficulty-badge");
const quizProgress = $("#quiz-progress");
const quizProgressFill = $("#quiz-progress-fill");
const scoreValue = $("#score-value");
const streakValue = $("#streak-value");
const questionTitle = $("#question-title");
const optionsContainer = $("#options-container");
const feedback = $("#feedback");
const feedbackText = $("#feedback-text");
const keyboardHint = $("#keyboard-hint");
const nextBtn = $("#next-btn");
const nextLabel = $("#next-label");

const resultName = $("#result-name");
const resultMessage = $("#result-message");
const finalScore = $("#final-score");
const maxScore = $("#max-score");
const finalPercentage = $("#final-percentage");
const performanceBar = $("#performance-bar");
const performanceFill = $("#performance-fill");
const performanceLabel = $("#performance-label");
const statCorrect = $("#stat-correct");
const statStreak = $("#stat-streak");
const statAccuracy = $("#stat-accuracy");
const restartBtn = $("#restart-btn");
const homeBtn = $("#home-btn");

const prefiereMovimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");

function mostrarPantalla(nombre) {
  Object.entries(pantallas).forEach(([clave, elemento]) => {
    elemento.hidden = clave !== nombre;
  });

  const destino =
    nombre === "quiz" ? questionTitle : nombre === "resultados" ? $("#results-title") : nameInput;

  window.requestAnimationFrame(() => {
    destino.focus({ preventScroll: true });
  });
}

function mostrarError(mensaje) {
  nameError.textContent = mensaje;
  nameError.hidden = false;
  nameField.classList.add("field--invalid");
  nameInput.setAttribute("aria-invalid", "true");
  nameInput.focus();
}

function limpiarError() {
  nameError.textContent = "";
  nameError.hidden = true;
  nameField.classList.remove("field--invalid");
  nameInput.removeAttribute("aria-invalid");
}

function obtenerPreguntasFiltradas(seccion, dificultad) {
  return BANCO_PREGUNTAS.filter((pregunta) => {
    const coincideSeccion = seccion === "todas" || pregunta.seccion === seccion;
    const coincideDificultad = dificultad === "todas" || pregunta.dificultad === dificultad;
    return coincideSeccion && coincideDificultad;
  });
}

startForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = nameInput.value.trim().replace(/\s+/g, " ");
  const seccion = sectionSelect.value;
  const dificultad = difficultySelect.value;

  if (nombre.length < 2) {
    mostrarError("Escribe un nombre de al menos 2 caracteres para comenzar.");
    return;
  }

  const filtradas = obtenerPreguntasFiltradas(seccion, dificultad);

  if (filtradas.length === 0) {
    mostrarError("No hay preguntas para esa combinación de sección y dificultad. Prueba otra.");
    return;
  }

  limpiarError();
  estado.nombre = nombre;
  estado.seccionSeleccionada = seccion;
  estado.dificultadSeleccionada = dificultad;
  estado.preguntasActivas = filtradas;
  estado.puntajeMaximo = calcularPuntajeMaximo(filtradas);
  iniciarQuiz();
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim().length >= 2) {
    limpiarError();
  }
});

[sectionSelect, difficultySelect].forEach((select) => {
  select.addEventListener("change", () => {
    const disponibles = obtenerPreguntasFiltradas(sectionSelect.value, difficultySelect.value);
    if (disponibles.length > 0 && nameError.textContent.includes("combinación")) {
      limpiarError();
    }
  });
});

function iniciarQuiz() {
  estado.indiceActual = 0;
  estado.vectorRespuestas = [];
  estado.puntaje = 0;
  estado.racha = 0;
  estado.mejorRacha = 0;
  estado.respondida = false;

  actualizarMarcador();
  renderizarPregunta();
  mostrarPantalla("quiz");
}

function renderizarPregunta() {
  const total = estado.preguntasActivas.length;
  const pregunta = estado.preguntasActivas[estado.indiceActual];
  const dificultad = ETIQUETAS_DIFICULTAD[pregunta.dificultad];
  const numeroPregunta = estado.indiceActual + 1;
  const porcentajeProgreso = (numeroPregunta / total) * 100;

  estado.respondida = false;

  questionCounter.textContent = `Pregunta ${numeroPregunta} de ${total}`;
  sectionBadge.textContent = ETIQUETAS_SECCION[pregunta.seccion] || pregunta.seccion;
  difficultyBadge.textContent = `${dificultad.texto} · ${PESOS_DIFICULTAD[pregunta.dificultad]} pts`;
  difficultyBadge.className = `badge ${dificultad.clase}`;

  quizProgress.setAttribute("aria-valuemax", String(total));
  quizProgress.setAttribute("aria-valuenow", String(numeroPregunta));
  quizProgressFill.style.width = `${porcentajeProgreso}%`;

  questionTitle.textContent = pregunta.enunciado;
  optionsContainer.replaceChildren();

  pregunta.opciones.forEach((opcion, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "option";
    boton.dataset.index = String(indice);
    boton.setAttribute("aria-label", `Opción ${indice + 1}: ${opcion}`);
    boton.addEventListener("click", () => responder(indice));

    const tecla = document.createElement("span");
    tecla.className = "option__key";
    tecla.setAttribute("aria-hidden", "true");
    tecla.textContent = String(indice + 1);

    const texto = document.createElement("span");
    texto.className = "option__text";
    texto.textContent = opcion;

    boton.append(tecla, texto);
    optionsContainer.append(boton);
  });

  feedback.hidden = true;
  feedback.className = "feedback";
  feedbackText.textContent = "";
  keyboardHint.hidden = false;
  nextBtn.hidden = true;
}

function responder(indiceSeleccionado) {
  if (estado.respondida) return;

  estado.respondida = true;

  const pregunta = estado.preguntasActivas[estado.indiceActual];
  const esCorrecta = indiceSeleccionado === pregunta.indiceCorrecto;
  const puntos = esCorrecta ? PESOS_DIFICULTAD[pregunta.dificultad] : 0;

  estado.vectorRespuestas.push({
    preguntaId: pregunta.id,
    seccion: pregunta.seccion,
    dificultad: pregunta.dificultad,
    indiceSeleccionado,
    esCorrecta,
    puntos
  });

  if (esCorrecta) {
    estado.racha += 1;
    estado.mejorRacha = Math.max(estado.mejorRacha, estado.racha);
  } else {
    estado.racha = 0;
  }

  estado.puntaje = sumatoriaPuntaje(estado.vectorRespuestas);

  const botones = Array.from(optionsContainer.querySelectorAll(".option"));
  botones.forEach((boton, indice) => {
    boton.disabled = true;

    if (indice === pregunta.indiceCorrecto) {
      boton.classList.add("is-correct");
    } else if (indice === indiceSeleccionado) {
      boton.classList.add("is-wrong");
    } else {
      boton.classList.add("is-dimmed");
    }
  });

  feedback.hidden = false;
  feedback.className = `feedback ${esCorrecta ? "feedback--correct" : "feedback--wrong"}`;

  if (esCorrecta) {
    feedbackText.textContent = `¡Correcto! +${puntos} puntos. ${pregunta.explicacion}`;
  } else {
    const respuestaCorrecta = pregunta.opciones[pregunta.indiceCorrecto];
    feedbackText.textContent = `Respuesta incorrecta. La opción correcta es "${respuestaCorrecta}". ${pregunta.explicacion}`;
  }

  actualizarMarcador();
  destacarElemento(esCorrecta ? scoreValue : streakValue);

  const esUltimaPregunta = estado.indiceActual === estado.preguntasActivas.length - 1;
  nextLabel.textContent = esUltimaPregunta ? "Ver resultados" : "Siguiente pregunta";
  keyboardHint.hidden = true;
  nextBtn.hidden = false;
  nextBtn.focus();
}

function sumatoriaPuntaje(vectorRespuestas) {
  let total = 0;
  for (let i = 0; i < vectorRespuestas.length; i += 1) {
    total += vectorRespuestas[i].puntos;
  }
  return total;
}

function calcularPuntajeMaximo(preguntas) {
  let total = 0;
  for (let i = 0; i < preguntas.length; i += 1) {
    total += PESOS_DIFICULTAD[preguntas[i].dificultad];
  }
  return total;
}

function actualizarMarcador() {
  scoreValue.textContent = String(estado.puntaje);
  streakValue.textContent = String(estado.racha);
}

function destacarElemento(elemento) {
  if (prefiereMovimientoReducido.matches) return;

  elemento.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.28)" },
      { transform: "scale(1)" }
    ],
    { duration: 380, easing: "ease-out" }
  );
}

nextBtn.addEventListener("click", () => {
  if (!estado.respondida) return;

  if (estado.indiceActual < estado.preguntasActivas.length - 1) {
    estado.indiceActual += 1;
    renderizarPregunta();
    questionTitle.focus({ preventScroll: true });
  } else {
    finalizarQuiz();
  }
});

function finalizarQuiz() {
  const total = estado.preguntasActivas.length;
  const aciertos = estado.vectorRespuestas.filter((respuesta) => respuesta.esCorrecta).length;
  const porcentaje = estado.puntajeMaximo > 0
    ? Math.round((estado.puntaje / estado.puntajeMaximo) * 100)
    : 0;
  const precision = total > 0 ? Math.round((aciertos / total) * 100) : 0;

  let nivel = "A seguir practicando";
  let mensaje = "Cada intento fortalece tu lógica. Repasa las explicaciones y vuelve a intentarlo.";
  let claseNivel = "is-low";

  if (porcentaje >= 80) {
    nivel = "Excelente";
    mensaje = "Dominas la lógica del reto. Tu capacidad para resolver algoritmos está en un gran nivel.";
    claseNivel = "";
  } else if (porcentaje >= 50) {
    nivel = "Buen nivel";
    mensaje = "Tienes una base sólida. Con un poco más de práctica dominarás los retos difíciles.";
    claseNivel = "is-medium";
  }

  resultName.textContent = estado.nombre;
  resultMessage.textContent = mensaje;
  finalScore.textContent = String(estado.puntaje);
  maxScore.textContent = String(estado.puntajeMaximo);
  finalPercentage.textContent = `${porcentaje}%`;
  statCorrect.textContent = `${aciertos} / ${total}`;
  statStreak.textContent = String(estado.mejorRacha);
  statAccuracy.textContent = `${precision}%`;
  performanceLabel.textContent = `${nivel} · ${aciertos} de ${total}`;

  finalPercentage.className = "results__percentage";
  performanceFill.className = "performance__fill";

  if (claseNivel) {
    finalPercentage.classList.add(claseNivel);
    performanceFill.classList.add(claseNivel);
  }

  performanceBar.setAttribute("aria-valuenow", String(porcentaje));
  performanceFill.style.width = "0%";
  mostrarPantalla("resultados");

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      performanceFill.style.width = `${porcentaje}%`;
    });
  });
}

function reiniciarTodo() {
  estado.nombre = "";
  estado.seccionSeleccionada = "todas";
  estado.dificultadSeleccionada = "todas";
  estado.preguntasActivas = [];
  estado.puntajeMaximo = 0;
  estado.indiceActual = 0;
  estado.vectorRespuestas = [];
  estado.puntaje = 0;
  estado.racha = 0;
  estado.mejorRacha = 0;
  estado.respondida = false;

  nameInput.value = "";
  sectionSelect.value = "todas";
  difficultySelect.value = "todas";
  limpiarError();
  actualizarMarcador();
}

restartBtn.addEventListener("click", () => {
  iniciarQuiz();
});

homeBtn.addEventListener("click", () => {
  reiniciarTodo();
  mostrarPantalla("bienvenida");
});

document.addEventListener("keydown", (event) => {
  if (pantallas.quiz.hidden) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (estado.respondida) return;

  const indice = ["1", "2", "3", "4"].indexOf(event.key);

  if (indice === -1) return;

  const boton = optionsContainer.querySelectorAll(".option")[indice];

  if (boton) {
    event.preventDefault();
    boton.click();
  }
});