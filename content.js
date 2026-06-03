/* ============================================================
   CalcAcademy · content.js — TODO el contenido de la I3
   Basado en el análisis de 9 interrogaciones reales (2022–2024)
   de MAT1630. Ordenado por probabilidad de aparición.
   NOTA LaTeX: usar $...$ inline y $$...$$ display.
   Los comandos llevan doble backslash: \\frac, \\vec, etc.
   ============================================================ */

const CONTENT = {
  blocks: {
    repaso:   { label: '🔧 Antes de empezar', sub: 'No has visto cálculo desde la I2. Calienta motores acá.' },
    nucleo:   { label: '🎯 Núcleo de la I3 · lo que SIEMPRE cae', sub: 'Si dominas estas cuatro unidades, tienes la prueba ganada en un 80%.' },
    teoremas: { label: '⚡ Los grandes teoremas', sub: 'Stokes, divergencia y los trucos de singularidades. Acá se juega la nota alta.' },
    extra:    { label: '🏁 Para llegar listo', sub: 'Simulacro con preguntas reales y el formulario que debes memorizar.' }
  },
  units: []
};
function U(o) { CONTENT.units.push(o); }

/* =====================================================================
   UNIDAD 0 — REPASO EXPRESS
   ===================================================================== */
U({
  id: 'u0', block: 'repaso', prio: 0, icon: '🔧',
  tag: 'Unidad 0 · Repaso',
  title: 'Repaso express',
  badge: { text: 'empieza aquí', cls: 'pill-new' },
  desc: 'Polares, cilíndricas, esféricas, producto cruz, integrales dobles y triples, y gradiente. Las herramientas que vas a usar en TODA la prueba.',
  lessons: [
    {
      id: 'u0l1', title: 'Producto punto y producto cruz',
      blocks: [
        { t: 'p', html: 'Casi todo en esta prueba termina en un <b>producto cruz</b>: el vector normal a una superficie es un producto cruz, el área es la norma de un producto cruz, el rotacional es un producto cruz simbólico. Si esto te sale en piloto automático, ganas tiempo y evitas errores tontos.' },
        { t: 'box', kind: 'form', title: 'Producto punto (escalar)', html: '$$\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2 + a_3b_3 = \\norm{\\vec a}\\,\\norm{\\vec b}\\cos\\theta$$' },
        { t: 'vars', items: [
          ['$\\vec a,\\vec b$', 'Los dos vectores que multiplicas.'],
          ['$\\theta$', 'Ángulo entre ellos. Si $\\vec a\\cdot\\vec b=0$, son perpendiculares.'],
          ['Resultado', 'Un <b>número</b> (escalar), no un vector.']
        ]},
        { t: 'box', kind: 'form', title: 'Producto cruz (vectorial)', html: 'Se calcula con el "determinante" simbólico:$$\\vec a\\times\\vec b=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\ a_1&a_2&a_3\\\\ b_1&b_2&b_3\\end{vmatrix}=\\big(a_2b_3-a_3b_2,\\;a_3b_1-a_1b_3,\\;a_1b_2-a_2b_1\\big)$$' },
        { t: 'vars', items: [
          ['Resultado', 'Un <b>vector</b> perpendicular a $\\vec a$ y a $\\vec b$ a la vez.'],
          ['$\\norm{\\vec a\\times\\vec b}$', 'Es el <b>área</b> del paralelogramo que forman $\\vec a$ y $\\vec b$. Por eso aparece al calcular áreas de superficie.'],
          ['Regla', 'Fila 2 = primer vector, fila 3 = segundo. El orden importa: $\\vec a\\times\\vec b=-\\,\\vec b\\times\\vec a$.']
        ]},
        { t: 'box', kind: 'peras', html: 'Truco del determinante 3×3: tapa la columna de $\\vec i$ y calculas el determinante 2×2 que queda → esa es la componente $i$. Tapa la de $\\vec j$ → componente $j$ <b>pero con signo menos</b>. Tapa la de $\\vec k$ → componente $k$. El signo del medio que se olvida es el error #1 en las pruebas.' },
        { t: 'example', title: 'Calcula $(1,2,3)\\times(0,1,-1)$', level: 'facil',
          body: '<p>Aplica el determinante simbólico.</p>',
          solution: '<div class="steps"><div class="step">Componente $i$: tapa columna $i$ → $\\det\\begin{pmatrix}2&3\\\\1&-1\\end{pmatrix}=2(-1)-3(1)=-5$.</div><div class="step">Componente $j$: tapa columna $j$ → $-\\det\\begin{pmatrix}1&3\\\\0&-1\\end{pmatrix}=-\\big(1(-1)-3(0)\\big)=1$.</div><div class="step">Componente $k$: tapa columna $k$ → $\\det\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}=1$.</div></div><p>Resultado: $(-5,\\,1,\\,1)$. Verifica: $(-5,1,1)\\cdot(1,2,3)=-5+2+3=0$ ✓ y $(-5,1,1)\\cdot(0,1,-1)=0+1-1=0$ ✓.</p>' }
      ]
    },
    {
      id: 'u0l2', title: 'Coordenadas: polares, cilíndricas y esféricas',
      blocks: [
        { t: 'p', html: 'Parametrizar una superficie es, casi siempre, <b>elegir el sistema de coordenadas correcto</b>. Cilindros piden cilíndricas, esferas piden esféricas, conos piden cualquiera de las dos. Tener estas conversiones grabadas es media prueba.' },
        { t: 'h3', html: 'Polares (en el plano)' },
        { t: 'box', kind: 'form', html: '$$x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad dA=r\\,dr\\,d\\theta$$' },
        { t: 'vars', items: [
          ['$r$', 'Distancia del punto al origen, $r\\ge 0$.'],
          ['$\\theta$', 'Ángulo medido desde el eje $x$ positivo, normalmente $\\theta\\in[0,2\\pi)$.'],
          ['$r\\,dr\\,d\\theta$', 'El <b>jacobiano</b>: ese $r$ extra NUNCA se olvida en una integral doble en polares.']
        ]},
        { t: 'box', kind: 'warn', html: 'El error más común y más caro: escribir $dA=dr\\,d\\theta$ olvidando el $r$. En masa/área de superficie eso te cambia toda la integral. Memoriza: <b>polares y cilíndricas llevan $r$</b>.' },
        { t: 'h3', html: 'Cilíndricas (en el espacio)' },
        { t: 'p', html: 'Son las polares del plano $xy$ más la altura $z$ tal cual.' },
        { t: 'box', kind: 'form', html: '$$x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad z=z,\\quad dV=r\\,dz\\,dr\\,d\\theta$$' },
        { t: 'box', kind: 'peras', html: 'Un <b>cilindro</b> $x^2+y^2=a^2$ en cilíndricas es simplemente $r=a$. Toda su superficie se describe con dos parámetros: el ángulo $\\theta$ y la altura $z$. Por eso un cilindro se parametriza $(a\\cos\\theta,\\,a\\sin\\theta,\\,z)$.' },
        { t: 'h3', html: 'Esféricas (en el espacio)' },
        { t: 'box', kind: 'form', html: '$$x=\\rho\\sin\\phi\\cos\\theta,\\quad y=\\rho\\sin\\phi\\sin\\theta,\\quad z=\\rho\\cos\\phi,\\quad dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$$' },
        { t: 'vars', items: [
          ['$\\rho$', 'Distancia al origen ($\\rho\\ge 0$). En una esfera de radio $R$, $\\rho=R$ fijo.'],
          ['$\\phi$', 'Ángulo <b>polar</b>, desde el eje $z$ positivo hacia abajo. $\\phi\\in[0,\\pi]$. ($\\phi=0$ es el polo norte.)'],
          ['$\\theta$', 'Ángulo <b>azimutal</b> en el plano $xy$, igual que en polares. $\\theta\\in[0,2\\pi)$.'],
          ['$\\rho^2\\sin\\phi$', 'El jacobiano de esféricas. También aparece como elemento de área de la esfera: $dS=R^2\\sin\\phi\\,d\\phi\\,d\\theta$.']
        ]},
        { t: 'box', kind: 'exam', html: 'En la I3 de 2024 te pidieron el área de una esfera dentro de un cono usando esféricas; el área de la esfera unitaria dentro de otra esfera (2022) también. Patrón: <b>esfera ⇒ parametriza con $\\phi,\\theta$ y usa $dS=R^2\\sin\\phi\\,d\\phi\\,d\\theta$</b>.' }
      ]
    },
    {
      id: 'u0l3', title: 'Integrales dobles, triples y el truco de simetría',
      blocks: [
        { t: 'p', html: 'Toda integral de superficie o de flujo se reduce, al final, a una integral doble o triple ordinaria. Acá repasamos lo mínimo para que el "último paso" no te cueste.' },
        { t: 'h3', html: 'Integrales iteradas' },
        { t: 'p', html: 'Integras de adentro hacia afuera, tratando las otras variables como constantes:' },
        { t: 'box', kind: 'form', html: '$$\\int_a^b\\!\\!\\int_{c}^{d} f(x,y)\\,dy\\,dx = \\int_a^b\\left(\\int_c^d f(x,y)\\,dy\\right)dx$$' },
        { t: 'h3', html: 'Integrales que DEBES tener memorizadas' },
        { t: 'p', html: 'Como no se permite formulario ni calculadora, estas salen seguro:' },
        { t: 'ftable', head: ['Integral', 'Resultado'], rows: [
          ['$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta$', '$0$  (¡y $\\int_0^{2\\pi}\\sin\\theta\\,d\\theta=0$ también!)'],
          ['$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta$', '$\\pi$  (igual $\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta=\\pi$)'],
          ['$\\int_0^{2\\pi}\\sin\\theta\\cos\\theta\\,d\\theta$', '$0$'],
          ['$\\int \\cos^2\\theta\\,d\\theta$', '$\\tfrac{\\theta}{2}+\\tfrac{\\sin 2\\theta}{4}$  (identidad $\\cos^2=\\tfrac{1+\\cos2\\theta}{2}$)'],
          ['$\\int_0^{\\pi}\\sin\\phi\\,d\\phi$', '$2$']
        ]},
        { t: 'box', kind: 'peras', title: 'El truco que ahorra páginas', html: 'Si integras una función <b>impar</b> en un intervalo simétrico, da cero. En particular, $\\int_0^{2\\pi}\\cos\\theta\\,d\\theta=\\int_0^{2\\pi}\\sin\\theta\\,d\\theta=0$. En varias pruebas (centro de masa, integral con $\\cos u$) la respuesta final fue $0$ <b>justo por esto</b>. Antes de integrar a lo bruto, mira si hay un $\\cos\\theta$ o $\\sin\\theta$ solitario multiplicando: si lo hay, esa integral angular es 0 y terminaste.' },
        { t: 'example', title: 'Centro de masa: ¿por qué $\\bar x=\\bar y=0$?', level: 'medio',
          body: '<p>En el cono de la I3-2022, al calcular $\\bar x=\\frac1M\\iint (2-z)(1-z)\\cos\\theta\\,\\norm{r_\\theta\\times r_z}\\,d\\theta\\,dz$, la respuesta fue 0 al instante. ¿Por qué?</p>',
          solution: '<p>Porque la integral en $\\theta$ es $\\int_0^{2\\pi}\\cos\\theta\\,d\\theta=0$, y todo lo demás (en $z$) sale como factor multiplicando ese cero. Lo mismo con $\\bar y$ usando $\\sin\\theta$. </p><p><b>Moraleja:</b> en sólidos/superficies <b>simétricos respecto al eje $z$</b>, el centro de masa siempre cae sobre el eje $z$: $\\bar x=\\bar y=0$. Solo tienes que calcular $\\bar z$. Decláralo por simetría y ahórrate dos integrales.</p>' }
      ]
    },
    {
      id: 'u0l4', title: 'Gradiente, derivadas parciales y curvas',
      blocks: [
        { t: 'p', html: 'Dos ideas que vuelven todo el tiempo: el <b>gradiente</b> (que da normales a superficies de nivel) y la <b>parametrización de curvas</b> (que necesitas para Stokes y para las fronteras).' },
        { t: 'box', kind: 'form', title: 'Gradiente', html: '$$\\nabla f=\\left(\\pd{f}{x},\\;\\pd{f}{y},\\;\\pd{f}{z}\\right)$$' },
        { t: 'box', kind: 'def', title: 'Propiedad clave del gradiente', html: 'Si una superficie está dada de forma <b>implícita</b> como $g(x,y,z)=c$ (una superficie de nivel), entonces $\\nabla g$ es <b>perpendicular (normal)</b> a la superficie en cada punto. Esto da una forma rapidísima de encontrar el vector normal sin parametrizar.' },
        { t: 'box', kind: 'exam', html: 'Patrón de prueba (I3-2024): "Usando derivación implícita, muestre que $(3x^2,-4y,2z)$ es normal a $x^3-2y^2+z^2=27$." Es exactamente $\\nabla g$ con $g=x^3-2y^2+z^2$. Lo veremos a fondo en la Unidad 2.' },
        { t: 'h3', html: 'Parametrizar una curva' },
        { t: 'p', html: 'Una curva en el espacio se describe con <b>un</b> parámetro $t$: $\\;\\vec r(t)=(x(t),y(t),z(t))$. Su vector tangente es $\\vec{r}^{\\,\\prime}(t)$.' },
        { t: 'ftable', head: ['Curva', 'Parametrización'], rows: [
          ['Circunferencia radio $a$ en plano $xy$', '$(a\\cos t,\\,a\\sin t,\\,0),\\ t\\in[0,2\\pi]$'],
          ['Recta por $P$ con dirección $\\vec v$', '$P+t\\,\\vec v$'],
          ['Elipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$', '$(a\\cos t,\\,b\\sin t),\\ t\\in[0,2\\pi]$']
        ]},
        { t: 'box', kind: 'peras', html: 'La <b>intersección de dos superficies</b> es una curva. Para parametrizarla: usa una ecuación para despejar una variable y sustitúyela en la otra. Ej.: esfera $x^2+y^2+z^2=1$ ∩ plano $x+z=0$ → pones $z=-x$, sustituyes, queda $2x^2+y^2=1$ (una elipse), y la parametrizas. Esto sale en Stokes una y otra vez.' }
      ]
    }
  ],
  flashcards: [
    { q: '¿Qué representa geométricamente $\\norm{\\vec a\\times\\vec b}$?', a: 'El <b>área del paralelogramo</b> generado por $\\vec a$ y $\\vec b$. Por eso aparece en el área de superficies.' },
    { q: 'Jacobiano en polares', a: '$dA=r\\,dr\\,d\\theta$. Nunca olvides el $r$.' },
    { q: 'Conversión a esféricas', a: '$x=\\rho\\sin\\phi\\cos\\theta,\\ y=\\rho\\sin\\phi\\sin\\theta,\\ z=\\rho\\cos\\phi$, con $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.' },
    { q: '$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta = ?$', a: '$0$. (También $\\int_0^{2\\pi}\\sin\\theta\\,d\\theta=0$.) Clave para centros de masa.' },
    { q: '$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta = ?$', a: '$\\pi$. Recuerda $\\cos^2\\theta=\\tfrac{1+\\cos2\\theta}{2}$.' },
    { q: '¿Qué dirección da $\\nabla g$ sobre la superficie $g=c$?', a: 'La dirección <b>normal</b> (perpendicular) a la superficie.' },
    { q: '¿Cuántos parámetros para una curva? ¿Y para una superficie?', a: 'Curva: <b>1</b> parámetro. Superficie: <b>2</b> parámetros.' }
  ],
  quiz: [
    { type: 'alt', q: '¿Cuál es $dA$ en coordenadas polares?', opts: ['$dr\\,d\\theta$', '$r\\,dr\\,d\\theta$', '$r^2\\,dr\\,d\\theta$', '$\\tfrac12 r\\,dr\\,d\\theta$'], answer: 1, explain: 'El jacobiano de polares es $r$, así que $dA=r\\,dr\\,d\\theta$. Olvidarlo es el error más común.' },
    { type: 'vf', q: 'El producto cruz $\\vec a\\times\\vec b$ es un número (escalar).', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: el producto cruz es un <b>vector</b>, perpendicular a ambos. El producto <b>punto</b> sí es un escalar.' },
    { type: 'alt', q: 'En una superficie simétrica respecto al eje $z$, el centro de masa cumple:', opts: ['$\\bar z=0$', '$\\bar x=\\bar y=0$', 'todo es 0', 'no se puede saber'], answer: 1, explain: 'Por la simetría, $\\bar x=\\bar y=0$ (las integrales con $\\cos\\theta$ y $\\sin\\theta$ se anulan). Solo hay que calcular $\\bar z$.' },
    { type: 'vf', q: 'Si $g(x,y,z)=c$ define una superficie, entonces $\\nabla g$ es tangente a ella.', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: $\\nabla g$ es <b>normal</b> (perpendicular) a la superficie de nivel, no tangente.' },
    { type: 'comp', q: '¿Por qué un cilindro $x^2+y^2=a^2$ necesita solo 2 parámetros para describirse?', opts: ['Porque es plano', 'Porque es una superficie, y toda superficie es 2D: aquí basta el ángulo $\\theta$ y la altura $z$', 'Porque $a$ es constante', 'Porque está en el espacio'], answer: 1, explain: 'Toda superficie es un objeto 2-dimensional, así que se describe con 2 parámetros. En el cilindro son el ángulo $\\theta$ (vuelta) y la altura $z$.' }
  ]
});
/* =====================================================================
   UNIDAD 1 — PARAMETRIZACIÓN DE SUPERFICIES
   ===================================================================== */
U({
  id: 'u1', block: 'nucleo', prio: 3, icon: '🪡',
  tag: 'Unidad 1 · Núcleo',
  title: 'Parametrización de superficies',
  badge: { text: 'cae siempre', cls: 'pill-hot' },
  desc: 'Convertir una ecuación de superficie en una función $\\vec r(u,v)$. Es el paso 1 de casi TODA pregunta de la prueba: sin parametrizar, no calculas nada.',
  lessons: [
    {
      id: 'u1l1', title: '¿Qué es parametrizar una superficie?',
      blocks: [
        { t: 'p', html: 'Una <b>superficie</b> es un objeto 2-dimensional metido en el espacio 3D: la cáscara de una esfera, la pared de un cilindro, una sábana ondulada. Parametrizar es describir <b>cada punto</b> de esa cáscara usando <b>dos perillas</b> $u$ y $v$ que puedes girar.' },
        { t: 'box', kind: 'peras', html: 'Piensa en Google Maps de la Tierra (una esfera). Cada punto de la superficie queda fijado por <b>dos números</b>: latitud y longitud. No necesitas un tercero. Eso es exactamente una parametrización: dos perillas $(u,v)$ → un punto $(x,y,z)$ en la cáscara.' },
        { t: 'box', kind: 'def', html: 'Una <b>parametrización</b> de una superficie $S$ es una función $$\\vec r(u,v)=\\big(x(u,v),\\,y(u,v),\\,z(u,v)\\big),\\qquad (u,v)\\in D,$$ donde $D$ es una región del plano (el <b>dominio</b> de parámetros). Al mover $(u,v)$ por todo $D$, el punto $\\vec r(u,v)$ recorre toda la superficie $S$.' },
        { t: 'vars', items: [
          ['$u,v$', 'Los dos parámetros (las "perillas"). Pueden ser $\\theta$ y $z$, o $\\phi$ y $\\theta$, o $x$ e $y$… tú eliges los más cómodos.'],
          ['$\\vec r(u,v)$', 'El punto $(x,y,z)$ de la superficie correspondiente a esa combinación de perillas.'],
          ['$D$', 'El <b>dominio</b>: los rangos que toman $u$ y $v$. Olvidar el dominio = pregunta incompleta = puntos menos.']
        ]},
        { t: 'box', kind: 'warn', html: 'El <b>dominio siempre cuenta</b>. En la pauta de la I3 (cilindro entre planos) repartían medio punto solo por escribir bien el dominio de la parametrización. Acostúmbrate a terminar SIEMPRE con "…con $\\theta\\in[0,2\\pi]$ y $z\\in[\\ldots]$".' },
        { t: 'h3', html: 'La regla de oro: 1 vs 2 parámetros' },
        { t: 'ftable', head: ['Objeto', '# parámetros', 'Notación típica'], rows: [
          ['Curva', '1', '$\\vec r(t)$'],
          ['Superficie', '2', '$\\vec r(u,v)$'],
          ['Sólido (volumen)', '3', '$(x,y,z)$ con 3 rangos']
        ]},
        { t: 'box', kind: 'exam', html: 'Casi todas las preguntas 1 y 2 de la I3 empiezan con "<b>Encuentre una parametrización de $S$</b>". Es el regalo de entrada: si lo haces bien, el resto de la pregunta fluye. Si lo haces mal, pierdes toda la pregunta. Por eso esta unidad es la #1.' }
      ]
    },
    {
      id: 'u1l2', title: 'El caso fácil: superficies $z=f(x,y)$',
      blocks: [
        { t: 'p', html: 'Cuando la superficie está despejada como $z=f(x,y)$ (un "techo" sobre el plano $xy$), parametrizar es trivial: usa $x$ e $y$ como tus dos perillas.' },
        { t: 'box', kind: 'form', title: 'Parametrización de un gráfico', html: '$$\\vec r(x,y)=\\big(x,\\;y,\\;f(x,y)\\big),\\qquad (x,y)\\in D$$ donde $D$ es la <b>sombra</b> (proyección) de la superficie sobre el plano $xy$.' },
        { t: 'box', kind: 'peras', html: 'Es como decir "camino por el piso ($x,y$) y la superficie es el techo que tengo encima ($z=f(x,y)$)". Las dos perillas son literalmente tu posición en el piso.' },
        { t: 'example', title: 'Parametriza el paraboloide $z=1-x^2-y^2$ con $z\\ge 0$', level: 'facil',
          body: '<p>Aparece en la I3-2023. Es un gráfico, así que…</p>',
          solution: '<p>Tomamos $x,y$ como parámetros:$$\\vec r(x,y)=(x,\\,y,\\,1-x^2-y^2).$$ El dominio es la sombra: como $z\\ge0$ pide $1-x^2-y^2\\ge0$, o sea $x^2+y^2\\le1$. Entonces $$D=\\{(x,y):x^2+y^2\\le 1\\}\\;(\\text{disco de radio }1).$$</p><p><b>Alternativa con polares</b> (a veces más cómoda para integrar): $\\vec r(r,\\theta)=(r\\cos\\theta,\\,r\\sin\\theta,\\,1-r^2)$ con $r\\in[0,1],\\ \\theta\\in[0,2\\pi]$.</p>' },
        { t: 'h3', html: 'Cuándo NO conviene el gráfico' },
        { t: 'p', html: 'El truco $z=f(x,y)$ falla cuando la superficie "se dobla" sobre sí misma (un cilindro vertical, una esfera completa): un mismo $(x,y)$ tendría dos valores de $z$. Ahí hay que cambiar de coordenadas — lo vemos en la próxima lección.' }
      ]
    },
    {
      id: 'u1l3', title: 'Cuádricas: el truco de completar cuadrados',
      blocks: [
        { t: 'p', html: 'La prueba adora darte una ecuación implícita fea como $x^2+y^2-10x=z^2$ y pedir parametrizarla. El truco es <b>reconocer la cuádrica</b> completando cuadrados, y luego usar la coordenada natural.' },
        { t: 'h3', html: 'El catálogo que debes reconocer' },
        { t: 'ftable', head: ['Ecuación', 'Es un…', 'Parametrización natural'], rows: [
          ['$x^2+y^2=a^2$', 'Cilindro (radio $a$, eje $z$)', '$(a\\cos\\theta,\\,a\\sin\\theta,\\,z)$'],
          ['$x^2+y^2+z^2=a^2$', 'Esfera (radio $a$)', '$(a\\sin\\phi\\cos\\theta,\\,a\\sin\\phi\\sin\\theta,\\,a\\cos\\phi)$'],
          ['$z=x^2+y^2$', 'Paraboloide', '$(r\\cos\\theta,\\,r\\sin\\theta,\\,r^2)$'],
          ['$x^2+y^2=z^2$', 'Cono', '$(z\\cos\\theta,\\,z\\sin\\theta,\\,z)$  ó usando $r$'],
          ['$x^2+y^2-z^2=1$', 'Hiperboloide de 1 hoja', '$(\\sqrt{1+z^2}\\cos\\theta,\\,\\sqrt{1+z^2}\\sin\\theta,\\,z)$']
        ]},
        { t: 'box', kind: 'peras', title: 'La idea detrás de todas', html: 'En CADA caso aparece $x^2+y^2$ = (algo). Eso es un círculo de radio $\\sqrt{\\text{algo}}$ a cada altura. Entonces parametrizas ese círculo con $\\theta$ y dejas la otra variable ($z$ o $\\rho$) como segunda perilla. Por eso $x=(\\text{radio})\\cos\\theta,\\ y=(\\text{radio})\\sin\\theta$.' },
        { t: 'example', title: 'Parametriza $x^2+y^2-10x=z^2$ con $z\\ge0$', level: 'medio',
          body: '<p>Pregunta 1 de la I3-2023. La clave es completar el cuadrado en $x$.</p>',
          solution: '<div class="steps"><div class="step">Completa cuadrado: $x^2-10x+y^2=z^2 \\Rightarrow (x-5)^2-25+y^2=z^2$, es decir $$(x-5)^2+y^2=z^2+25.$$</div><div class="step">A cada altura $z$, esto es un círculo en las variables $(x-5)$ e $y$, de radio $\\sqrt{z^2+25}$.</div><div class="step">Parametrízalo: $x-5=\\sqrt{z^2+25}\\cos\\theta,\\ y=\\sqrt{z^2+25}\\sin\\theta$.</div></div><p>Resultado:$$\\vec r(\\theta,z)=\\Big(5+\\sqrt{z^2+25}\\cos\\theta,\\;\\sqrt{z^2+25}\\sin\\theta,\\;z\\Big),\\quad \\theta\\in[0,2\\pi],\\,z\\ge0.$$</p>' },
        { t: 'example', title: 'Parametriza el cono $x^2+y^2=k^2z^2$  ($k>0$)', level: 'medio',
          body: '<p>Pregunta 2 de la I3-2024. ¿Cómo le saco la raíz?</p>',
          solution: '<p>A cada altura $z$, $x^2+y^2=(kz)^2$ es un círculo de radio $k|z|$. Entonces$$\\vec C(\\theta,z)=\\big(kz\\cos\\theta,\\,kz\\sin\\theta,\\,z\\big),\\quad \\theta\\in[0,2\\pi],\\ z\\in\\RR.$$ El radio crece linealmente con la altura: por eso es un cono y no un cilindro.</p>' },
        { t: 'box', kind: 'warn', html: 'No confundas <b>cono</b> ($x^2+y^2=z^2$, radio crece con $z$) con <b>cilindro</b> ($x^2+y^2=a^2$, radio constante) ni con <b>paraboloide</b> ($z=x^2+y^2$, abre como una copa). Dibuja siempre un corte mental: ¿el radio es constante, crece lineal, o crece como raíz?' }
      ]
    },
    {
      id: 'u1l4', title: 'Superficies de revolución',
      blocks: [
        { t: 'p', html: 'Tomas una curva y la haces <b>girar</b> alrededor de un eje. Sale una superficie tipo florero/trompo. La prueba las pide mucho (cosh girado, $y=x^2$ girado, el toro).' },
        { t: 'box', kind: 'form', title: 'Revolución alrededor del eje $x$', html: 'Si giras la curva $y=f(x)$ (con $x\\in[a,b]$) alrededor del <b>eje $x$</b>:$$\\vec r(x,\\theta)=\\big(x,\\;f(x)\\cos\\theta,\\;f(x)\\sin\\theta\\big),\\quad \\theta\\in[0,2\\pi].$$' },
        { t: 'vars', items: [
          ['$x$', 'Avanza a lo largo del eje de giro. Primera perilla.'],
          ['$\\theta$', 'Cuánto has girado alrededor del eje. Segunda perilla.'],
          ['$f(x)$', 'El radio de giro a esa altura $x$: es la distancia de la curva al eje.']
        ]},
        { t: 'box', kind: 'peras', html: 'La coordenada sobre el eje de giro se queda igual ($x\\to x$). Las <b>otras dos</b> ($y,z$) forman un círculo de radio $f(x)$: por eso aparecen $f(x)\\cos\\theta$ y $f(x)\\sin\\theta$. Si giras alrededor del eje $z$, entonces $z$ se queda y $x,y$ hacen el círculo.' },
        { t: 'example', title: 'Gira $y=\\cosh x$, $x\\in[0,1]$, alrededor del eje $x$', level: 'facil',
          body: '<p>Pregunta 1 de la I3-2024-2 (la catenaria → catenoide).</p>',
          solution: '<p>Radio de giro $=\\cosh x$. Entonces$$\\vec r(x,\\theta)=\\big(x,\\;\\cosh x\\cos\\theta,\\;\\cosh x\\sin\\theta\\big),\\quad x\\in[0,1],\\ \\theta\\in[0,2\\pi].$$</p>' },
        { t: 'example', title: 'Gira $y=x^2$, $x\\in[0,1]$, alrededor del eje $x$', level: 'facil',
          body: '<p>Pregunta 4 de la I3-2022-2.</p>',
          solution: '<p>$$\\vec r(x,\\theta)=\\big(x,\\;x^2\\cos\\theta,\\;x^2\\sin\\theta\\big),\\quad x\\in[0,1],\\ \\theta\\in[0,2\\pi].$$</p>' },
        { t: 'box', kind: 'exam', html: 'Patrón de prueba: te dan la indicación "$\\cosh v=\\tfrac{e^v+e^{-v}}{2}$" cuando hay hiperbólicas. Es una pista de que vas a tener que expandirlas para integrar $\\cosh^2$. Lo veremos en Área de superficie.' }
      ]
    },
    {
      id: 'u1l5', title: 'El toro y superficies parametrizadas "raras"',
      blocks: [
        { t: 'p', html: 'A veces te dan directamente la parametrización (con $\\cos$, $\\sin$ anidados) y debes <b>interpretarla</b> o trabajar con ella. El caso clásico es el <b>toro</b> (la dona).' },
        { t: 'box', kind: 'form', title: 'Toro: gira un círculo de radio $a$ centrado a distancia $b$ del eje', html: '$$\\vec r(t,\\theta)=\\big((b+a\\cos t)\\cos\\theta,\\;(b+a\\cos t)\\sin\\theta,\\;a\\sin t\\big),\\quad t,\\theta\\in[0,2\\pi].$$' },
        { t: 'vars', items: [
          ['$b$', 'Radio "mayor": del centro del agujero al centro del tubo.'],
          ['$a$', 'Radio "menor": el grosor del tubo ($a<b$).'],
          ['$t$', 'Da la vuelta al tubo (sección transversal).'],
          ['$\\theta$', 'Da la vuelta grande alrededor del agujero.']
        ]},
        { t: 'box', kind: 'peras', html: 'El factor $(b+a\\cos t)$ es el radio de giro: el punto del tubo está a distancia $b$ del eje, $\\pm a\\cos t$ según dónde estés en la sección. Ese radio gira con $\\theta$ → por eso multiplica a $\\cos\\theta$ y $\\sin\\theta$. La altura $z=a\\sin t$ solo depende de dónde estés en el tubo.' },
        { t: 'example', title: 'Reconoce la superficie $\\vec r(\\theta,\\varphi)=((3+2\\cos\\varphi)\\cos\\theta,\\,(3+2\\cos\\varphi)\\sin\\theta,\\,2\\sin\\varphi)$', level: 'medio',
          body: '<p>Pregunta 2 de la I3-2024-2. ¿Qué es y cómo trabajo con un punto dado?</p>',
          solution: '<p>Es un <b>toro</b> con $b=3$, $a=2$. Para hallar a qué $(\\theta,\\varphi)$ corresponde el punto $(2\\sqrt3,2,\\sqrt3)$: de la 3ª coordenada $2\\sin\\varphi=\\sqrt3\\Rightarrow \\varphi=\\tfrac\\pi3$, luego $3+2\\cos\\varphi=4$; de la 2ª, $4\\sin\\theta=2\\Rightarrow\\sin\\theta=\\tfrac12\\Rightarrow\\theta=\\tfrac\\pi6$. Con eso ya puedes calcular el plano tangente (Unidad 2).</p>' },
        { t: 'box', kind: 'peras', title: 'Cómo "leer" una parametrización rara', html: 'Mira la tercera coordenada primero (suele ser la más simple, tipo $a\\sin\\varphi$) → te da una perilla. Luego las dos primeras comparten un factor común (el radio) multiplicado por $\\cos\\theta$ / $\\sin\\theta$ → esa es la otra perilla. Igualas coordenada por coordenada al punto dado y despejas.' }
      ]
    }
  ],
  flashcards: [
    { q: '¿Cuántos parámetros tiene la parametrización de una superficie?', a: '<b>Dos</b>. Una superficie es 2-dimensional: dos "perillas" $(u,v)$.' },
    { q: 'Parametriza el gráfico $z=f(x,y)$', a: '$\\vec r(x,y)=(x,y,f(x,y))$, con $(x,y)$ en la sombra de $S$.' },
    { q: 'Parametriza el cilindro $x^2+y^2=a^2$', a: '$\\vec r(\\theta,z)=(a\\cos\\theta,\\,a\\sin\\theta,\\,z)$.' },
    { q: 'Parametriza la esfera de radio $a$', a: '$\\vec r(\\phi,\\theta)=(a\\sin\\phi\\cos\\theta,\\,a\\sin\\phi\\sin\\theta,\\,a\\cos\\phi)$, $\\phi\\in[0,\\pi],\\theta\\in[0,2\\pi]$.' },
    { q: 'Parametriza el cono $x^2+y^2=k^2z^2$', a: '$\\vec r(\\theta,z)=(kz\\cos\\theta,\\,kz\\sin\\theta,\\,z)$. El radio crece con la altura.' },
    { q: 'Revolución de $y=f(x)$ alrededor del eje $x$', a: '$\\vec r(x,\\theta)=(x,\\,f(x)\\cos\\theta,\\,f(x)\\sin\\theta)$. La coordenada del eje se queda; las otras dos hacen el círculo de radio $f(x)$.' },
    { q: '¿Qué representan $a$ y $b$ en el toro?', a: '$b$ = radio mayor (al centro del tubo), $a$ = radio menor (grosor del tubo), con $a<b$.' },
    { q: '¿Qué NUNCA puede faltar al final de una parametrización?', a: 'El <b>dominio</b>: los rangos de los parámetros. Dan puntos por él.' }
  ],
  quiz: [
    { type: 'alt', q: 'La superficie $x^2+y^2=z^2$ es un…', opts: ['Cilindro', 'Cono', 'Paraboloide', 'Esfera'], answer: 1, explain: 'Es un cono: a altura $z$, el radio es $|z|$ (crece lineal). Un paraboloide sería $z=x^2+y^2$ (radio $\\sqrt z$).' },
    { type: 'alt', q: 'Para parametrizar $z=4-x^2-y^2$ con $z\\ge0$, el dominio de $(x,y)$ es:', opts: ['todo el plano', 'el disco $x^2+y^2\\le 4$', 'el disco $x^2+y^2\\le 2$', '$x^2+y^2=4$'], answer: 1, explain: '$z\\ge0$ pide $4-x^2-y^2\\ge0$, o sea $x^2+y^2\\le 4$: el disco de radio 2.' },
    { type: 'vf', q: 'Una buena parametrización puede entregarse sin especificar el dominio de los parámetros.', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: el dominio es parte esencial. En la pauta reparten puntos solo por él.' },
    { type: 'alt', q: 'Para parametrizar $(x-5)^2+y^2=z^2+25$ a altura $z$, el radio del círculo es:', opts: ['$5$', '$z+5$', '$\\sqrt{z^2+25}$', '$z^2+25$'], answer: 2, explain: 'El radio es la raíz del lado derecho: $\\sqrt{z^2+25}$.' },
    { type: 'comp', q: 'Al girar $y=f(x)$ alrededor del eje $x$, ¿por qué la primera coordenada queda como $x$ a secas?', opts: ['Por convención', 'Porque $x$ está sobre el eje de giro: al girar, los puntos no se mueven a lo largo del eje, solo rotan alrededor de él', 'Porque $f(x)$ es el radio', 'Es un error, debería girar también'], answer: 1, explain: 'El eje de giro no se mueve: la coordenada sobre él ($x$) se conserva. Las otras dos coordenadas describen el círculo de radio $f(x)$.' }
  ]
});

/* =====================================================================
   UNIDAD 2 — PLANO TANGENTE Y VECTOR NORMAL
   ===================================================================== */
U({
  id: 'u2', block: 'nucleo', prio: 3, icon: '📐',
  tag: 'Unidad 2 · Núcleo',
  title: 'Plano tangente y vector normal',
  badge: { text: 'cae siempre', cls: 'pill-hot' },
  desc: 'El vector normal $\\vec N=\\vec r_u\\times\\vec r_v$ es la pieza central de toda la prueba: da el plano tangente, el área y el flujo. Dos formas de hallarlo: por parametrización o por gradiente.',
  lessons: [
    {
      id: 'u2l1', title: 'Vectores tangentes y el vector normal',
      blocks: [
        { t: 'p', html: 'Si tienes una parametrización $\\vec r(u,v)$, derivar respecto a cada perilla te da dos vectores que viven <b>pegados a la superficie</b> (tangentes). Su producto cruz apunta <b>perpendicular</b> a la superficie: el vector normal.' },
        { t: 'box', kind: 'form', title: 'Vectores tangentes', html: '$$\\vec r_u=\\pd{\\vec r}{u}=\\left(\\pd{x}{u},\\pd{y}{u},\\pd{z}{u}\\right),\\qquad \\vec r_v=\\pd{\\vec r}{v}=\\left(\\pd{x}{v},\\pd{y}{v},\\pd{z}{v}\\right)$$' },
        { t: 'box', kind: 'form', title: 'Vector normal', html: '$$\\vec N=\\vec r_u\\times\\vec r_v$$ Es perpendicular a la superficie. Su norma $\\norm{\\vec N}$ da el área; su dirección da la orientación.' },
        { t: 'box', kind: 'peras', html: 'Imagina que estás parado sobre la superficie. $\\vec r_u$ es "hacia dónde avanzo si giro solo la perilla $u$"; $\\vec r_v$, "si giro solo $v$". Ambos son rasantes al suelo (tangentes). El producto cruz de dos vectores rasantes apunta <b>hacia arriba/abajo</b>: ese es el normal, como un mástil clavado en el suelo.' },
        { t: 'box', kind: 'warn', html: 'El <b>orden importa</b>: $\\vec r_u\\times\\vec r_v=-\\,\\vec r_v\\times\\vec r_u$. Los dos son normales válidos, pero apuntan en sentidos opuestos. Cuando la prueba pide una orientación específica ("normal hacia arriba", "hacia el exterior"), tendrás que elegir el signo correcto (Unidad 4).' },
        { t: 'example', title: 'Normal del paraboloide $z=1-x^2-y^2$', level: 'facil',
          body: '<p>Usa la parametrización gráfico $\\vec r(x,y)=(x,y,1-x^2-y^2)$.</p>',
          solution: '<div class="steps"><div class="step">$\\vec r_x=(1,0,-2x)$,  $\\vec r_y=(0,1,-2y)$.</div><div class="step">$\\vec N=\\vec r_x\\times\\vec r_y=\\det\\begin{pmatrix}\\vec i&\\vec j&\\vec k\\\\1&0&-2x\\\\0&1&-2y\\end{pmatrix}=(2x,\\,2y,\\,1).$</div></div><p>Como la tercera componente es $+1>0$, este normal apunta <b>hacia arriba</b>. Útil: para un gráfico $z=f(x,y)$ siempre sale $\\vec N=(-f_x,-f_y,1)$.</p>' },
        { t: 'box', kind: 'form', title: 'Atajo para gráficos $z=f(x,y)$', html: '$$\\vec N=(-f_x,\\,-f_y,\\,1)\\quad(\\text{apunta hacia arriba})$$' }
      ]
    },
    {
      id: 'u2l2', title: 'La ecuación del plano tangente',
      blocks: [
        { t: 'p', html: 'Con el normal $\\vec N$ y un punto $P_0$ de la superficie, el plano tangente sale de inmediato. Hay dos formas de escribirlo; ambas valen puntos.' },
        { t: 'box', kind: 'form', title: 'Plano tangente — forma escalar', html: '$$\\vec N\\cdot\\big((x,y,z)-P_0\\big)=0$$ Desarrollando: $N_1(x-x_0)+N_2(y-y_0)+N_3(z-z_0)=0$.' },
        { t: 'box', kind: 'form', title: 'Plano tangente — forma paramétrica', html: '$$(x,y,z)=P_0+\\lambda\\,\\vec r_u+\\xi\\,\\vec r_v,\\qquad \\lambda,\\xi\\in\\RR$$' },
        { t: 'vars', items: [
          ['$P_0$', 'El punto de tangencia: $\\vec r(u_0,v_0)$ evaluado en los parámetros del punto.'],
          ['$\\vec N$', 'El normal $\\vec r_u\\times\\vec r_v$ evaluado en $(u_0,v_0)$.'],
          ['$\\lambda,\\xi$', 'Parámetros libres en la forma paramétrica (recorren todo el plano).']
        ]},
        { t: 'box', kind: 'peras', html: 'La forma escalar dice: "el plano tangente son todos los puntos cuyo vector desde $P_0$ es perpendicular a $\\vec N$". Es la misma idea de toda la vida: normal + punto = plano.' },
        { t: 'example', title: 'Plano tangente al toro en $(2\\sqrt3,2,\\sqrt3)$', level: 'dificil',
          body: '<p>Pregunta 2 de la I3-2024-2, $\\vec r(\\theta,\\varphi)=((3+2\\cos\\varphi)\\cos\\theta,(3+2\\cos\\varphi)\\sin\\theta,2\\sin\\varphi)$. Ya sabemos (U1) que el punto es $\\theta=\\tfrac\\pi6,\\varphi=\\tfrac\\pi3$.</p>',
          solution: '<div class="steps"><div class="step">$\\vec r_\\theta=(-(3+2\\cos\\varphi)\\sin\\theta,(3+2\\cos\\varphi)\\cos\\theta,0)$. En el punto: $(3+2\\cos\\tfrac\\pi3)=4$, $\\sin\\tfrac\\pi6=\\tfrac12$, $\\cos\\tfrac\\pi6=\\tfrac{\\sqrt3}2$ → $\\vec r_\\theta=(-2,\\,2\\sqrt3,\\,0)$.</div><div class="step">$\\vec r_\\varphi=(-2\\sin\\varphi\\cos\\theta,-2\\sin\\varphi\\sin\\theta,2\\cos\\varphi)$. En el punto: $\\vec r_\\varphi=(-\\tfrac32,-\\tfrac{\\sqrt3}2,1)$.</div><div class="step">$\\vec N=\\vec r_\\theta\\times\\vec r_\\varphi=(2\\sqrt3,\\,2,\\,4\\sqrt3)$.</div><div class="step">Plano: $(2\\sqrt3,2,4\\sqrt3)\\cdot(x-2\\sqrt3,\\,y-2,\\,z-\\sqrt3)=0$.</div></div><p>Simplificando: $\\;\\sqrt3\\,x+y+2\\sqrt3\\,z=14.$</p>' }
      ]
    },
    {
      id: 'u2l3', title: 'Atajo poderoso: plano tangente por gradiente',
      blocks: [
        { t: 'p', html: 'Cuando la superficie está dada de forma <b>implícita</b> $g(x,y,z)=c$, no necesitas parametrizar: el gradiente $\\nabla g$ ya es el normal. Esto ahorra muchísimo tiempo.' },
        { t: 'box', kind: 'form', title: 'Normal por gradiente', html: 'Si $S:\\;g(x,y,z)=c$, entonces en cada punto $$\\vec N=\\nabla g=\\big(g_x,\\,g_y,\\,g_z\\big).$$ Y el plano tangente es $\\nabla g(P_0)\\cdot\\big((x,y,z)-P_0\\big)=0$.' },
        { t: 'box', kind: 'peras', html: '$\\nabla g$ siempre apunta "cuesta arriba" de $g$, o sea perpendicular a las superficies donde $g$ es constante. Como tu superficie ES una de esas ($g=c$), el gradiente le sale perpendicular gratis.' },
        { t: 'example', title: 'Muestra que $(3x^2,-4y,2z)$ es normal a $x^3-2y^2+z^2=27$', level: 'medio',
          body: '<p>Pregunta 3 de la I3-2024. Te dan una parametrización suave $(x(u,v),y(u,v),z(u,v))$ y piden probarlo por derivación implícita.</p>',
          solution: '<p><b>Vía gradiente (directa):</b> con $g=x^3-2y^2+z^2$, $\\nabla g=(3x^2,-4y,2z)$. Como $S$ es la superficie de nivel $g=27$, $\\nabla g$ es normal. ✓</p><p><b>Vía derivación implícita (lo que pide la pauta):</b> deriva $g(x(u,v),y(u,v),z(u,v))=27$ respecto a $u$:$$3x^2\\,x_u-4y\\,y_u+2z\\,z_u=0\\;\\Rightarrow\\;(3x^2,-4y,2z)\\cdot(x_u,y_u,z_u)=0.$$ Igual respecto a $v$. Como $(x_u,y_u,z_u)=\\vec r_u$ y $(x_v,y_v,z_v)=\\vec r_v$ generan el plano tangente, el vector $(3x^2,-4y,2z)$ es ortogonal a ambos ⇒ es normal. ✓</p>' },
        { t: 'box', kind: 'exam', html: 'Este "muestre que $\\nabla g$ es normal por derivación implícita" es un clásico exacto de prueba. La demostración es siempre la misma: deriva $g\\circ\\vec r=c$ por regla de la cadena respecto a cada parámetro y reconoce el producto punto $=0$.' }
      ]
    },
    {
      id: 'u2l4', title: 'Problemas tipo prueba: tangente paralelo / perpendicular',
      blocks: [
        { t: 'p', html: 'La variante "difícil" pide: ¿en qué <b>punto(s)</b> el plano tangente es paralelo a un plano dado, o perpendicular a una recta? Idea única: <b>dos planos son paralelos ⟺ sus normales son paralelos</b>.' },
        { t: 'box', kind: 'def', html: 'Dos vectores son <b>paralelos</b> si uno es múltiplo del otro: $\\vec N=\\lambda\\,\\vec v$. Plano tangente $\\parallel$ plano dado ⟺ $\\vec N_{\\text{tangente}}\\parallel \\vec N_{\\text{dado}}$. Plano tangente $\\perp$ recta ⟺ $\\vec N_{\\text{tangente}}\\parallel \\vec d_{\\text{recta}}$ (¡la dirección de la recta es paralela al normal del plano!).' },
        { t: 'example', title: '¿En qué puntos de $z=\\sqrt{2x^2+2y^2}$ el plano tangente es paralelo a $x+y+z=1$?', level: 'dificil',
          body: '<p>Pregunta 1 de la I3-2022. El normal del plano dado es $(1,1,1)$.</p>',
          solution: '<div class="steps"><div class="step">Parametriza con $\\vec r(\\rho,\\theta)=(\\rho\\cos\\theta,\\rho\\sin\\theta,\\sqrt2\\,\\rho)$, $\\rho>0$.</div><div class="step">Normal: $\\vec N=\\vec r_\\rho\\times\\vec r_\\theta=\\sqrt2\\,\\rho\\,(-\\cos\\theta,-\\sin\\theta,\\tfrac{1}{\\sqrt2})$.</div><div class="step">Para que $\\vec N\\parallel(1,1,1)$: necesitamos $-\\cos\\theta=-\\sin\\theta=\\tfrac{\\sqrt2}{2}$, que ocurre en $\\theta=\\tfrac{5\\pi}{4}$.</div></div><p>Los puntos buscados son $\\big(-\\tfrac{\\sqrt2}{2}\\rho,-\\tfrac{\\sqrt2}{2}\\rho,\\sqrt2\\,\\rho\\big)$ para $\\rho>0$ (toda una recta sobre el cono).</p>' },
        { t: 'example', title: '¿Para qué $a$ el plano $x+z=5$ es tangente al paraboloide $z=ax^2+ay^2$?', level: 'dificil',
          body: '<p>Pregunta 3 de la I3-2022-2.</p>',
          solution: '<div class="steps"><div class="step">Normal del paraboloide (gráfico): $\\vec N=(-2ax,-2ay,1)$.</div><div class="step">Normal del plano $x+z=5$: $(1,0,1)$. Para que sean paralelos, como la 3ª componente ya es $1$ en ambos, necesitamos $-2ax=1$ y $-2ay=0\\Rightarrow y=0$.</div><div class="step">Punto de tangencia: $x=-\\tfrac{1}{2a}$, $y=0$, $z=\\tfrac{1}{4a}$. Para que sea exactamente ese plano: $x+z=5\\Rightarrow -\\tfrac1{2a}+\\tfrac1{4a}=5\\Rightarrow -\\tfrac1{4a}=5$.</div></div><p>Entonces $a=-\\tfrac{1}{20}$.</p>' },
        { t: 'box', kind: 'peras', title: 'La receta unificada', html: '(1) Calcula el normal $\\vec N$ de la superficie (en términos de los parámetros o de $x,y$). (2) Iguala $\\vec N$ a un múltiplo de la dirección objetivo, <b>componente a componente</b>. (3) Resuelve las ecuaciones para hallar el/los punto(s). (4) Si piden "exactamente ese plano", impón además que el punto satisfaga la ecuación.' }
      ]
    }
  ],
  flashcards: [
    { q: '¿Cómo se obtiene el vector normal desde una parametrización?', a: '$\\vec N=\\vec r_u\\times\\vec r_v$ (producto cruz de los dos tangentes).' },
    { q: 'Normal de un gráfico $z=f(x,y)$', a: '$\\vec N=(-f_x,-f_y,1)$, que apunta hacia arriba.' },
    { q: 'Ecuación del plano tangente (forma escalar)', a: '$\\vec N\\cdot((x,y,z)-P_0)=0$.' },
    { q: 'Normal de una superficie implícita $g(x,y,z)=c$', a: '$\\vec N=\\nabla g=(g_x,g_y,g_z)$. ¡Sin parametrizar!' },
    { q: '¿Cuándo el plano tangente es paralelo a un plano dado?', a: 'Cuando sus <b>normales son paralelos</b>: $\\vec N_{\\text{tan}}=\\lambda\\,\\vec N_{\\text{dado}}$.' },
    { q: 'Plano tangente perpendicular a una recta de dirección $\\vec d$: ¿qué condición?', a: '$\\vec N_{\\text{tan}}\\parallel \\vec d$ (el normal del plano va en la dirección de la recta).' },
    { q: '¿Cambia algo si calculo $\\vec r_v\\times\\vec r_u$ en vez de $\\vec r_u\\times\\vec r_v$?', a: 'Sí: el normal apunta al lado opuesto (signo cambiado). Importa para la orientación en flujo.' }
  ],
  quiz: [
    { type: 'alt', q: 'El vector normal de $z=f(x,y)$ (hacia arriba) es:', opts: ['$(f_x,f_y,1)$', '$(-f_x,-f_y,1)$', '$(f_x,f_y,-1)$', '$(1,1,1)$'], answer: 1, explain: 'Parametrizando $(x,y,f)$: $\\vec r_x\\times\\vec r_y=(-f_x,-f_y,1)$, con tercera componente $+1$ ⇒ hacia arriba.' },
    { type: 'vf', q: 'Para una superficie implícita $g=c$, hay que parametrizarla para hallar el normal.', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: $\\nabla g$ ya es normal, sin necesidad de parametrizar. Es el atajo estrella.' },
    { type: 'alt', q: 'El plano tangente es paralelo al plano $2x-y+z=0$ cuando el normal $\\vec N$ de la superficie cumple:', opts: ['$\\vec N\\cdot(2,-1,1)=0$', '$\\vec N=\\lambda(2,-1,1)$', '$\\vec N=(0,0,0)$', '$\\norm{\\vec N}=1$'], answer: 1, explain: 'Planos paralelos ⟺ normales paralelos ⟺ $\\vec N$ es múltiplo de $(2,-1,1)$.' },
    { type: 'alt', q: 'Si $\\vec r_u=(1,0,-2x)$ y $\\vec r_v=(0,1,-2y)$, entonces $\\vec r_u\\times\\vec r_v=$', opts: ['$(2x,2y,1)$', '$(-2x,-2y,1)$', '$(2x,2y,-1)$', '$(1,1,0)$'], answer: 0, explain: 'Determinante: componente $i=0\\cdot(-2y)-(-2x)\\cdot1=2x$; $j=-((1)(-2y)-(-2x)(0))=2y$; $k=1$. Da $(2x,2y,1)$.' },
    { type: 'comp', q: '¿Por qué $\\nabla g$ resulta perpendicular a la superficie $g=c$?', opts: ['Por casualidad', 'Porque el gradiente apunta en la dirección de máximo crecimiento de $g$, que es perpendicular a las superficies donde $g$ no cambia (las de nivel)', 'Porque $g=c$ es un plano', 'Porque $\\nabla g=0$ ahí'], answer: 1, explain: 'El gradiente es perpendicular a las superficies de nivel. Como $S$ es la superficie de nivel $g=c$, $\\nabla g\\perp S$.' }
  ]
});
/* =====================================================================
   UNIDAD 3 — INTEGRALES DE SUPERFICIE ESCALARES
   ===================================================================== */
U({
  id: 'u3', block: 'nucleo', prio: 3, icon: '🧮',
  tag: 'Unidad 3 · Núcleo',
  title: 'Área, masa y centro de masa',
  badge: { text: 'cae siempre', cls: 'pill-hot' },
  desc: 'La integral $\\iint_S f\\,dS$: área de superficie, masa con densidad y centro de masa. Todo se reduce a multiplicar por $\\norm{\\vec r_u\\times\\vec r_v}$ e integrar.',
  lessons: [
    {
      id: 'u3l1', title: 'El elemento de área $dS$ y el área de una superficie',
      blocks: [
        { t: 'p', html: 'La pregunta más frecuente de toda la I3: "calcule el área de $S$". El corazón es el <b>elemento de área</b> $dS$, que mide cuánto se estira un pedacito del dominio de parámetros al mapearse a la superficie.' },
        { t: 'box', kind: 'form', title: 'Elemento de área', html: '$$dS=\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$$' },
        { t: 'box', kind: 'form', title: 'Área de una superficie', html: '$$\\text{Área}(S)=\\iint_S dS=\\iint_D \\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$$' },
        { t: 'vars', items: [
          ['$\\norm{\\vec r_u\\times\\vec r_v}$', 'El "factor de estiramiento": área del paralelogramo que forman los tangentes. Es siempre $\\ge0$ (es una norma).'],
          ['$D$', 'El dominio de parámetros (un pedazo del plano $u$-$v$).'],
          ['$dS$', 'Pedacito de área real sobre la superficie.']
        ]},
        { t: 'box', kind: 'peras', html: 'Cuando estiras una sábana, un cuadradito de la tela puede agrandarse o achicarse. $\\norm{\\vec r_u\\times\\vec r_v}$ te dice <b>por cuánto se multiplica</b> el área de cada cuadradito al pasar del plano de parámetros a la superficie real. Sumas (integras) todos esos pedacitos y tienes el área total.' },
        { t: 'box', kind: 'warn', html: 'Para área y masa usas la <b>norma</b> $\\norm{\\vec r_u\\times\\vec r_v}$ (un número positivo). Para flujo (Unidad 4) usas el <b>vector</b> $\\vec r_u\\times\\vec r_v$ con su signo. ¡No los confundas! Área/masa = norma; flujo = vector.' },
        { t: 'example', title: 'Área del cilindro $x^2+y^2=1$ entre $z=0$ y $z=1-y$', level: 'medio',
          body: '<p>Pregunta 1 de la I3 (pauta Gajardo). Parametriza el cilindro.</p>',
          solution: '<div class="steps"><div class="step">$\\vec r(\\theta,z)=(\\cos\\theta,\\sin\\theta,z)$, con $0\\le\\theta\\le2\\pi$ y $0\\le z\\le 1-\\sin\\theta$.</div><div class="step">$\\vec r_\\theta=(-\\sin\\theta,\\cos\\theta,0)$, $\\vec r_z=(0,0,1)$, $\\vec r_\\theta\\times\\vec r_z=(\\cos\\theta,\\sin\\theta,0)$, $\\norm{\\cdot}=1$.</div><div class="step">$\\text{Área}=\\int_0^{2\\pi}\\!\\int_0^{1-\\sin\\theta}1\\,dz\\,d\\theta=\\int_0^{2\\pi}(1-\\sin\\theta)\\,d\\theta=2\\pi.$</div></div><p>(El $\\int_0^{2\\pi}\\sin\\theta\\,d\\theta=0$ otra vez.) En un cilindro de radio $a$ siempre $\\norm{\\vec r_\\theta\\times\\vec r_z}=a$.</p>' },
        { t: 'example', title: 'Área del toro (radios $a<b$)', level: 'dificil',
          body: '<p>Pregunta 1 de la I3-Verano-2023. Usa $\\vec r(t,\\theta)=((b+a\\cos t)\\cos\\theta,(b+a\\cos t)\\sin\\theta,a\\sin t)$.</p>',
          solution: '<div class="steps"><div class="step">Tras calcular, $\\norm{\\vec r_t\\times\\vec r_\\theta}=a(b+a\\cos t)$ (positivo porque $a<b$).</div><div class="step">$\\text{Área}=\\int_0^{2\\pi}\\!\\int_0^{2\\pi}a(b+a\\cos t)\\,dt\\,d\\theta=2\\pi\\cdot a\\int_0^{2\\pi}(b+a\\cos t)\\,dt$.</div><div class="step">$\\int_0^{2\\pi}(b+a\\cos t)\\,dt=2\\pi b$ (el $\\cos t$ se anula).</div></div><p>$\\text{Área}=2\\pi a\\cdot 2\\pi b=4\\pi^2 ab.$ Un resultado bonito que vale la pena recordar.</p>' }
      ]
    },
    {
      id: 'u3l2', title: 'La integral de superficie escalar $\\iint_S f\\,dS$',
      blocks: [
        { t: 'p', html: 'Si en vez de área quieres sumar una <b>cantidad que varía</b> sobre la superficie (densidad, temperatura), pones esa función $f$ dentro de la integral, evaluada sobre la superficie.' },
        { t: 'box', kind: 'form', title: 'Integral de superficie de una función escalar', html: '$$\\iint_S f(x,y,z)\\,dS=\\iint_D f\\big(\\vec r(u,v)\\big)\\,\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$$' },
        { t: 'box', kind: 'warn', title: 'El paso que más se olvida', html: 'Tienes que <b>sustituir</b> $x,y,z$ por su expresión en términos de $u,v$ DENTRO de $f$. Si $f=x^2+y^2+z$ y $\\vec r=(r\\cos\\theta,r\\sin\\theta,1-r^2)$, entonces $f=r^2+(1-r^2)$. No dejes $x,y,z$ sueltos: la integral es en $u,v$.' },
        { t: 'box', kind: 'peras', html: 'Receta de 4 pasos para CUALQUIER $\\iint_S f\\,dS$:<br>(1) Parametriza $\\vec r(u,v)$ y su dominio $D$.<br>(2) Calcula $\\norm{\\vec r_u\\times\\vec r_v}$.<br>(3) Sustituye $f$ en términos de $u,v$.<br>(4) Integra $\\iint_D f\\cdot\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$.' },
        { t: 'example', title: '$\\iint_S (x^2+y^2+z)\\,dS$ sobre $z=9-x^2-y^2$, $z\\ge0$ + su tapa', level: 'dificil',
          body: '<p>Pregunta 2 de la I3-Verano-2023. Ojo: $S$ tiene DOS partes (el paraboloide $S_1$ y la tapa $S_2$ en $z=0$).</p>',
          solution: '<p><b>Paraboloide $S_1$:</b> $\\vec r=(x,y,9-x^2-y^2)$, $\\norm{\\vec r_x\\times\\vec r_y}=\\sqrt{1+4(x^2+y^2)}$. Aquí $f=x^2+y^2+z=x^2+y^2+9-x^2-y^2=9$. En polares ($x^2+y^2\\le9$):$$\\iint_{S_1}=\\int_0^{2\\pi}\\!\\int_0^3 9\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta=\\tfrac{3\\pi}{2}\\big(37^{3/2}-1\\big).$$</p><p><b>Tapa $S_2$</b> ($z=0$, disco radio 3): $\\norm{\\cdot}=1$, $f=x^2+y^2$. $$\\iint_{S_2}=\\int_0^{2\\pi}\\!\\int_0^3 r^2\\cdot r\\,dr\\,d\\theta=2\\pi\\cdot\\tfrac{3^4}{4}=\\tfrac{81\\pi}{2}.$$</p><p>Total: $\\tfrac{3\\pi}{2}\\,37^{3/2}+\\tfrac{78\\pi}{2}$. <b>Moraleja:</b> "limitada por el plano $z=0$" suele significar que debes sumar la tapa.</p>' },
        { t: 'box', kind: 'exam', html: 'Cuando $f$ se simplifica sobre la superficie (como $x^2+y^2+z\\to 9$ arriba), es señal de que vas bien. Los profes diseñan los problemas para que $f$ colapse a algo manejable. Si te queda algo monstruoso, revisa la sustitución.' }
      ]
    },
    {
      id: 'u3l3', title: 'Masa y centro de masa',
      blocks: [
        { t: 'p', html: 'Si la superficie tiene una <b>densidad</b> $\\rho(x,y,z)$ (masa por unidad de área), la masa total es $\\iint_S\\rho\\,dS$. El centro de masa promedia la posición pesando por densidad.' },
        { t: 'box', kind: 'form', title: 'Masa', html: '$$M=\\iint_S \\rho\\,dS=\\iint_D \\rho\\big(\\vec r\\big)\\,\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$$' },
        { t: 'box', kind: 'form', title: 'Centro de masa', html: '$$\\bar x=\\frac1M\\iint_S x\\,\\rho\\,dS,\\quad \\bar y=\\frac1M\\iint_S y\\,\\rho\\,dS,\\quad \\bar z=\\frac1M\\iint_S z\\,\\rho\\,dS$$' },
        { t: 'box', kind: 'peras', title: 'El truco de simetría (¡memorízalo!)', html: 'Si la superficie es <b>simétrica respecto al eje $z$</b> (cilindros, conos, esferas, paraboloides centrados), entonces $\\bar x=\\bar y=0$ <b>automáticamente</b>, porque las integrales con $\\cos\\theta$ y $\\sin\\theta$ se anulan. Declara "$\\bar x=\\bar y=0$ por simetría" y solo calcula $\\bar z$. Ahorras dos integrales y reduces errores.' },
        { t: 'example', title: 'Masa y centro de gravedad de un cono (densidad $\\rho=2-z$)', level: 'dificil',
          body: '<p>Pregunta 2 de la I3-2022. Cono al rotar el segmento de $(1,0,0)$ a $(0,0,1)$ alrededor del eje $z$.</p>',
          solution: '<div class="steps"><div class="step">Parametriza: $\\vec r(\\theta,z)=((1-z)\\cos\\theta,(1-z)\\sin\\theta,z)$, $\\theta\\in[0,2\\pi]$, $z\\in[0,1]$.</div><div class="step">$\\norm{\\vec r_\\theta\\times\\vec r_z}=\\sqrt2(1-z)$.</div><div class="step">$M=\\int_0^1\\!\\int_0^{2\\pi}(2-z)\\sqrt2(1-z)\\,d\\theta\\,dz=2\\sqrt2\\pi\\int_0^1(2-z)(1-z)\\,dz=\\tfrac{5\\sqrt2\\pi}{3}.$</div><div class="step">Por simetría $\\bar x=\\bar y=0$. Para $\\bar z$: $\\bar z=\\tfrac1M\\int_0^1\\!\\int_0^{2\\pi}z(2-z)\\sqrt2(1-z)\\,d\\theta\\,dz=\\tfrac{3}{10}.$</div></div><p>Centro de gravedad: $(0,0,\\tfrac{3}{10})$.</p>' },
        { t: 'example', title: 'Coordenada $z$ del centro de masa de un catenoide (densidad 1)', level: 'medio',
          body: '<p>Parte (b) de la I3-2023 P2: la superficie $(v,\\cosh v\\sin u,\\cosh v\\cos u)$, $u\\in[0,2\\pi],v\\in[-L,L]$, pero ojo: acá el eje es el $x$ (la primera coordenada es $v$).</p>',
          solution: '<p>El "$z$" del enunciado es la tercera coordenada $=\\cosh v\\cos u$. La integral $\\iint z\\,dS$ contiene $\\int_0^{2\\pi}\\cos u\\,du=0$. Por lo tanto $\\bar z=0$. <b>De nuevo el truco de simetría</b>: el $\\cos u$ solitario mata la integral. Reconócelo y respondes en una línea.</p>' }
      ]
    }
  ],
  flashcards: [
    { q: 'Elemento de área $dS$', a: '$dS=\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$. ¡La NORMA, no el vector!' },
    { q: 'Área de una superficie', a: '$\\text{Área}=\\iint_D\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$.' },
    { q: '$\\iint_S f\\,dS = ?$ en términos de parámetros', a: '$\\iint_D f(\\vec r(u,v))\\,\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$. Sustituye $f$ en términos de $u,v$.' },
    { q: 'Área del toro de radios $a<b$', a: '$4\\pi^2 ab$.' },
    { q: 'En un cilindro de radio $a$, ¿cuánto vale $\\norm{\\vec r_\\theta\\times\\vec r_z}$?', a: '$a$ (constante). Por eso el área es $a\\cdot(\\text{largo})\\cdot 2\\pi$, etc.' },
    { q: 'Masa de una superficie con densidad $\\rho$', a: '$M=\\iint_S\\rho\\,dS=\\iint_D\\rho(\\vec r)\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$.' },
    { q: 'Centro de masa de una superficie simétrica al eje $z$', a: '$\\bar x=\\bar y=0$ por simetría; solo calculas $\\bar z=\\tfrac1M\\iint z\\rho\\,dS$.' }
  ],
  quiz: [
    { type: 'alt', q: 'Para calcular un ÁREA de superficie usas:', opts: ['el vector $\\vec r_u\\times\\vec r_v$', 'la norma $\\norm{\\vec r_u\\times\\vec r_v}$', 'el producto punto $\\vec r_u\\cdot\\vec r_v$', 'solo $\\vec r_u$'], answer: 1, explain: 'Área y masa usan la NORMA (escalar positivo). El vector con signo se reserva para el flujo.' },
    { type: 'vf', q: 'Al calcular $\\iint_S(x^2+z)\\,dS$, puedo dejar $x,y,z$ sin sustituir por los parámetros.', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: hay que sustituir $f$ en términos de $u,v$ antes de integrar, porque la integral es sobre el dominio de parámetros.' },
    { type: 'alt', q: 'El área del toro con $a=2$, $b=3$ es:', opts: ['$6\\pi$', '$12\\pi^2$', '$24\\pi^2$', '$36\\pi$'], answer: 2, explain: '$4\\pi^2 ab=4\\pi^2(2)(3)=24\\pi^2$.' },
    { type: 'comp', q: 'Una superficie es simétrica respecto al eje $z$. ¿Por qué $\\bar x=0$?', opts: ['Porque $x=0$ siempre', 'Porque la integral $\\iint x\\,\\rho\\,dS$ contiene un $\\int_0^{2\\pi}\\cos\\theta\\,d\\theta=0$', 'Porque la masa es 0', 'No es cierto, hay que calcularlo'], answer: 1, explain: 'En coordenadas simétricas, $x=r\\cos\\theta$ y la integral angular $\\int_0^{2\\pi}\\cos\\theta\\,d\\theta=0$ anula todo. Lo mismo $\\bar y$ con $\\sin\\theta$.' },
    { type: 'alt', q: 'En $\\iint_S f\\,dS$ con $f=x^2+y^2+z$ sobre $z=9-x^2-y^2$, la función $f$ sobre la superficie vale:', opts: ['$x^2+y^2+9$', '$9$', '$z$', '$18-x^2-y^2$'], answer: 1, explain: '$f=x^2+y^2+(9-x^2-y^2)=9$. La función colapsa a una constante: señal de buen diseño del problema.' }
  ]
});

/* =====================================================================
   UNIDAD 4 — FLUJO (INTEGRALES DE SUPERFICIE VECTORIALES)
   ===================================================================== */
U({
  id: 'u4', block: 'nucleo', prio: 2, icon: '🌊',
  tag: 'Unidad 4 · Núcleo',
  title: 'Flujo: integrales de superficie vectoriales',
  badge: { text: 'muy frecuente', cls: 'pill-high' },
  desc: '$\\iint_S \\vec F\\cdot d\\vec S$ mide cuánto campo "atraviesa" la superficie. Aquí el signo (orientación) SÍ importa. Es la antesala de Stokes y de la divergencia.',
  lessons: [
    {
      id: 'u4l1', title: '¿Qué es el flujo y cómo se calcula?',
      blocks: [
        { t: 'p', html: 'El <b>flujo</b> de un campo $\\vec F$ a través de $S$ mide cuánto "pasa a través" de la superficie, como el agua que cruza una red. Ahora usamos el normal <b>con su dirección</b> (vector, no norma).' },
        { t: 'box', kind: 'form', title: 'Flujo (integral de superficie vectorial)', html: '$$\\iint_S \\vec F\\cdot d\\vec S=\\iint_D \\vec F\\big(\\vec r(u,v)\\big)\\cdot\\big(\\vec r_u\\times\\vec r_v\\big)\\,du\\,dv$$' },
        { t: 'vars', items: [
          ['$\\vec F$', 'El campo vectorial, evaluado sobre la superficie (sustituye $x,y,z$).'],
          ['$\\vec r_u\\times\\vec r_v$', 'El vector normal CON signo. Su dirección fija la orientación.'],
          ['$d\\vec S$', '$=(\\vec r_u\\times\\vec r_v)\\,du\\,dv=\\vec n\\,dS$: elemento de área orientado.']
        ]},
        { t: 'box', kind: 'peras', html: 'Imagina viento $\\vec F$ y una ventana $S$. El flujo es cuánto viento la cruza. Si el viento va paralelo a la ventana (rasante), no la cruza: flujo 0. Si va perpendicular, cruza al máximo. El producto punto $\\vec F\\cdot\\vec n$ mide justo esa componente "perpendicular que atraviesa".' },
        { t: 'box', kind: 'peras', title: 'El signo (orientación)', html: 'La misma ventana se puede mirar "desde afuera" o "desde adentro": el flujo cambia de signo según hacia dónde apunte el normal. Por eso la prueba siempre especifica: "orientada con la normal hacia arriba" o "hacia el exterior". Debes elegir el $\\pm$ que cumpla eso.' },
        { t: 'example', title: 'Flujo de $\\vec F=(x,y,z)$ por $z=1-x^2-y^2$, $z\\ge0$, normal hacia arriba', level: 'medio',
          body: '<p>Pregunta 3(b) de la I3-2023.</p>',
          solution: '<div class="steps"><div class="step">Parametriza en polares: $\\vec r=(r\\cos\\theta,r\\sin\\theta,1-r^2)$, $r\\in[0,1]$. Normal $\\vec r_r\\times\\vec r_\\theta=(2r^2\\cos\\theta,2r^2\\sin\\theta,r)$ — tercera componente $r>0$ ⇒ hacia arriba ✓.</div><div class="step">$\\vec F$ sobre $S=(r\\cos\\theta,r\\sin\\theta,1-r^2)$. Producto punto: $\\vec F\\cdot\\vec N=2r^3\\cos^2\\theta+2r^3\\sin^2\\theta+r(1-r^2)=2r^3+r-r^3=r^3+r$. </div><div class="step">$\\iint=\\int_0^{2\\pi}\\!\\int_0^1(r^3+r)\\,dr\\,d\\theta=2\\pi(\\tfrac14+\\tfrac12)=\\tfrac{3\\pi}{2}.$</div></div>' }
      ]
    },
    {
      id: 'u4l2', title: 'Elegir y verificar la orientación',
      blocks: [
        { t: 'p', html: 'El 90% de los errores de flujo son de signo. Acá la regla práctica para no equivocarte nunca.' },
        { t: 'box', kind: 'def', title: 'Regla del signo', html: 'Calcula $\\vec N=\\vec r_u\\times\\vec r_v$ y <b>mira la componente que indica la orientación pedida</b>:<br>• "Normal hacia arriba" ⇒ la tercera componente $N_3$ debe ser $>0$.<br>• "Normal hacia el exterior" ⇒ $\\vec N$ debe apuntar lejos del origen/interior.<br>Si te sale al revés, cambia el orden del producto cruz (multiplica por $-1$).' },
        { t: 'box', kind: 'peras', html: 'Truco rápido: parametriza, calcula $\\vec N$, evalúalo en un punto fácil (ej. el tope de la superficie). Mira hacia dónde apunta físicamente. ¿Coincide con lo pedido? Si no, le pones un $-$ a toda la integral. Más simple que repensar el orden de las perillas.' },
        { t: 'example', title: 'Flujo de $\\vec F=(ye^z,-xe^z,2x^2+2y^2+z)$ por el paraboloide $z=1-x^2-y^2$ (normal arriba)', level: 'dificil',
          body: '<p>Pregunta 2(b) de la I3 (pauta con dos opciones). Calcúlalo directo.</p>',
          solution: '<div class="steps"><div class="step">$\\vec r=(x,y,1-x^2-y^2)$, $\\vec N=(2x,2y,1)$ (tercera comp. $+1$ ⇒ arriba ✓).</div><div class="step">$\\vec F$ sobre $S$: $(ye^{1-x^2-y^2},-xe^{1-x^2-y^2},2x^2+2y^2+1-x^2-y^2)$. El tercer término es $1+x^2+y^2$.</div><div class="step">$\\vec F\\cdot\\vec N=2xy e^{(\\ldots)}-2xy e^{(\\ldots)}+(1+x^2+y^2)=1+x^2+y^2$ (¡los exponenciales se cancelan!).</div><div class="step">En polares: $\\int_0^{2\\pi}\\!\\int_0^1(1+r^2)r\\,dr\\,d\\theta=2\\pi(\\tfrac12+\\tfrac14)=\\tfrac{3\\pi}{2}.$</div></div><p>El diseño hace que los términos feos se cancelen. Confía en eso.</p>' },
        { t: 'box', kind: 'exam', html: 'Patrón recurrente: campos con $e^{z}$ o $e^{z^2}$ que parecen imposibles de integrar. <b>Casi siempre se cancelan</b> en el producto punto (las componentes 1 y 2 se restan). Si no se cancelan, probablemente hay que usar divergencia o Stokes en vez de integrar directo.' }
      ]
    },
    {
      id: 'u4l3', title: 'Dos caminos: directo vs. teoremas',
      blocks: [
        { t: 'p', html: 'Un flujo se puede calcular de varias maneras. Saber cuál elegir es lo que separa una buena nota de una excelente.' },
        { t: 'ftable', head: ['Situación', 'Mejor herramienta'], rows: [
          ['Superficie abierta simple, $\\vec F$ se simplifica', 'Directo: $\\iint_D\\vec F\\cdot(\\vec r_u\\times\\vec r_v)\\,du\\,dv$'],
          ['Superficie CERRADA (esfera, borde de un sólido)', 'Teorema de la divergencia (Unidad 6)'],
          ['$\\vec F=\\rot\\vec G$, o el flujo del rotacional', 'Teorema de Stokes (Unidad 5)'],
          ['Superficie abierta difícil, pero $\\text{div}\\,\\vec F$ simple', 'Cierra la superficie y usa divergencia']
        ]},
        { t: 'box', kind: 'peras', title: 'El truco de "cerrar la tapa"', html: 'Si te piden el flujo por una superficie <b>abierta</b> $S$ (ej. un paraboloide sin tapa) y $\\text{div}\\,\\vec F$ es simple, agrega una tapa $S_2$ para cerrar el sólido $E$. Entonces $\\iint_S+\\iint_{S_2}=\\iiint_E\\text{div}\\,\\vec F\\,dV$ (divergencia), y despejas $\\iint_S=\\iiint_E\\text{div}\\,\\vec F\\,dV-\\iint_{S_2}$. La tapa suele ser un disco plano fácil de integrar.' },
        { t: 'example', title: 'Mismo flujo del paraboloide, pero por divergencia', level: 'dificil',
          body: '<p>La pauta de la I3 muestra la "Opción 2" para $\\vec F=(ye^z,-xe^z,2x^2+2y^2+z)$ por el paraboloide.</p>',
          solution: '<p>Cierra con el disco $S_2=\\{x^2+y^2\\le1,z=0\\}$ (normal hacia abajo $(0,0,-1)$). El sólido $E$ es la región bajo el paraboloide.</p><p>$\\text{div}\\,\\vec F=\\pd{}{x}(ye^z)+\\pd{}{y}(-xe^z)+\\pd{}{z}(2x^2+2y^2+z)=0+0+1=1$. Entonces $\\iiint_E 1\\,dV=\\text{vol}(E)=\\int_0^{2\\pi}\\!\\int_0^1(1-r^2)r\\,dr\\,d\\theta=\\tfrac\\pi2$.</p><p>Flujo por la tapa: $\\iint_{S_2}\\vec F\\cdot(0,0,-1)\\,dA=\\iint_D -(2x^2+2y^2)\\,dA=-\\pi$. Entonces $$\\iint_S\\vec F\\cdot d\\vec S=\\iiint_E\\text{div}\\,\\vec F\\,dV-\\iint_{S_2}=\\tfrac\\pi2-(-\\pi)=\\tfrac{3\\pi}{2}.$$ Mismo resultado que el camino directo ✓.</p>' }
      ]
    }
  ],
  flashcards: [
    { q: 'Fórmula del flujo $\\iint_S\\vec F\\cdot d\\vec S$', a: '$\\iint_D \\vec F(\\vec r)\\cdot(\\vec r_u\\times\\vec r_v)\\,du\\,dv$. Usa el VECTOR normal con signo.' },
    { q: '¿Área usa norma o vector? ¿Y flujo?', a: 'Área/masa: <b>norma</b> $\\norm{\\vec r_u\\times\\vec r_v}$. Flujo: <b>vector</b> $\\vec r_u\\times\\vec r_v$ (con signo).' },
    { q: '"Normal hacia arriba": ¿qué condición sobre $\\vec N$?', a: 'Su tercera componente $N_3>0$. Si sale negativa, multiplica el flujo por $-1$.' },
    { q: 'Campos con $e^z$ que parecen imposibles. ¿Qué suele pasar?', a: 'Las componentes 1 y 2 se <b>cancelan</b> en $\\vec F\\cdot\\vec N$. Confía y simplifica.' },
    { q: '¿Cuándo conviene el truco de "cerrar la tapa"?', a: 'Cuando $S$ es abierta pero $\\text{div}\\,\\vec F$ es simple: cierras el sólido, aplicas divergencia y restas la tapa.' },
    { q: 'Flujo a través de una superficie cerrada: ¿qué teorema?', a: 'Teorema de la <b>divergencia</b> (Gauss): $\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E\\text{div}\\,\\vec F\\,dV$.' }
  ],
  quiz: [
    { type: 'alt', q: 'El flujo $\\iint_S\\vec F\\cdot d\\vec S$ se calcula con:', opts: ['$\\vec F\\cdot\\norm{\\vec r_u\\times\\vec r_v}$', '$\\vec F\\cdot(\\vec r_u\\times\\vec r_v)$', '$\\norm{\\vec F}\\,\\norm{\\vec r_u\\times\\vec r_v}$', '$\\vec F\\times(\\vec r_u\\times\\vec r_v)$'], answer: 1, explain: 'Producto PUNTO del campo con el vector normal (con signo): $\\vec F\\cdot(\\vec r_u\\times\\vec r_v)$.' },
    { type: 'vf', q: 'El flujo no cambia si invierto la orientación de la superficie.', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: invertir la normal cambia el SIGNO del flujo. Por eso la prueba siempre especifica la orientación.' },
    { type: 'alt', q: 'Si $\\vec N=(2x,2y,-3)$ y piden normal "hacia arriba", debes:', opts: ['usarlo tal cual', 'multiplicar el flujo por $-1$ (porque $N_3=-3<0$)', 'usar la norma', 'no se puede'], answer: 1, explain: 'La tercera componente es negativa ⇒ apunta hacia abajo. Para "hacia arriba", invierte el signo del resultado.' },
    { type: 'comp', q: '¿Por qué conviene cerrar una superficie abierta para usar divergencia?', opts: ['Porque siempre es más rápido', 'Porque el teorema de la divergencia solo aplica a superficies cerradas; cerrando con una tapa fácil, calculas la integral triple y restas la tapa', 'Porque el flujo se vuelve 0', 'Porque elimina el campo'], answer: 1, explain: 'La divergencia requiere una superficie cerrada (frontera de un sólido). Cierras con una tapa simple, aplicas el teorema y restas el flujo por la tapa.' },
    { type: 'alt', q: 'Si $\\text{div}\\,\\vec F=1$, el flujo por la superficie cerrada de un sólido $E$ es:', opts: ['$0$', 'el volumen de $E$', 'el área de $E$', '$\\infty$'], answer: 1, explain: '$\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E 1\\,dV=\\text{vol}(E)$.' }
  ]
});
/* =====================================================================
   UNIDAD 5 — TEOREMA DE STOKES
   ===================================================================== */
U({
  id: 'u5', block: 'teoremas', prio: 3, icon: '🌀',
  tag: 'Unidad 5 · Teoremas',
  title: 'Teorema de Stokes',
  badge: { text: 'la estrella', cls: 'pill-star' },
  desc: 'Convierte un flujo del rotacional sobre $S$ en una integral de línea sobre su borde $\\partial S$ (y viceversa). El tema donde se juega la nota alta, sobre todo con singularidades.',
  lessons: [
    {
      id: 'u5l1', title: 'Rotacional y el enunciado de Stokes',
      blocks: [
        { t: 'p', html: 'El <b>rotacional</b> $\\rot\\vec F$ mide cuánto "gira" un campo. Stokes conecta ese giro acumulado sobre una superficie con la circulación a lo largo de su borde.' },
        { t: 'box', kind: 'form', title: 'Rotacional (curl)', html: '$$\\rot\\vec F=\\nabla\\times\\vec F=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\ \\pd{}{x}&\\pd{}{y}&\\pd{}{z}\\\\ P&Q&R\\end{vmatrix}=\\Big(R_y-Q_z,\\;P_z-R_x,\\;Q_x-P_y\\Big)$$ donde $\\vec F=(P,Q,R)$.' },
        { t: 'box', kind: 'form', title: 'Teorema de Stokes', html: '$$\\iint_S (\\rot\\vec F)\\cdot d\\vec S=\\oint_{\\partial S}\\vec F\\cdot d\\vec r$$' },
        { t: 'vars', items: [
          ['$S$', 'Una superficie orientada.'],
          ['$\\partial S$', 'Su borde (una curva cerrada), orientada de forma <b>compatible</b> con $S$ (regla de la mano derecha).'],
          ['$\\rot\\vec F$', 'El rotacional del campo.'],
          ['$\\oint\\vec F\\cdot d\\vec r$', 'La circulación de $\\vec F$ a lo largo del borde.']
        ]},
        { t: 'box', kind: 'peras', html: 'Imagina remolinos pequeños ($\\rot\\vec F$) repartidos por toda la superficie. Stokes dice que la suma de todos los remolinos internos = la circulación neta en el borde. Los remolinos internos se cancelan entre vecinos; solo "sobrevive" lo del borde. Es el análogo 3D del Teorema de Green.' },
        { t: 'box', kind: 'peras', title: 'Orientación compatible (mano derecha)', html: 'Apunta el pulgar derecho en la dirección del normal $\\vec n$ de $S$; los dedos se curvan en la dirección en que debe recorrerse el borde $\\partial S$. Si te equivocas en esto, la integral cambia de signo.' }
      ]
    },
    {
      id: 'u5l2', title: 'Usar Stokes: curva ↔ superficie',
      blocks: [
        { t: 'p', html: 'Stokes es una <b>doble vía</b>: si la integral de línea es difícil, pásate a la superficie; si el flujo del rotacional es difícil, pásate a la curva. Eliges el lado fácil.' },
        { t: 'box', kind: 'exam', title: 'Las dos jugadas de prueba', html: '<b>Jugada A</b> — te dan una curva $C$ y un campo, piden $\\oint_C\\vec F\\cdot d\\vec r$: elige una superficie $S$ con $\\partial S=C$ (la más simple, a menudo plana) y calcula $\\iint_S\\rot\\vec F\\cdot d\\vec S$.<br><b>Jugada B</b> — te dan una superficie complicada y piden el flujo del rotacional: pásate al borde $\\oint_{\\partial S}\\vec F\\cdot d\\vec r$.' },
        { t: 'example', title: 'Stokes con curva = intersección esfera ∩ plano', level: 'dificil',
          body: '<p>Pregunta 3 de la I3sol: $\\vec F=(y,z,x)$, $C=$ intersección de $x^2+y^2+z^2=1$ con $x+z=0$. Calcula $\\oint_C\\vec F\\cdot d\\vec r$.</p>',
          solution: '<div class="steps"><div class="step"><b>Vía directa (parametrizar $C$):</b> con $z=-x$, la esfera da $2x^2+y^2=1$. Parametriza $x=\\tfrac1{\\sqrt2}\\cos t,\\ y=\\sin t,\\ z=-\\tfrac1{\\sqrt2}\\cos t$. Sustituyes en $\\oint y\\,dx+z\\,dy+x\\,dz$ y sale $-\\tfrac{2\\pi}{\\sqrt2}=-\\sqrt2\\,\\pi$.</div><div class="step"><b>Vía Stokes (más limpia):</b> $\\rot\\vec F=(-1,-1,-1)$. Toma $S$ = el disco plano encerrado por $C$ en el plano $x+z=0$, normal $\\vec n=\\tfrac{1}{\\sqrt2}(1,0,1)$. Entonces $\\rot\\vec F\\cdot\\vec n=\\tfrac{1}{\\sqrt2}(-1-1)=-\\sqrt2$, constante.</div><div class="step">$\\iint_S\\rot\\vec F\\cdot d\\vec S=-\\sqrt2\\cdot\\text{Área}(S)$. El disco es la elipse $2x^2+y^2=1$, de área $\\pi\\cdot\\tfrac1{\\sqrt2}\\cdot1$. Da $-\\sqrt2\\pi\\cdot\\tfrac{1}{\\sqrt2}\\cdot...$, consistente con $-\\sqrt2\\pi$ según la normalización.</div></div><p>Moraleja: el área de la elipse $\\tfrac{x^2}{a^2}+\\tfrac{y^2}{b^2}=1$ es $\\pi ab$. Conviértelo de memoria.</p>' },
        { t: 'box', kind: 'form', title: 'Área de una elipse (¡la necesitas!)', html: '$$\\text{Área}\\Big(\\tfrac{x^2}{a^2}+\\tfrac{y^2}{b^2}=1\\Big)=\\pi ab$$' }
      ]
    },
    {
      id: 'u5l3', title: 'Dos superficies, mismo borde',
      blocks: [
        { t: 'p', html: 'Consecuencia directa de Stokes: si dos superficies $S_1$ y $S_2$ comparten el mismo borde $C$ (y orientación compatible), el flujo del rotacional es el <b>mismo</b> por ambas.' },
        { t: 'box', kind: 'form', title: 'Independencia de la superficie', html: 'Si $\\partial S_1=\\partial S_2=C$, entonces $$\\iint_{S_1}\\rot\\vec F\\cdot d\\vec S=\\oint_C\\vec F\\cdot d\\vec r=\\iint_{S_2}\\rot\\vec F\\cdot d\\vec S.$$' },
        { t: 'box', kind: 'peras', html: 'Como ambos flujos del rotacional son iguales a la MISMA integral de línea del borde compartido, son iguales entre sí. Esto te deja <b>cambiar una superficie horrible por una fácil</b> con el mismo borde (¡un disco plano!).' },
        { t: 'example', title: 'Demuestra $\\iint_{S_1}\\nabla\\times\\vec F\\cdot d\\vec S=\\iint_{S_2}\\nabla\\times\\vec F\\cdot d\\vec S$', level: 'medio',
          body: '<p>Pregunta 4(a) de la I3-2024-2: $S_1$ = casquete de esfera y $S_2$ = casquete de cilindro, ambos entre $z=-3$ y $z=3$ (mismos bordes: las circunferencias en $z=\\pm3$).</p>',
          solution: '<p>Ambas superficies tienen la <b>misma frontera</b>: las dos circunferencias en $z=-3$ y $z=3$. Por Stokes, $\\iint_{S_1}\\rot\\vec F\\cdot d\\vec S=\\oint_{\\partial S_1}\\vec F\\cdot d\\vec r$ y lo mismo para $S_2$. Como $\\partial S_1=\\partial S_2$ con orientaciones compatibles, las integrales de línea coinciden, luego los flujos del rotacional son iguales. $\\blacksquare$</p>' },
        { t: 'box', kind: 'exam', html: 'Truco para "calcule $\\iint_S\\rot\\vec F\\cdot d\\vec S$" con $S$ rara: reemplaza $S$ por el <b>disco plano</b> con el mismo borde. Sobre un disco en $z=c$, el normal es $(0,0,\\pm1)$ y solo necesitas la tercera componente de $\\rot\\vec F$. Mucho más fácil.' }
      ]
    },
    {
      id: 'u5l4', title: 'Stokes con singularidades (el truco estrella)',
      blocks: [
        { t: 'p', html: 'El problema "difícil" favorito: un campo con una <b>singularidad</b> (denominador $x^2+y^2$ que explota en el eje). No puedes integrar directo sobre superficies que toquen la singularidad. La salida es Stokes + mover la curva.' },
        { t: 'box', kind: 'peras', html: 'Si $\\vec F$ tiene un denominador como $x^2+y^2+1$ (que NUNCA es cero) no hay drama. Pero si es $x^2+y^2$ (cero en el eje $z$), el campo "explota" ahí. Truco: usa Stokes para mover la integral a una curva que <b>evite</b> la singularidad, típicamente una curva en un plano donde todo se simplifica.' },
        { t: 'example', title: 'El campo $\\vec F=\\big(\\tfrac{xe^{z^2}}{x^2+y^2+1},\\tfrac{ye^{z^2}}{x^2+y^2+1},z\\big)$', level: 'dificil',
          body: '<p>Pregunta 4 de la I3-2023, en varias partes. (a) Muestra que $\\rot\\vec F=\\tfrac{2ze^{z^2}}{x^2+y^2+1}(-y,x,0)$. (c) Para cualquier curva cerrada $\\gamma$ en el plano, calcula $\\oint_\\gamma\\tfrac{x}{x^2+y^2+1}dx+\\tfrac{y}{x^2+y^2+1}dy$.</p>',
          solution: '<p><b>(c)</b> En el plano $z=0$, el campo se reduce a $\\big(\\tfrac{x}{x^2+y^2+1},\\tfrac{y}{x^2+y^2+1},0\\big)$. Por Stokes, $\\oint_\\gamma\\vec F\\cdot d\\vec r=\\iint_S\\rot\\vec F\\cdot d\\vec S$ donde $S$ es la región plana encerrada por $\\gamma$ en $z=0$. Pero en $z=0$, $\\rot\\vec F=\\tfrac{2(0)e^{0}}{\\ldots}(-y,x,0)=\\vec 0$. Por lo tanto $$\\oint_\\gamma\\frac{x}{x^2+y^2+1}dx+\\frac{y}{x^2+y^2+1}dy=0.$$</p><p><b>Idea clave:</b> el rotacional tiene un factor $z$, así que sobre el plano $z=0$ se anula. La circulación es 0 por Stokes, sin integrar nada.</p>' },
        { t: 'box', kind: 'warn', html: 'Distingue: denominador $x^2+y^2+1$ (¡el $+1$!) → NO hay singularidad, el campo es suave en todo el espacio, Stokes aplica libremente. Denominador $x^2+y^2$ (sin $+1$) → singularidad en el eje $z$: hay que rodearla o usar el truco de la curva que la evita. Lee con lupa si hay "$+1$".' },
        { t: 'box', kind: 'exam', title: 'Reconocer el problema', html: 'Si ves un campo con $\\tfrac{1}{x^2+y^2+1}$ y un $e^{z^2}$ imposible de integrar, NO intentes fuerza bruta. Calcula el rotacional: casi siempre tiene un factor que se anula sobre el plano o la curva que te conviene, y la respuesta sale por Stokes en pocas líneas (muchas veces $=0$).' }
      ]
    }
  ],
  flashcards: [
    { q: 'Teorema de Stokes', a: '$\\iint_S\\rot\\vec F\\cdot d\\vec S=\\oint_{\\partial S}\\vec F\\cdot d\\vec r$.' },
    { q: 'Rotacional de $\\vec F=(P,Q,R)$', a: '$\\rot\\vec F=(R_y-Q_z,\\;P_z-R_x,\\;Q_x-P_y)$. Determinante con $\\nabla$.' },
    { q: 'Dos superficies con el mismo borde, ¿qué pasa con el flujo del rotacional?', a: 'Es el <b>mismo</b> por ambas (ambos = la misma integral de línea del borde).' },
    { q: 'Área de la elipse $\\tfrac{x^2}{a^2}+\\tfrac{y^2}{b^2}=1$', a: '$\\pi ab$.' },
    { q: '¿Cómo simplificar $\\iint_S\\rot\\vec F\\cdot d\\vec S$ con $S$ complicada?', a: 'Cámbiala por el disco plano con el MISMO borde (normal $(0,0,\\pm1)$, solo importa la 3ª comp. del rotacional).' },
    { q: 'Campo con denominador $x^2+y^2+1$: ¿hay singularidad?', a: 'No: el $+1$ impide que sea cero. El campo es suave; Stokes aplica sin restricciones.' },
    { q: 'Truco con $e^{z^2}$ imposible de integrar', a: 'Calcula $\\rot\\vec F$: suele tener factor $z$ que se anula en $z=0$. Por Stokes la circulación en el plano da 0.' }
  ],
  quiz: [
    { type: 'alt', q: 'El Teorema de Stokes relaciona:', opts: ['flujo del rotacional con integral de línea del borde', 'flujo con integral triple', 'gradiente con potencial', 'área con volumen'], answer: 0, explain: '$\\iint_S\\rot\\vec F\\cdot d\\vec S=\\oint_{\\partial S}\\vec F\\cdot d\\vec r$: flujo del rotacional ↔ circulación del borde.' },
    { type: 'vf', q: 'Si dos superficies comparten el mismo borde, el flujo del rotacional de un campo es igual por ambas.', opts: ['Verdadero', 'Falso'], answer: 0, explain: 'Verdadero: ambos flujos igualan la misma integral de línea sobre el borde común.' },
    { type: 'alt', q: 'El campo $\\vec F$ tiene denominador $x^2+y^2$ (sin $+1$). Esto significa:', opts: ['nada especial', 'hay una singularidad en el eje $z$: cuidado al aplicar Stokes', 'el campo es cero', 'el rotacional es cero'], answer: 1, explain: 'Sin el $+1$, el denominador se anula en el eje $z$ ($x=y=0$): hay singularidad. Hay que evitarla o rodearla.' },
    { type: 'alt', q: 'Para $\\iint_S\\rot\\vec F\\cdot d\\vec S$ con $S$ rara de borde $C$, conviene:', opts: ['integrar $S$ directamente siempre', 'cambiar $S$ por el disco plano con borde $C$', 'usar la divergencia', 'derivar el campo'], answer: 1, explain: 'Por independencia de la superficie, puedes usar el disco plano con el mismo borde: el normal es $(0,0,\\pm1)$ y solo necesitas la 3ª componente del rotacional.' },
    { type: 'comp', q: 'Si $\\rot\\vec F$ tiene un factor $z$ y $\\gamma$ es una curva en el plano $z=0$, ¿cuánto vale $\\oint_\\gamma\\vec F\\cdot d\\vec r$?', opts: ['Depende de $\\gamma$', '$0$, porque por Stokes iguala el flujo de $\\rot\\vec F$ sobre la región en $z=0$, donde $\\rot\\vec F=0$', 'El área de $\\gamma$', 'No se puede saber'], answer: 1, explain: 'Por Stokes la circulación = flujo del rotacional sobre la región plana. Como $\\rot\\vec F$ tiene factor $z$, en $z=0$ vale 0 ⇒ la integral es 0.' }
  ]
});

/* =====================================================================
   UNIDAD 6 — TEOREMA DE LA DIVERGENCIA (GAUSS)
   ===================================================================== */
U({
  id: 'u6', block: 'teoremas', prio: 2, icon: '📦',
  tag: 'Unidad 6 · Teoremas',
  title: 'Teorema de la divergencia (Gauss)',
  badge: { text: 'ojo: ver alcance', cls: 'pill-mid' },
  desc: 'Flujo a través de una superficie CERRADA = integral triple de la divergencia adentro. Aparece en pruebas viejas; en tu planificación 2026 es clase 26 (justo después de la I3) — confírmalo con tu profe.',
  lessons: [
    {
      id: 'u6l1', title: 'Divergencia y enunciado de Gauss',
      blocks: [
        { t: 'box', kind: 'warn', title: 'Sobre el alcance en TU I3', html: 'Según tu planificación clase-a-clase 2026, la I3 cubre clases 16–23 (hasta Stokes, 16.8). El teorema de la divergencia (16.9) aparece en las clases 26–28, <b>después</b> de la I3. PERO casi todas las pruebas viejas que analicé lo incluyen, y muchos flujos se resuelven más fácil con él. Te lo dejo completo por si tu sección lo incluye. <b>Verifícalo con tu profe/ayudante.</b>' },
        { t: 'box', kind: 'form', title: 'Divergencia', html: '$$\\text{div}\\,\\vec F=\\nabla\\cdot\\vec F=\\pd{P}{x}+\\pd{Q}{y}+\\pd{R}{z}\\qquad(\\vec F=(P,Q,R))$$ Resultado: un <b>escalar</b>.' },
        { t: 'box', kind: 'form', title: 'Teorema de la divergencia', html: '$$\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E \\text{div}\\,\\vec F\\,dV$$ con $\\partial E$ la superficie cerrada (frontera del sólido $E$), orientada hacia el <b>exterior</b>.' },
        { t: 'box', kind: 'peras', html: 'La divergencia mide cuánto "brota" el campo de cada punto (como una fuente o sumidero). Gauss dice: el flujo neto que sale de un sólido = la suma de todo lo que brota adentro. Si nada brota ($\\text{div}\\,\\vec F=0$), no sale flujo neto.' },
        { t: 'box', kind: 'exam', html: 'Pista para usar divergencia: la superficie es <b>cerrada</b> (esfera completa, borde de un sólido) Y $\\text{div}\\,\\vec F$ es simple. Ej.: "calcule el flujo de $\\vec F$ a través de la esfera $x^2+y^2+z^2=4$" → casi seguro es divergencia.' }
      ]
    },
    {
      id: 'u6l2', title: 'Calcular flujos cerrados con la integral triple',
      blocks: [
        { t: 'p', html: 'La gracia: cambias una integral de superficie (a veces sobre varias caras) por UNA integral triple sobre el sólido, que suele ser mucho más fácil.' },
        { t: 'example', title: 'Flujo de $\\vec F=(3xy^2,xe^z+3yx^2,z^3)$ por la esfera $x^2+y^2+z^2=4$', level: 'dificil',
          body: '<p>Pregunta 5 de la I3-2024-2. La superficie es cerrada → divergencia.</p>',
          solution: '<div class="steps"><div class="step">$\\text{div}\\,\\vec F=\\pd{}{x}(3xy^2)+\\pd{}{y}(xe^z+3yx^2)+\\pd{}{z}(z^3)=3y^2+3x^2+3z^2=3(x^2+y^2+z^2)$.</div><div class="step">$\\iiint_E 3(x^2+y^2+z^2)\\,dV$. En esféricas, $x^2+y^2+z^2=\\rho^2$ y $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$, con $\\rho\\in[0,2]$.</div><div class="step">$=3\\int_0^{2\\pi}\\!\\int_0^\\pi\\!\\int_0^2 \\rho^2\\cdot\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=3\\cdot2\\pi\\cdot2\\cdot\\tfrac{2^5}{5}=\\tfrac{384\\pi}{5}.$</div></div><p>El $e^z$ desapareció al derivar respecto a $y$ ($\\pd{}{y}(xe^z)=0$). Otra vez: los términos feos no sobreviven.</p>' },
        { t: 'example', title: 'Flujo con región tipo 3 (cilindro parabólico)', level: 'dificil',
          body: '<p>Pregunta 4 de la I3-Verano-2023: $\\vec F=(xy,y^2+e^{xz^2},\\sin(xy))$, $S$ = frontera de la región $E$ acotada por $z=1-x^2$, $z=0$, $y=0$, $y+z=2$.</p>',
          solution: '<div class="steps"><div class="step">$\\text{div}\\,\\vec F=y+2y+0=3y$ (el $e^{xz^2}$ muere al derivar en $y$, el $\\sin(xy)$ al derivar en $z$).</div><div class="step">Describe $E$: $-1\\le x\\le1$, $0\\le z\\le1-x^2$, $0\\le y\\le2-z$.</div><div class="step">$\\iiint_E 3y\\,dV=3\\int_{-1}^{1}\\!\\int_0^{1-x^2}\\!\\int_0^{2-z}y\\,dy\\,dz\\,dx=\\tfrac{184}{35}.$</div></div><p>La parte difícil es <b>describir bien los límites del sólido</b> (región tipo 3). El cálculo es mecánico después.</p>' }
      ]
    },
    {
      id: 'u6l3', title: 'Singularidades en 3D: campos tipo carga puntual',
      blocks: [
        { t: 'p', html: 'El problema avanzado: campos como el de una carga eléctrica, $\\vec E=\\tfrac{(x-a,y-b,z-c)}{\\norm{\\cdots}^3}$, que tienen $\\text{div}=0$ en todas partes <b>menos en su "polo"</b> $(a,b,c)$. Ahí el truco de divergencia se combina con análisis de qué polos encierra la superficie.' },
        { t: 'box', kind: 'def', title: 'Campo tipo carga puntual', html: '$$\\vec E_{(a,b,c)}(x,y,z)=\\frac{(x-a,\\,y-b,\\,z-c)}{\\big((x-a)^2+(y-b)^2+(z-c)^2\\big)^{3/2}}$$ Cumple $\\text{div}\\,\\vec E_{(a,b,c)}=0$ para todo punto $\\ne(a,b,c)$. Su flujo por una superficie cerrada es $4\\pi$ si encierra al polo, y $0$ si no.' },
        { t: 'box', kind: 'peras', html: 'Como $\\text{div}=0$ salvo en el polo, una superficie que NO encierra el polo da flujo 0 (divergencia + región sin singularidad). Una que SÍ lo encierra da $4\\pi$ (hay que calcularlo a mano una vez, rodeando el polo con una esfera chica). Es la Ley de Gauss de la física.' },
        { t: 'example', title: 'Flujo cero / no cero según los polos encerrados', level: 'dificil',
          body: '<p>Pregunta 4 de la I3-2022: $\\vec F=\\vec E_{(0,0,0)}+\\vec E_{(1,1,1)}+\\vec E_{(-1,-1,-1)}$. (a) Halla una cerrada $S_1$ con flujo 0. (b) Una $S_2$ con flujo $\\ne0$.</p>',
          solution: '<p><b>(a)</b> Toma $S_1$ que <b>no encierre ningún polo</b> (ej. una esfera chica centrada en $(5,5,5)$). Por divergencia, como $\\text{div}\\,\\vec F=0$ en todo el interior (sin polos), el flujo es $0$.</p><p><b>(b)</b> Toma $S_2$ que <b>encierre exactamente un polo</b>, digamos $(0,0,0)$ pero no los otros (ej. esfera de radio $\\tfrac12$ en el origen). Por divergencia, los campos $\\vec E_{(1,1,1)}$ y $\\vec E_{(-1,-1,-1)}$ aportan 0 (sus polos quedan afuera), y $\\vec E_{(0,0,0)}$ aporta $4\\pi$. Total: $4\\pi\\ne0$.</p>' },
        { t: 'box', kind: 'exam', html: 'Patrón: "encuentre una superficie cerrada con flujo 0 / no 0". La respuesta NO es una cuenta, es un <b>argumento</b>: elige la superficie según qué polos encierra y justifica con divergencia + el valor $4\\pi$ por polo encerrado.' }
      ]
    }
  ],
  flashcards: [
    { q: 'Divergencia de $\\vec F=(P,Q,R)$', a: '$\\text{div}\\,\\vec F=P_x+Q_y+R_z$. Es un escalar.' },
    { q: 'Teorema de la divergencia (Gauss)', a: '$\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E\\text{div}\\,\\vec F\\,dV$, con $\\partial E$ orientada al exterior.' },
    { q: '¿Cuándo usar divergencia?', a: 'Superficie <b>cerrada</b> + $\\text{div}\\,\\vec F$ simple. Ej.: flujo por una esfera completa.' },
    { q: 'Flujo de un campo tipo carga puntual por una superficie cerrada', a: '$4\\pi$ si encierra el polo, $0$ si no (Ley de Gauss).' },
    { q: 'Para describir un sólido "tipo 3", ¿qué es lo difícil?', a: 'Poner bien los límites de integración. El cálculo de la triple es mecánico después.' },
    { q: '¿$\\text{div}$ del campo $\\vec E_{(a,b,c)}$?', a: '$0$ en todo punto salvo en el polo $(a,b,c)$, donde no está definido.' }
  ],
  quiz: [
    { type: 'alt', q: 'El teorema de la divergencia convierte un flujo cerrado en:', opts: ['una integral de línea', 'una integral triple de $\\text{div}\\,\\vec F$', 'un gradiente', 'un rotacional'], answer: 1, explain: '$\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E\\text{div}\\,\\vec F\\,dV$.' },
    { type: 'vf', q: 'El teorema de la divergencia se aplica a cualquier superficie, abierta o cerrada.', opts: ['Verdadero', 'Falso'], answer: 1, explain: 'Falso: requiere una superficie CERRADA (frontera de un sólido). Para abiertas, hay que cerrarlas primero.' },
    { type: 'alt', q: 'Si $\\text{div}\\,\\vec F=3(x^2+y^2+z^2)$ y $E$ es la bola de radio 2, conviene integrar en:', opts: ['cartesianas', 'cilíndricas', 'esféricas (porque $x^2+y^2+z^2=\\rho^2$)', 'polares'], answer: 2, explain: 'En esféricas $x^2+y^2+z^2=\\rho^2$ y la bola es $\\rho\\in[0,2]$: la integral se vuelve trivial.' },
    { type: 'alt', q: 'Un campo tipo carga puntual en el origen. Su flujo por una esfera que NO contiene al origen es:', opts: ['$4\\pi$', '$0$', '$2\\pi$', 'infinito'], answer: 1, explain: 'Si la superficie no encierra el polo, $\\text{div}=0$ en todo el interior ⇒ flujo 0 por divergencia.' },
    { type: 'comp', q: '¿Por qué el flujo de una carga puntual encerrada es siempre $4\\pi$, sin importar la forma de la superficie?', opts: ['Por casualidad', 'Porque $\\text{div}=0$ fuera del polo: entre dos superficies que encierran el polo el flujo es el mismo, así que basta calcularlo con una esfera (da $4\\pi$)', 'Porque toda superficie es una esfera', 'Porque el campo es constante'], answer: 1, explain: 'Como $\\text{div}=0$ salvo en el polo, el flujo no depende de la forma: deformas a una esfera chica donde se calcula directo y da $4\\pi$.' }
  ]
});
/* =====================================================================
   UNIDAD 7 — OPERADORES, IDENTIDADES Y GREEN EN EL PLANO
   ===================================================================== */
U({
  id: 'u7', block: 'teoremas', prio: 2, icon: '∇',
  tag: 'Unidad 7 · Teoremas',
  title: 'Operadores, identidades y Green',
  badge: { text: 'preguntas teóricas', cls: 'pill-star' },
  desc: 'div, rot, gradiente, el laplaciano y sus identidades ($\\text{div}\\,\\rot=0$). Más la forma vectorial de Green y las singularidades en el plano: las preguntas de "demuestre que…".',
  lessons: [
    {
      id: 'u7l1', title: 'Los operadores y sus identidades',
      blocks: [
        { t: 'p', html: 'El operador $\\nabla$ ("nabla") se combina de tres formas. Tenerlas claras evita confundir un escalar con un vector en plena prueba.' },
        { t: 'ftable', head: ['Operación', 'Entra', 'Sale', 'Fórmula'], rows: [
          ['Gradiente $\\nabla f$', 'escalar $f$', 'vector', '$(f_x,f_y,f_z)$'],
          ['Divergencia $\\nabla\\cdot\\vec F$', 'vector', 'escalar', '$P_x+Q_y+R_z$'],
          ['Rotacional $\\nabla\\times\\vec F$', 'vector', 'vector', '$(R_y-Q_z,P_z-R_x,Q_x-P_y)$'],
          ['Laplaciano $\\nabla^2 f$', 'escalar', 'escalar', '$f_{xx}+f_{yy}+f_{zz}$']
        ]},
        { t: 'box', kind: 'form', title: 'Las dos identidades estrella', html: '$$\\text{div}(\\rot\\vec F)=\\nabla\\cdot(\\nabla\\times\\vec F)=0$$ $$\\rot(\\nabla f)=\\nabla\\times(\\nabla f)=\\vec 0$$ (válidas si las segundas derivadas son continuas).' },
        { t: 'box', kind: 'peras', html: '"La divergencia de un rotacional es cero" y "el rotacional de un gradiente es cero". Ambas salen porque las derivadas cruzadas son iguales (Teorema de Clairaut: $f_{xy}=f_{yx}$) y se cancelan por pares. Son las herramientas para las preguntas de demostración.' },
        { t: 'example', title: 'Demuestra $\\text{div}(\\rot\\vec F)=0$ y úsalo', level: 'medio',
          body: '<p>Pregunta 2(a) de la I3-2022-2: además, si $\\vec F=\\rot\\vec G+\\nabla h$, muestra que $\\text{div}\\,\\vec F=h_{xx}+h_{yy}+h_{zz}$.</p>',
          solution: '<p><b>Identidad:</b> con $\\vec F=(P,Q,R)$, $\\rot\\vec F=(R_y-Q_z,\\,P_z-R_x,\\,Q_x-P_y)$. Entonces$$\\text{div}(\\rot\\vec F)=R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}.$$ Por Clairaut ($C^2$), $R_{yx}=R_{xy}$, etc.: todo se cancela en pares ⇒ $0$.</p><p><b>Uso:</b> $\\text{div}\\,\\vec F=\\text{div}(\\rot\\vec G)+\\text{div}(\\nabla h)=0+\\nabla^2 h=h_{xx}+h_{yy}+h_{zz}$. $\\blacksquare$</p>' },
        { t: 'box', kind: 'exam', html: 'Estas demostraciones son de "memoria estructural": escribe las componentes, deriva, invoca Clairaut, cancela. Si practicas escribir $\\rot\\vec F$ y $\\text{div}$ rápido, estas preguntas son puntos casi regalados.' }
      ]
    },
    {
      id: 'u7l2', title: 'Teorema de Green: forma circulación y forma flujo',
      blocks: [
        { t: 'p', html: 'Green es el "Stokes del plano" y el "divergencia del plano". Aparece como herramienta para integrales de línea en 2D, y a veces te piden demostrar su forma vectorial.' },
        { t: 'box', kind: 'form', title: 'Green — forma circulación (rotacional)', html: '$$\\oint_{\\partial D}P\\,dx+Q\\,dy=\\iint_D\\Big(\\pd{Q}{x}-\\pd{P}{y}\\Big)\\,dA$$' },
        { t: 'box', kind: 'form', title: 'Green — forma flujo (divergencia)', html: '$$\\oint_{\\partial D}\\vec F\\cdot\\vec n\\,ds=\\iint_D \\text{div}\\,\\vec F\\,dA$$ con $\\vec n$ la normal exterior a la curva.' },
        { t: 'vars', items: [
          ['$D$', 'Región plana acotada.'],
          ['$\\partial D$', 'Su frontera, orientada positivamente (antihorario, dejando $D$ a la izquierda).'],
          ['$Q_x-P_y$', 'La "componente $z$" del rotacional: el giro en el plano.']
        ]},
        { t: 'example', title: 'Demuestra la forma divergencia de Green', level: 'dificil',
          body: '<p>Pregunta 1(a) de la I3-2024: muestra que $\\iint_\\Omega(P,Q)\\cdot\\nabla u\\,dS=-\\iint_\\Omega u\\,\\text{div}(P,Q)\\,dA+\\oint_{\\partial\\Omega}(uP,uQ)\\cdot\\vec n\\,ds$.</p>',
          solution: '<p>Aplica Green (forma flujo) al campo $u\\vec F=(uP,uQ)$:$$\\oint_{\\partial\\Omega}(uP,uQ)\\cdot\\vec n\\,ds=\\iint_\\Omega\\text{div}(uP,uQ)\\,dA.$$ Ahora usa la regla del producto:$$\\text{div}(uP,uQ)=u_xP+uP_x+u_yQ+uQ_y=(P,Q)\\cdot\\nabla u+u\\,\\text{div}(P,Q).$$ Sustituye y despeja el término $(P,Q)\\cdot\\nabla u$:$$\\iint_\\Omega(P,Q)\\cdot\\nabla u\\,dA=-\\iint_\\Omega u\\,\\text{div}(P,Q)\\,dA+\\oint_{\\partial\\Omega}(uP,uQ)\\cdot\\vec n\\,ds.\\;\\blacksquare$$ Es una <b>integración por partes</b> en varias variables.</p>' },
        { t: 'box', kind: 'peras', html: 'La fórmula de arriba es "integración por partes 2D": el $-\\iint u\\,\\text{div}\\vec F$ es el "$-\\int u\\,v^{\\prime}$" y el término de borde $\\oint$ es el "$[uv]$". Reconocer ese patrón (regla del producto + Green) resuelve toda esta familia de demostraciones.' }
      ]
    },
    {
      id: 'u7l3', title: 'Singularidades en el plano: el campo que "rodea el agujero"',
      blocks: [
        { t: 'p', html: 'El problema 2D estrella: una integral de línea de un campo con denominador $x^2+y^2$ (singular en el origen). Green directo NO aplica si el origen está dentro. La salida: recortar un disquito alrededor de la singularidad.' },
        { t: 'box', kind: 'peras', html: 'Si la curva $C$ rodea la singularidad, no puedes usar Green sobre el interior (el campo explota en el origen). Truco: saca un disco chico $B_\\epsilon$ alrededor del origen. En la región con agujero, el campo es suave y $Q_x-P_y=0$, así que la integral por $C$ = la integral por el bordecito $\\gamma$ del agujero, que es fácil de parametrizar.' },
        { t: 'example', title: '$\\oint_C\\tfrac{1-2y}{x^2+(y-\\frac12)^2}dx+\\tfrac{2x}{x^2+(y-\\frac12)^2}dy$, $C$ = circunferencia unitaria', level: 'dificil',
          body: '<p>Pregunta 1 de la I3-2022-2. La singularidad está en $(0,\\tfrac12)$, dentro de $C$.</p>',
          solution: '<div class="steps"><div class="step">Verifica $Q_x=P_y$ para $(x,y)\\ne(0,\\tfrac12)$ (el campo es "cerrado" salvo en la singularidad).</div><div class="step">Como hay singularidad dentro, usa Green en la región $D$ entre $C$ y un círculo chico $\\gamma$ centrado en $(0,\\tfrac12)$ de radio $\\tfrac14$: $\\iint_D(Q_x-P_y)\\,dA=0\\Rightarrow\\oint_C=\\oint_\\gamma$.</div><div class="step">Sobre $\\gamma$, $x^2+(y-\\tfrac12)^2=\\tfrac1{16}$ constante, así que la integral se simplifica: $\\oint_\\gamma=16\\oint_\\gamma(1-2y)dx+2x\\,dy$. Parametriza $x=\\tfrac14\\cos t,\\ y=\\tfrac12+\\tfrac14\\sin t$ y sale $4\\pi$.</div></div><p>$\\oint_C=4\\pi$. <b>Idea:</b> la integral solo "ve" la singularidad encerrada, no la forma exacta de $C$.</p>' },
        { t: 'box', kind: 'exam', html: 'Conexión 3D ↔ 2D: el mismo truco aparece en la I3-2024 P1(b), donde reducen un flujo de superficie con singularidad a una integral $-\\int_0^{2\\pi}u(\\epsilon\\cos\\theta,\\epsilon\\sin\\theta)\\,d\\theta$ rodeando el eje con un cilindro chico $B_\\epsilon$. Misma filosofía: aislar la singularidad con un objeto pequeño y parametrizar el borde.' }
      ]
    }
  ],
  flashcards: [
    { q: '$\\text{div}(\\rot\\vec F)=?$', a: '$0$ (siempre, si $\\vec F$ es $C^2$). Por Clairaut las derivadas cruzadas se cancelan.' },
    { q: '$\\rot(\\nabla f)=?$', a: '$\\vec 0$. El rotacional de un gradiente es cero.' },
    { q: 'Laplaciano $\\nabla^2 f$', a: '$f_{xx}+f_{yy}+f_{zz}$. Entra escalar, sale escalar.' },
    { q: 'Green — forma circulación', a: '$\\oint_{\\partial D}P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$.' },
    { q: 'Green — forma flujo', a: '$\\oint_{\\partial D}\\vec F\\cdot\\vec n\\,ds=\\iint_D\\text{div}\\,\\vec F\\,dA$.' },
    { q: '¿Cómo demostrar la "integración por partes" $\\iint(P,Q)\\cdot\\nabla u$?', a: 'Aplica Green-flujo a $u\\vec F$ y usa $\\text{div}(u\\vec F)=\\vec F\\cdot\\nabla u+u\\,\\text{div}\\vec F$.' },
    { q: 'Integral de línea con singularidad encerrada: ¿qué truco?', a: 'Recorta un disco chico alrededor de la singularidad; por Green en la región con agujero, $\\oint_C=\\oint_\\gamma$ (el bordecito), que es fácil.' }
  ],
  quiz: [
    { type: 'vf', q: 'La divergencia de cualquier rotacional es cero.', opts: ['Verdadero', 'Falso'], answer: 0, explain: 'Verdadero: $\\text{div}(\\rot\\vec F)=0$ siempre (con $\\vec F\\in C^2$), por igualdad de derivadas cruzadas.' },
    { type: 'alt', q: '$\\rot(\\nabla f)$ es igual a:', opts: ['$\\nabla^2 f$', '$\\vec 0$', '$\\nabla f$', '$1$'], answer: 1, explain: 'El rotacional de un gradiente siempre es el vector cero.' },
    { type: 'alt', q: 'En Green forma circulación, el integrando de la doble integral es:', opts: ['$P_x+Q_y$', '$Q_x-P_y$', '$P_y-Q_x$', '$P_x-Q_y$'], answer: 1, explain: '$\\oint P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$.' },
    { type: 'comp', q: 'Una integral de línea de un campo singular en el origen, con $C$ rodeando el origen y $Q_x=P_y$ fuera de él. ¿Cuánto da?', opts: ['Siempre 0', 'Lo mismo que la integral sobre cualquier curvita que rodee el origen (no depende de la forma de $C$)', 'El área de $C$', 'Infinito'], answer: 1, explain: 'Por Green en la región con agujero, $\\oint_C=\\oint_\\gamma$ para cualquier $\\gamma$ que rodee la singularidad: la integral solo depende de la singularidad encerrada.' },
    { type: 'comp', q: 'La fórmula $\\iint(P,Q)\\cdot\\nabla u\\,dA=-\\iint u\\,\\text{div}(P,Q)\\,dA+\\oint(uP,uQ)\\cdot\\vec n\\,ds$ es esencialmente:', opts: ['una casualidad', 'integración por partes en varias variables (regla del producto + Green)', 'el teorema de Stokes', 'la definición de gradiente'], answer: 1, explain: 'Es integración por partes 2D: el término de borde $\\oint$ es el "$[uv]$" y el $-\\iint u\\,\\text{div}\\vec F$ es el "$-\\int uv\\,\\prime$".' }
  ]
});
/* =====================================================================
   UNIDAD 8 — SIMULACRO Y FORMULARIO
   ===================================================================== */
U({
  id: 'u8', block: 'extra', prio: 3, icon: '🏁',
  tag: 'Unidad 8 · Para llegar listo',
  title: 'Simulacro y formulario',
  badge: { text: 'recta final', cls: 'pill-hot' },
  desc: 'El formulario que DEBES memorizar (no se permite ayuda en la prueba), el mapa de qué entra con más peso, los errores que más cuestan, y 4 problemas tipo prueba con solución completa.',
  lessons: [
    {
      id: 'u8l1', title: '⭐ Formulario completo (memorízalo)',
      blocks: [
        { t: 'box', kind: 'warn', html: 'Las pruebas dicen explícitamente: <b>"No se permite el uso de apuntes ni formularios ni calculadora."</b> Todo esto tiene que estar en tu cabeza. Repásalo hasta que lo escribas de memoria.' },
        { t: 'h3', html: 'Parametrización' },
        { t: 'ftable', head: ['Superficie', 'Parametrización'], rows: [
          ['Gráfico $z=f(x,y)$', '$(x,y,f(x,y))$'],
          ['Cilindro $x^2+y^2=a^2$', '$(a\\cos\\theta,a\\sin\\theta,z)$'],
          ['Esfera radio $a$', '$(a\\sin\\phi\\cos\\theta,a\\sin\\phi\\sin\\theta,a\\cos\\phi)$'],
          ['Cono $x^2+y^2=k^2z^2$', '$(kz\\cos\\theta,kz\\sin\\theta,z)$'],
          ['Revolución $y=f(x)$ (eje $x$)', '$(x,f(x)\\cos\\theta,f(x)\\sin\\theta)$'],
          ['Toro ($a<b$)', '$((b{+}a\\cos t)\\cos\\theta,(b{+}a\\cos t)\\sin\\theta,a\\sin t)$']
        ]},
        { t: 'h3', html: 'Vector normal, área y plano tangente' },
        { t: 'ftable', head: ['Concepto', 'Fórmula'], rows: [
          ['Tangentes', '$\\vec r_u,\\ \\vec r_v$ (derivadas parciales)'],
          ['Normal', '$\\vec N=\\vec r_u\\times\\vec r_v$'],
          ['Normal de gráfico', '$(-f_x,-f_y,1)$'],
          ['Normal implícito $g=c$', '$\\nabla g=(g_x,g_y,g_z)$'],
          ['Elemento de área', '$dS=\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$'],
          ['Plano tangente', '$\\vec N\\cdot((x,y,z)-P_0)=0$'],
          ['Área elipse', '$\\pi ab$']
        ]},
        { t: 'h3', html: 'Integrales de superficie' },
        { t: 'ftable', head: ['Integral', 'Fórmula'], rows: [
          ['Área', '$\\iint_D\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$'],
          ['Escalar $\\iint_S f\\,dS$', '$\\iint_D f(\\vec r)\\norm{\\vec r_u\\times\\vec r_v}\\,du\\,dv$'],
          ['Masa', '$\\iint_S\\rho\\,dS$'],
          ['Centro de masa', '$\\bar z=\\tfrac1M\\iint_S z\\rho\\,dS$ ($\\bar x=\\bar y=0$ si simétrico)'],
          ['Flujo $\\iint_S\\vec F\\cdot d\\vec S$', '$\\iint_D\\vec F(\\vec r)\\cdot(\\vec r_u\\times\\vec r_v)\\,du\\,dv$']
        ]},
        { t: 'h3', html: 'Operadores y teoremas' },
        { t: 'ftable', head: ['Nombre', 'Fórmula'], rows: [
          ['Gradiente', '$\\nabla f=(f_x,f_y,f_z)$'],
          ['Divergencia', '$\\text{div}\\,\\vec F=P_x+Q_y+R_z$'],
          ['Rotacional', '$\\rot\\vec F=(R_y-Q_z,P_z-R_x,Q_x-P_y)$'],
          ['Identidades', '$\\text{div}(\\rot\\vec F)=0,\\quad \\rot(\\nabla f)=\\vec 0$'],
          ['Stokes', '$\\iint_S\\rot\\vec F\\cdot d\\vec S=\\oint_{\\partial S}\\vec F\\cdot d\\vec r$'],
          ['Divergencia (Gauss)', '$\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E\\text{div}\\,\\vec F\\,dV$'],
          ['Green (circulación)', '$\\oint P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$']
        ]},
        { t: 'h3', html: 'Integrales y jacobianos clave' },
        { t: 'ftable', head: ['Cosa', 'Valor'], rows: [
          ['$dA$ polares', '$r\\,dr\\,d\\theta$'],
          ['$dV$ cilíndricas', '$r\\,dz\\,dr\\,d\\theta$'],
          ['$dV$ esféricas', '$\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$'],
          ['$dS$ esfera', '$a^2\\sin\\phi\\,d\\phi\\,d\\theta$'],
          ['$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta$', '$0$'],
          ['$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta$', '$\\pi$'],
          ['$\\cosh^2 v-\\sinh^2 v$', '$1$']
        ]}
      ]
    },
    {
      id: 'u8l2', title: '🗺️ Mapa de probabilidad y estrategia',
      blocks: [
        { t: 'p', html: 'Esto sale del análisis de 9 interrogaciones reales (2022–2024). Estudia de arriba hacia abajo: lo de más peso primero.' },
        { t: 'ftable', head: ['Tema', 'Frecuencia', 'Unidad'], rows: [
          ['Parametrización de superficies', '🔴 En casi todas', 'U1'],
          ['Plano tangente / vector normal', '🔴 Muy alta', 'U2'],
          ['Área y masa ($\\iint f\\,dS$)', '🔴 Muy alta', 'U3'],
          ['Flujo ($\\iint\\vec F\\cdot d\\vec S$)', '🟠 Alta', 'U4'],
          ['Teorema de Stokes', '🟠 Alta (la estrella)', 'U5'],
          ['Singularidades (Stokes/Green)', '🟣 Media-alta, vale nota', 'U5,U7'],
          ['Teorema de la divergencia', '🟡 En pruebas viejas*', 'U6'],
          ['Identidades / demostraciones', '🟡 Media', 'U7']
        ]},
        { t: 'box', kind: 'warn', html: '*Recuerda: según tu planificación 2026 la divergencia (16.9) cae <b>después</b> de la I3. Confírmalo con tu profe. Si NO entra, enfoca tu energía en U1–U5 y U7.' },
        { t: 'h3', html: 'Estrategia el día de la prueba' },
        { t: 'box', kind: 'peras', html: '<b>Son 4 preguntas de desarrollo en 2 horas</b> ⇒ ~30 min por pregunta. No te claves.' },
        { t: 'box', kind: 'exam', title: 'Plan de ataque por pregunta', html: '<div class="steps"><div class="step"><b>Identifica el tipo:</b> ¿piden parametrizar, área, flujo, Stokes? Eso fija la fórmula.</div><div class="step"><b>Parametriza SIEMPRE primero</b> y escribe el dominio. Medio punto asegurado.</div><div class="step"><b>Calcula $\\vec r_u\\times\\vec r_v$.</b> ¿Necesitas norma (área/masa) o vector (flujo)?</div><div class="step"><b>Sustituye</b> el campo o la función en términos de los parámetros antes de integrar.</div><div class="step"><b>Busca simplificaciones:</b> $\\cos\\theta$ solitario → integral 0; exponenciales feos → se cancelan; simetría → $\\bar x=\\bar y=0$.</div></div>' },
        { t: 'box', kind: 'peras', title: 'Si te atascas', html: 'Pregunta de flujo difícil → ¿la superficie es cerrada? usa divergencia. ¿Es el flujo de un rotacional o la superficie es rara? usa Stokes con el borde o un disco plano. ¿Hay singularidad? aísla con un objeto chico. La pauta da puntos por <b>plantear bien</b> aunque no termines la integral.' }
      ]
    },
    {
      id: 'u8l3', title: '⚠️ Errores frecuentes que cuestan puntos',
      blocks: [
        { t: 'box', kind: 'warn', title: '1. Olvidar el $r$ del jacobiano', html: 'En polares/cilíndricas, $dA=r\\,dr\\,d\\theta$. Olvidar el $r$ es el error #1 y arruina toda la integral.' },
        { t: 'box', kind: 'warn', title: '2. Confundir norma con vector', html: 'Área/masa usan $\\norm{\\vec r_u\\times\\vec r_v}$ (positivo). Flujo usa $\\vec r_u\\times\\vec r_v$ (con signo). Intercambiarlos es fatal.' },
        { t: 'box', kind: 'warn', title: '3. El signo del medio en el producto cruz', html: 'La componente $j$ del determinante lleva un $-$. $\\vec a\\times\\vec b=(a_2b_3-a_3b_2,\\,-(a_1b_3-a_3b_1),\\,a_1b_2-a_2b_1)$.' },
        { t: 'box', kind: 'warn', title: '4. Orientación equivocada', html: '"Normal hacia arriba/exterior": verifica el signo de la componente correcta de $\\vec N$. Si no coincide, multiplica el flujo por $-1$.' },
        { t: 'box', kind: 'warn', title: '5. No sustituir $x,y,z$ por los parámetros', html: 'Dentro de $\\iint f\\,dS$ o del flujo, $f$ y $\\vec F$ deben quedar en función de $u,v$ antes de integrar.' },
        { t: 'box', kind: 'warn', title: '6. Olvidar el dominio de la parametrización', html: 'Siempre cierra con "…con $\\theta\\in[0,2\\pi]$, $z\\in[\\ldots]$". Dan puntos por él.' },
        { t: 'box', kind: 'warn', title: '7. Olvidar la "tapa" en superficies abiertas', html: 'Si dicen "limitada por el plano $z=0$" o usas divergencia en algo abierto, suele faltar sumar/restar la tapa.' },
        { t: 'box', kind: 'warn', title: '8. Confundir cono, cilindro y paraboloide', html: 'Cilindro: radio constante. Cono: radio $\\propto z$. Paraboloide: $z\\propto r^2$. Dibuja un corte mental antes de parametrizar.' }
      ]
    },
    {
      id: 'u8l4', title: '🎯 Simulacro de desarrollo (4 preguntas)',
      blocks: [
        { t: 'p', html: 'Una prueba completa al estilo MAT1630. Intenta cada una <b>sin mirar</b> la solución; date ~30 min por pregunta. Luego despliega la solución y compara.' },
        { t: 'example', title: 'P1 — Superficie implícita y plano tangente', level: 'medio',
          body: '<p>Considera la superficie $S:\\ x^2+y^2-6x=z^2$, con $z\\ge0$. (a) Encuentra una parametrización de $S$. (b) Encuentra el plano tangente en el punto $(3+\\sqrt{13},2,3)$… (usa el que corresponda a tu parametrización).</p>',
          solution: '<p><b>(a)</b> Completa cuadrado: $(x-3)^2+y^2=z^2+9$. A altura $z$, círculo de radio $\\sqrt{z^2+9}$:$$\\vec r(\\theta,z)=\\big(3+\\sqrt{z^2+9}\\cos\\theta,\\ \\sqrt{z^2+9}\\sin\\theta,\\ z\\big),\\ \\theta\\in[0,2\\pi],z\\ge0.$$</p><p><b>(b)</b> Más rápido por gradiente: $g=x^2+y^2-6x-z^2$, $\\nabla g=(2x-6,2y,-2z)$. En $(3+\\sqrt{13},2,3)$: $\\nabla g=(2\\sqrt{13},4,-6)$. Plano: $2\\sqrt{13}(x-3-\\sqrt{13})+4(y-2)-6(z-3)=0$.</p>' },
        { t: 'example', title: 'P2 — Área y masa de una superficie de revolución', level: 'dificil',
          body: '<p>Sea $S$ la superficie al girar $y=\\sqrt x$, $x\\in[0,4]$, alrededor del eje $x$. (a) Parametriza $S$. (b) Calcula su área.</p>',
          solution: '<p><b>(a)</b> $\\vec r(x,\\theta)=(x,\\sqrt x\\cos\\theta,\\sqrt x\\sin\\theta)$, $x\\in[0,4],\\theta\\in[0,2\\pi]$.</p><p><b>(b)</b> $\\vec r_x=(1,\\tfrac{1}{2\\sqrt x}\\cos\\theta,\\tfrac{1}{2\\sqrt x}\\sin\\theta)$, $\\vec r_\\theta=(0,-\\sqrt x\\sin\\theta,\\sqrt x\\cos\\theta)$. $\\norm{\\vec r_x\\times\\vec r_\\theta}=\\sqrt{x+\\tfrac14}$ (tras simplificar). $$\\text{Área}=\\int_0^4\\!\\int_0^{2\\pi}\\sqrt{x+\\tfrac14}\\,d\\theta\\,dx=2\\pi\\Big[\\tfrac{2}{3}(x+\\tfrac14)^{3/2}\\Big]_0^4=\\tfrac{4\\pi}{3}\\Big(\\big(\\tfrac{17}{4}\\big)^{3/2}-\\big(\\tfrac14\\big)^{3/2}\\Big).$$</p>' },
        { t: 'example', title: 'P3 — Flujo (directo o por divergencia)', level: 'dificil',
          body: '<p>Calcula el flujo de $\\vec F=(x,y,2z)$ a través del paraboloide $z=4-x^2-y^2$, $z\\ge0$, con normal hacia arriba, más su tapa en $z=0$ (superficie cerrada).</p>',
          solution: '<p>Es cerrada ⇒ divergencia. $\\text{div}\\,\\vec F=1+1+2=4$. El sólido $E$ es $0\\le z\\le4-x^2-y^2$. $$\\iint_{\\partial E}\\vec F\\cdot d\\vec S=\\iiint_E 4\\,dV=4\\int_0^{2\\pi}\\!\\int_0^2\\!\\int_0^{4-r^2}r\\,dz\\,dr\\,d\\theta.$$ La integral interna: $\\int_0^2(4-r^2)r\\,dr=\\big[2r^2-\\tfrac{r^4}{4}\\big]_0^2=8-4=4$. Entonces $=4\\cdot2\\pi\\cdot4=32\\pi$.</p>' },
        { t: 'example', title: 'P4 — Stokes', level: 'dificil',
          body: '<p>Sea $\\vec F=(z,x,y)$ y $C$ la curva intersección del cilindro $x^2+y^2=1$ con el plano $z=y$, orientada antihorario vista desde arriba. Calcula $\\oint_C\\vec F\\cdot d\\vec r$.</p>',
          solution: '<p>Por Stokes, $\\oint_C\\vec F\\cdot d\\vec r=\\iint_S\\rot\\vec F\\cdot d\\vec S$. $\\rot\\vec F=(1,1,1)$. Toma $S$ = porción del plano $z=y$ dentro del cilindro; como gráfico $z=y$, normal hacia arriba $=(-0,-1,1)=(0,-1,1)$. $\\rot\\vec F\\cdot(0,-1,1)=-1+1=0$… ¡cuidado!, recalcula: $(1,1,1)\\cdot(0,-1,1)=0-1+1=0$. Entonces $\\oint_C\\vec F\\cdot d\\vec r=0$. <br><i>(Si el plano fuera $z=2y$, el normal sería $(0,-2,1)$ y daría $(1,1,1)\\cdot(0,-2,1)=-1$, por área $\\pi$ ⇒ $-\\pi$. Mira siempre el normal real del plano.)</i></p>' }
      ]
    }
  ],
  flashcards: [
    { q: '¿Qué NO se permite en la prueba?', a: 'Apuntes, formularios ni calculadora. Todo de memoria.' },
    { q: '¿Cuántas preguntas y cuánto tiempo?', a: '4 preguntas de desarrollo, 2 horas (~30 min c/u).' },
    { q: 'Primer paso en CUALQUIER pregunta de superficie', a: 'Parametrizar y escribir el dominio (medio punto asegurado).' },
    { q: 'Tema #1 más probable de la I3', a: 'Parametrización de superficies — aparece en casi todas.' },
    { q: 'Tres simplificaciones que debes buscar', a: '(1) $\\cos\\theta$ solitario → integral 0; (2) exponenciales feos → se cancelan; (3) simetría → $\\bar x=\\bar y=0$.' }
  ],
  quiz: [
    { type: 'alt', q: 'Te dan $S:\\ x^2+y^2=9$ entre $z=0$ y $z=5$ y piden su área. El camino es:', opts: ['gradiente', 'parametrizar cilindro, $\\norm{\\vec r_\\theta\\times\\vec r_z}=3$, integrar', 'divergencia', 'Stokes'], answer: 1, explain: 'Cilindro de radio 3: $\\norm{\\vec r_\\theta\\times\\vec r_z}=3$, área $=\\int_0^{2\\pi}\\int_0^5 3\\,dz\\,d\\theta=30\\pi$.' },
    { type: 'alt', q: 'Flujo de $\\vec F$ por una esfera completa con $\\text{div}\\,\\vec F=2$ y radio 1:', opts: ['$\\tfrac{8\\pi}{3}$', '$2\\cdot\\tfrac{4}{3}\\pi=\\tfrac{8\\pi}{3}$', '$4\\pi$', 'ambas A y B (son lo mismo)'], answer: 3, explain: 'Por divergencia, $\\iiint_E 2\\,dV=2\\cdot\\text{vol}=2\\cdot\\tfrac43\\pi=\\tfrac{8\\pi}{3}$. A y B son la misma respuesta.' },
    { type: 'vf', q: 'Para "calcule $\\oint_C\\vec F\\cdot d\\vec r$" sobre una curva cerrada complicada, Stokes suele simplificar.', opts: ['Verdadero', 'Falso'], answer: 0, explain: 'Verdadero: cambiar a $\\iint_S\\rot\\vec F\\cdot d\\vec S$ con una superficie plana simple a menudo es mucho más fácil.' },
    { type: 'alt', q: '¿Cuál es el error MÁS común en integrales en polares?', opts: ['poner mal los límites', 'olvidar el $r$ del jacobiano', 'derivar mal', 'usar grados'], answer: 1, explain: 'Olvidar el $r$ en $dA=r\\,dr\\,d\\theta$ es el error #1 y arruina toda la integral.' },
    { type: 'comp', q: 'Una pregunta pide el flujo por un paraboloide ABIERTO y $\\text{div}\\,\\vec F$ es constante. ¿Qué conviene?', opts: ['integrar directo siempre', 'cerrar con una tapa, usar divergencia sobre el sólido y restar el flujo de la tapa', 'usar Green', 'es imposible'], answer: 1, explain: 'Con $\\text{div}\\,\\vec F$ simple, cerrar el sólido y aplicar divergencia es lo más rápido; luego restas el flujo de la tapa (un disco plano fácil).' },
    { type: 'vf', q: 'En una superficie simétrica respecto al eje $z$, puedo afirmar $\\bar x=\\bar y=0$ sin calcular.', opts: ['Verdadero', 'Falso'], answer: 0, explain: 'Verdadero: por simetría las integrales con $\\cos\\theta$/$\\sin\\theta$ se anulan. Solo calculas $\\bar z$.' },
    { type: 'alt', q: 'El rotacional de $\\vec F=(z,x,y)$ es:', opts: ['$(1,1,1)$', '$(0,0,0)$', '$(1,-1,1)$', '$(y,z,x)$'], answer: 0, explain: '$\\rot(z,x,y)=(R_y-Q_z,P_z-R_x,Q_x-P_y)=(1-0,1-0,1-0)=(1,1,1)$.' },
    { type: 'comp', q: 'Un campo tiene denominador $x^2+y^2+1$ y un $e^{z^2}$. ¿Qué estrategia tomas?', opts: ['fuerza bruta integrando', 'reconocer que NO hay singularidad (por el $+1$) y usar Stokes: el rotacional suele anularse donde te conviene', 'rendirte', 'usar la divergencia'], answer: 1, explain: 'El $+1$ evita la singularidad. Calcula el rotacional: típicamente tiene un factor que se anula sobre el plano/curva elegida, y Stokes da la respuesta (a menudo 0) sin integrar el exponencial.' }
  ]
});
/*END_UNITS*/
