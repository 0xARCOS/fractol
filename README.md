# Fract-ol — 42 Madrid

Visualizador interactivo de fractales desarrollado con **MiniLibX** para el cursus de la escuela 42, con una
versión web 3D (WebGL) como extensión.

![C](https://img.shields.io/badge/C-00599C?style=for-the-badge&logo=c&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)
![42](https://img.shields.io/badge/42-000000?style=for-the-badge&logo=42&logoColor=white)

---

## Míralo funcionando

`docs/index.html` es una página interactiva que se abre con doble clic, sin instalar nada:

1. **Un redondeo:** dos números casi iguales y el momento en que sus caminos se separan.
2. **La mariposa:** el atractor de Lorenz, que se puede girar y modificar.
3. **Mandelbrot:** zoom al borde, con el aumento a la vista.
4. **Julia:** se arrastra un número y cambia todo el dibujo.

Los cálculos y los colores son los de `mandatory/src`, compilados a WebAssembly. La prueba compara cada píxel de
las tres ventanas con lo que dibuja el programa en C.

```bash
node showcase/build.mjs   # genera docs/index.html (necesita clang y lld)
node showcase/test.mjs    # compara los píxeles (necesita también cc)
```

La rama `linkedin` es solo para presentar el proyecto. La página y la carpeta `showcase/` están hechas con ayuda de
IA y no forman parte de lo entregado en 42. El código en C de esta rama es el de la versión con Lorenz como bonus.

---

## Fractales soportados

| Fractal | Descripción |
|---------|-------------|
| **Mandelbrot** | Conjunto clásico iterado z = z² + c |
| **Julia** | Variante paramétrica con c fijo, explorable dinámicamente |
| **Lorenz** | Atractor caótico de Lorenz (sistema de ecuaciones diferenciales) |

---

## Requisitos del sistema

- Sistema operativo: **Linux** (requiere X11)
- `gcc` y `make`
- Librerías X11: `libx11-dev`, `libxext-dev`
- `git`

Instalar dependencias en Ubuntu/Debian:

```bash
sudo apt-get install gcc make libx11-dev libxext-dev git
```

---

## Compilación paso a paso

### 1. Clonar el repositorio

```bash
git clone https://github.com/0xARCOS/fractol.git
cd fractol
```

### 2. Clonar MiniLibX (obligatorio)

MiniLibX debe quedar en `fractol/minilibx-linux`, **no dentro de `mandatory/`**.
Ejecuta esto desde la raíz del repositorio (donde está este README):

```bash
# Asegúrate de estar en fractol/, no en mandatory/
pwd   # debe mostrar .../fractol

git clone https://github.com/42Paris/minilibx-linux.git minilibx-linux
```

Estructura esperada tras este paso:

```
fractol/
├── mandatory/        ← código fuente
├── minilibx-linux/   ← librería gráfica (clonar aquí)
└── ...
```

### 3. Compilar

```bash
cd mandatory
make
```

El binario `fractol` se genera dentro de `mandatory/`.

### 4. Limpiar objetos / recompilar

```bash
make clean      # elimina archivos .o
make fclean     # elimina .o y el binario
make re         # limpia y recompila desde cero
```

---

## Uso

```bash
./fractol mandelbrot              # Conjunto de Mandelbrot
./fractol julia                   # Conjunto de Julia (c = -0.7 + 0.27015i por defecto)
./fractol julia <c_real> <c_imag> # Julia con parámetro c personalizado (valores en [-2, 2])
./fractol lorenz                  # Atractor de Lorenz
```

**Ejemplos:**

```bash
./fractol julia 0.285 0.01
./fractol julia -0.4 0.6
```

---

## Controles interactivos

| Tecla / Acción | Efecto |
|----------------|--------|
| Rueda del ratón | Zoom centrado en el cursor |
| Teclas de dirección | Desplazar la vista (o modificar c en Julia) |
| `C` | Cambiar esquema de colores |
| `R` | Resetear vista a posición inicial |
| `ESC` | Salir |

**Controles exclusivos del Atractor de Lorenz:**

| Tecla | Efecto |
|-------|--------|
| `W` / `S` | Aumentar / reducir σ (sigma) |
| `A` / `D` | Aumentar / reducir ρ (rho) |
| `Q` / `E` | Aumentar / reducir β (beta) |
| `+` / `-` | Aumentar / reducir velocidad de simulación |

---

## Estructura del proyecto

```
fractol/
├── mandatory/
│   ├── Makefile
│   ├── includes/
│   │   └── fract-ol.h          # Estructuras, defines y prototipos
│   ├── src/
│   │   ├── main.c              # Punto de entrada y parsing
│   │   ├── init.c              # Inicialización de MLX y parámetros
│   │   ├── render.c            # Pipeline de renderizado y colores
│   │   ├── hooks.c             # Gestión de eventos (teclado, ratón)
│   │   ├── input.c             # Validación de argumentos
│   │   ├── mandelbrot.c        # Algoritmo del conjunto de Mandelbrot
│   │   ├── julia.c             # Algoritmo del conjunto de Julia
│   │   └── lorenz.c            # Atractor de Lorenz
│   └── exercises/              # Ejercicios de aprendizaje con MiniLibX
├── docs/
│   ├── INSTALL.md
│   └── MiniLibX_GuiaCompleta.md
├── img/                        # Capturas de pantalla
└── web/
    ├── README.md
    └── mobile-fractal-3d/      # Versión web 3D (PWA)
        ├── public/             # index.html, app-lite.js, style.css, sw.js, manifest.json
        ├── test/test.js        # Comprobaciones de estructura y configuración
        ├── package.json
        └── netlify.toml
```

---

## Capturas de pantalla

### Atractor de Lorenz

| Vista 1 | Vista 2 |
|---------|---------|
| ![Lorenz 1](img/Screenshot%20from%202025-03-28%2002-19-26.png) | ![Lorenz 2](img/Screenshot%20from%202025-03-20%2000-36-21.png) |

### Conjunto de Julia

| Zoom central | Reverse |
|-------------|---------|
| ![Julia 1](img/Screenshot%20from%202025-03-24%2006-13-12.png) | ![Julia 2](img/Screenshot%20from%202025-03-24%2007-00-57.png) |

### Conjunto de Mandelbrot

| Vista principal | Reverse |
|----------------|---------|
| ![Mandelbrot 1](img/Screenshot%20from%202025-03-20%2005-07-50.png) | ![Mandelbrot 2](img/Screenshot%20from%202025-03-28%2004-05-28.png) |

---

## Versión web: Fractal Dimension

En `web/mobile-fractal-3d/` hay una aplicación web estática que renderiza fractales 3D en tiempo real con
WebGL y shaders GLSL, sin dependencias (`public/app-lite.js`). Está pensada para móvil y funciona como PWA
(manifest y service worker).

- 11 fractales: Mandelbulb, Mandelbrot 3D, Julia 3D, Sierpinski, Menger, octaedro, Mandelbox, Apollonian,
  Kleinian, nudo toroidal y un modo psicodélico.
- 6 paletas de color (Rainbow, Galaxy, Fire, Ocean, Neon, Sunset).
- Rotación con arrastre táctil o de ratón, zoom con la rueda, rotación automática, control de velocidad,
  pantalla completa y contador de FPS.

```bash
cd web/mobile-fractal-3d
npm run dev     # sirve public/ en http://localhost:8080 (usa python3 -m http.server)
npm test        # node test/test.js (dos comprobaciones aún esperan Three.js)
```

`web/netlify.toml` y `web/mobile-fractal-3d/netlify.toml` están preparados para desplegar `public/` en Netlify
sin paso de compilación.

---

## Ejercicios de aprendizaje con MiniLibX

| Nº | Archivo | Descripción |
|----|---------|-------------|
| 1 | [Ex_1.c](mandatory/exercises/Ex_1.c) | Inicialización y creación de ventana |
| 2 | [Ex_2.c](mandatory/exercises/Ex_2.c) | Captura de ESC para cerrar ventana |
| 3 | [Ex_3.c](mandatory/exercises/Ex_3.c) | Dibujo de píxeles con buffer de imagen |
| 4 | [Ex_4.c](mandatory/exercises/Ex_4.c) | Uso directo de `mlx_pixel_put()` |
| 5 | [Ex_5.c](mandatory/exercises/Ex_5.c) | Líneas con algoritmo de Bresenham |
| 6 | [Ex_6.c](mandatory/exercises/Ex_6.c) | Degradado de color horizontal |
| 7 | [Ex_7.c](mandatory/exercises/Ex_7.c) | Movimiento de cuadrado con teclas |
| 8 | [Ex_8.c](mandatory/exercises/Ex_8.c) | Animación de rebote automático |

---

## Autor

Ariel Arcos — [@0xARCOS](https://github.com/0xARCOS) · [perfil de la intra](https://profile.intra.42.fr/users/aarcos) — 42 Madrid
