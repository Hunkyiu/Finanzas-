# Handoff: Finanzas — App móvil de gastos, ingresos y salud financiera

## Overview
Diseño de una app móvil (iOS-first) para registrar gastos e ingresos, ver la salud financiera del mes (balance ingresos vs gastos), organizar gastos por categorías, y administrar bancos/tarjetas de crédito con su deuda, límite, fecha de corte y pago mínimo. Idioma: español (MX). Moneda: MXN. Tema: oscuro.

## About the Design Files
Los archivos de este paquete son **referencias de diseño creadas en HTML** — prototipos que muestran la apariencia y el comportamiento esperado, NO código de producción para copiar directamente. La tarea es **recrear estos diseños en el entorno del codebase destino** (React Native, Flutter, SwiftUI, etc.) usando sus patrones y librerías. Si aún no existe codebase, elige el framework más apropiado (para móvil real: React Native/Expo o Flutter; para web móvil: React) e implementa ahí.

- `Finanzas App v2.dc.html` — **diseño final** (usar este).
- `Finanzas App.dc.html` — versión 1, solo referencia histórica.
- `nocturne.css` — hoja de tokens y clases del design system Nocturne (fuente de verdad de colores/tipografía/espaciado).
- `ios-frame.jsx` — solo el marco de teléfono del prototipo; no se implementa.

El HTML del prototipo usa un runtime propio de plantillas (`sc-if`, `sc-for`, `{{ }}`); léelo como especificación de estructura + estilos inline, no como sintaxis a portar.

## Fidelity
**High-fidelity (hifi).** Colores, tipografía, espaciado, copy e interacciones son finales. Recrear pixel-perfect con las convenciones del framework destino.

## Design Tokens (Nocturne)
Tomados de `nocturne.css` — usar como variables/tema:

- Fondo: `#161826` (bg), superficie: `#232532`, texto: `#e9e9ed`
- Acento único (blurple): `#9184d9`; ramp acento: 100 `#f5f4ff`, 200 `#e7e5fe`, 300 `#d2cefd`, 400 `#b5abfc`, 500 `#968ae0`, 600 `#796cbf`, 700 `#5d5294`, 800 `#423a6a`, 900 `#2b2741`
- Ramp neutral: 100 `#f3f5fe` … 300 `#cfd3e5`, 400 `#b2b6ca`, 500 `#9397ab`, 600 `#75798c`, 700 `#595d6c`, 800 `#3f424d`, 900 `#292b31`
- Divisor: `rgba(233,233,237,.16)`
- Tipografía: **Inter** (400/500/600). Headings peso 500, letter-spacing −0.015em. Nunca bold >500 en títulos.
- Radios: 4 / 8 / 14 px. Sombras: `--shadow-sm/md/lg` de `nocturne.css`.
- Iconos: **Phosphor** (regular; fill para estado activo en la nav).
- Firma visual: reglas horizontales que se **desvanecen en los extremos** (gradiente transparente→divisor a 48px por lado); acento como línea y glow, nunca como relleno grande; botones primarios **outline** de acento, no rellenos.

Fondo de pantalla: `radial-gradient(120% 60% at 50% -10%, #292b31 0%, #161826 55%)`.

## Screens / Views

### 1. Onboarding (3 pasos)
- Numeral fantasma gigante "01/02/03": Inter 500, 150px, color acento-900, arriba-izquierda, detrás del contenido.
- Icono Phosphor 44px en acento con `drop-shadow(0 0 14px acento 55%)`; debajo, marca de 44×2px en acento con glow; título 30px; cuerpo 15px/1.6 neutral-400, max-width 280px.
- Pasos: (1) ph-pencil-simple-line "Registra cada peso"; (2) ph-squares-four "Organiza por categoría y banco"; (3) ph-pulse "Cuida tu salud financiera".
- Abajo: dots de progreso (activo 22×5px acento, inactivos 6×5px neutral-700, transición .35s) + botón outline "Continuar"/"Empezar →". "Saltar" arriba-derecha.

### 2. Inicio (salud financiera)
- Kicker: marca 16×2px acento + "AGOSTO 2026" (uppercase, 13px, neutral-500). Botón ojo (ph-eye/ph-eye-slash) alterna **modo oculto**: todos los montos se muestran como `$••••`.
- "Balance del mes" (13px neutral-400) y monto gigante: Inter 500, 52px, ls −0.03em, ej. `+$9,160.00`.
- Tres stats con borde izquierdo de 2px (Ingresos: borde acento y monto acento-300; Gastos y Ahorro: borde neutral-700): label 11px neutral-500 + valor 16px/500.
- **Gráfica de flujo acumulado**: línea SVG (stroke acento 2px, glow `drop-shadow(0 0 6px)`) con animación de trazo (stroke-dasharray, 1.6s), área con gradiente acento 22%→0, punto final pulsante (r 3.5). Leyenda: "1 ago / Flujo acumulado / hoy" 10.5px neutral-600.
- Fila de deuda (entre dos reglas desvanecidas): ph-credit-card acento + "Deuda en 6 tarjetas · $34,840.00" → navega a Bancos.
- "Recientes" (4 movimientos) con entrada escalonada (60ms por fila): icono de categoría 19px, nombre 14px/500, sub "Categoría · Banco" 11.5px neutral-500, monto a la derecha (ingresos con `+` en acento-300). Cada fila termina en regla desvanecida. "Ver todo" → Movimientos.

### 3. Movimientos
- Título 22px. Control segmentado (borde divisor, radio 8px): **Todos / Gastos / Ingresos**; opción activa con texto acento e inset ring 1px acento.
- **Línea de tiempo**: columna izquierda con día ("VIE / 15") 10.5px uppercase; riel vertical de 1px (gradiente que se desvanece arriba/abajo) con punto acento con glow por grupo; filas de movimientos a la derecha (mismo formato que Recientes).
- Grupos: Hoy (15), Ayer (14), 12 ago.

### 4. Categorías
- Subtítulo "Gasto de agosto · $19,340.00".
- **Barra apilada proporcional** 10px (gap 2px, radio 5px): segmentos en ramp de acento 400→900 por categoría, animación scaleX escalonada (70ms).
- Lista: swatch 10px del color del segmento + icono + nombre + "N movimientos"; derecha monto y % del gasto. Reglas desvanecidas entre filas.
- Datos: Comida $5,840 (24 movs), Hogar $6,200 (3), Ocio $2,821 (9), Transporte $2,310 (18), Suscripciones $1,189 (6), Salud $980 (4).

### 5. Bancos y tarjetas
- Subtítulo: "Debes $34,840.00 en 6 tarjetas".
- **Carrusel horizontal snap** de tarjetas 236×142px, radio 14px, fondo `linear-gradient(140deg, surface, bg)`, borde divisor; la **seleccionada**: borde acento + glow `0 0 20px acento 22%`. Contenido: nombre banco 13.5px/600, icono contactless, "Deuda" + monto 20px/500, barra de uso 3px (acento) y "N% usado · ·· 1234".
- Tarjetas: Nu $8,420/límite $25,000/corte 12 sep/mín $420/···4821 · BBVA $15,300/$40,000/28 ago/$765/0937 · Santander $6,780/$30,000/20 ago/$340/5514 · Rappi $2,150/$12,000/5 sep/$110/2260 · Plata $1,240/$15,000/8 sep/$65/7703 · DiDi $950/$10,000/15 sep/$50/1198.
- Panel de detalle (cambia con la tarjeta elegida): Límite / Corte / Pago mínimo + botón outline "Registrar pago" → al pagar: deuda −= pago mínimo, botón pasa a "Pagado" y aparece "✓ Pago registrado" (acento-300, popIn).
- Sección "Débito": BBVA Débito $12,300.00, Nu Débito $4,150.00 (montos en acento-300).

### 6. Presupuestos
- "$19,340.00 usado de $22,200.00" + barra global 8px acento con glow.
- Por categoría: icono + nombre + tag outline "Excedido" si aplica + "$gastado / $presupuesto"; barra 5px (acento-600; acento-300 si excedido, cap 100%); nota "Te quedan $X" / "Te pasaste por $X". Ocio está excedido ($2,821 de $2,500).

### 7. Hoja de registro (+)
- Bottom sheet sobre backdrop difuminado (blur 3px, neutral-900 60%); handle 36×4px; animación de entrada desde abajo (.4s `cubic-bezier(.32,.72,.24,1)`).
- Segmentado **Gasto / Ingreso** → cambia label del botón Guardar.
- Monto centrado 38px con **caret parpadeante** (2×30px acento, blink 1.1s). Placeholder `$0` en neutral-600.
- Chips scroll horizontal (sin scrollbar): categorías (con icono) y bancos (Nu, BBVA, Santander, Rappi, Plata, DiDi, Efectivo); seleccionado: borde+texto acento y fondo acento 10%.
- Teclado propio 3×4 (1-9, ., 0, ⌫), teclas 48px, hover texto 7%, active 14%.
- "Guardar gasto/ingreso" (outline, full width, 48px): valida monto >0, inserta el movimiento en "Hoy", actualiza totales/balance/categorías, cierra la hoja y navega a Movimientos.

### Navegación (mínima, por gestos)
- Píldora flotante inferior centrada: fondo surface 86% + blur 14px, sombra md. 5 iconos 46×46px: house, list-bullets, tag, credit-card, chart-pie-slice; activo: variante **fill** en acento + dot de 4px debajo; inactivo neutral-400.
- Botón **+** separado: círculo 54px, borde acento, glow suave, active scale .92. Se oculta la nav durante onboarding y con la hoja abierta.

## Interactions & Behavior
- Cambio de pantalla: fadeUp 380ms `cubic-bezier(.2,.7,.2,1)` (opacity 0→1, translateY 16→0).
- Entradas de listas: popIn 450ms escalonado 60–70ms por índice.
- Barras: scaleX desde 0, 900ms–1s, transform-origin left.
- Gráfica: dibujo de trazo 1.6s + punto pulsante 2s infinito.
- Hovers/press: tints del ramp (nunca azul por defecto); focus visible: outline 2px acento.
- Hit targets ≥44px en todos los controles.

## State Management
- `screen`: onboard | inicio | movs | cats | bancos | presup
- `obStep` (0–2), `oculto` (privacidad de montos), `filter` (Todos/Gastos/Ingresos)
- `sheetOpen`, `tipo` (gasto/ingreso), `amt` (string del teclado), `cat`, `bank`
- `selBank` (tarjeta activa del carrusel), `paid` (map banco→bool)
- `transactions[]` {nombre, categoría, banco, monto±, fecha}; totales derivados (ingresos, gastos, balance, ahorro %, gasto por categoría, deuda total).
- Formato moneda: `es-MX`, 2 decimales, negativo `−$`, ingresos con `+`.

## Assets
- Fuente: Inter (Google Fonts).
- Iconos: Phosphor Icons (regular + fill).
- Sin imágenes propias.

## Screenshots
En `screenshots/`: 01-onboarding, 02-inicio, 03-movimientos, 04-categorias, 05-bancos, 06-presupuestos, 07-registro-sheet.

## Files
- `Finanzas App v2.dc.html` — diseño final de referencia
- `Finanzas App.dc.html` — v1 (histórico)
- `nocturne.css` — tokens y clases del design system
- `ios-frame.jsx` — marco de dispositivo del prototipo (no implementar)
