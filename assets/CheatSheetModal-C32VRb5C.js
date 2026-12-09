import{r as u,j as e}from"./react-vendor-CfDz6BDZ.js";const b={numpy:{id:"numpy",name:"NumPy",title_en:"NumPy: Fast Multidimensional Arrays & Vectorized Math",title_es:"NumPy: Arreglos Multidimensionales Rápidos y Matemática Vectorizada",badge:"v1.26+",icon:"🧮",pdfFilename:"Numpy_Python_Cheat_Sheet.pdf",pdfTitle:"NumPy Basics Cheat Sheet (DataCamp)",pdfPages:1,pdfSize:"650 KB",summary_en:"The core library for scientific computing in Python, providing n-dimensional arrays (ndarray) with C-speed operations.",summary_es:"La biblioteca fundamental para computación científica en Python, que proporciona arreglos n-dimensionales (ndarray) con operaciones a velocidad de C.",sections:[{id:"np-creation",title_en:"Array Creation",title_es:"Creación de Arreglos",items:[{id:"np-create-basic",name:"np.array()",desc_en:"Convert standard Python lists or nested lists into 1D or 2D NumPy ndarrays.",desc_es:"Convierte listas estándar de Python o listas anidadas en ndarrays de NumPy de 1D o 2D.",code:`import numpy as np

# 1D vector
a = np.array([1, 2, 3, 4])
print("1D Array:", a)

# 2D matrix (rows x cols)
b = np.array([[1.5, 2.0, 3.5], [4.0, 5.5, 6.0]])
print("2D Array:\\n", b)`,tags:["array","create","vector","matrix","1d","2d","list"]},{id:"np-create-zeros-ones",name:"np.zeros(), np.ones(), np.full()",desc_en:"Initialize arrays pre-filled with 0, 1, or any constant scalar value.",desc_es:"Inicializa arreglos precargados con 0, 1 o cualquier valor escalar constante.",code:`import numpy as np

zeros = np.zeros((2, 3))       # 2 rows, 3 columns of 0.0
ones = np.ones((3, 2))         # 3 rows, 2 columns of 1.0
sevens = np.full((2, 2), 7)    # 2x2 matrix filled with 7

print("Zeros:\\n", zeros)
print("Sevens:\\n", sevens)`,tags:["zeros","ones","full","initialize","matrix"]},{id:"np-create-sequences",name:"np.arange() & np.linspace()",desc_en:"Generate evenly spaced numbers over intervals by step size (arange) or total point count (linspace).",desc_es:"Genera números espaciados uniformemente en intervalos por tamaño de paso (arange) o conteo total de puntos (linspace).",code:`import numpy as np

# arange(start, stop, step) - step-based
seq = np.arange(10, 26, 5)
print("arange (step=5):", seq)

# linspace(start, stop, num_points) - endpoint inclusive
pts = np.linspace(0, 1, 5)
print("linspace (5 points):", pts)`,tags:["arange","linspace","sequence","range","interval"]},{id:"np-create-identity-random",name:"np.eye() & np.random.random()",desc_en:"Create square identity matrices with diagonal 1s, or fill arrays with uniform random floats in [0.0, 1.0).",desc_es:"Crea matrices identidad cuadradas con 1s en la diagonal, o llena arreglos con flotantes aleatorios uniformes en [0.0, 1.0).",code:`import numpy as np

eye_mat = np.eye(3)                  # 3x3 identity matrix
rand_mat = np.random.random((2, 3))  # 2x3 random floats [0, 1)

print("3x3 Identity Matrix:\\n", eye_mat)
print("2x3 Random Matrix:\\n", rand_mat)`,tags:["eye","identity","random","matrix","diagonal"]}]},{id:"np-inspection",title_en:"Array Inspection & Attributes",title_es:"Inspección de Arreglos y Atributos",items:[{id:"np-inspect-attrs",name:".shape, .ndim, .size, .dtype",desc_en:"Query array dimensions, number of axes, total elements count, and underlying memory data type.",desc_es:"Consulta las dimensiones del arreglo, número de ejes, total de elementos y tipo de dato en memoria.",code:`import numpy as np

mat = np.array([[10, 20, 30], [40, 50, 60]], dtype=np.float64)

print("Shape (rows, cols):", mat.shape) # (2, 3)
print("Axes / Dimensions: ", mat.ndim)  # 2
print("Total Elements:    ", mat.size)  # 6
print("Data Type:         ", mat.dtype) # float64`,tags:["shape","ndim","size","dtype","inspect","attributes","type"]},{id:"np-inspect-astype",name:".astype()",desc_en:"Cast array elements to another data type (e.g. float to int, or int to boolean).",desc_es:"Convierte los elementos del arreglo a otro tipo de datos (por ejemplo, float a int, o int a booleano).",code:`import numpy as np

floats = np.array([1.2, 2.7, 3.9])
integers = floats.astype(int)

print("Original floats:", floats)
print("Cast to ints:   ", integers)`,tags:["astype","cast","convert","type","dtype"]}]},{id:"np-arithmetic",title_en:"Vectorized Arithmetic & Universal Functions",title_es:"Aritmética Vectorizada y Funciones Universales",items:[{id:"np-elementwise-ops",name:"Element-wise Operators (+, -, *, /, **)",desc_en:"Execute ultra-fast vectorized arithmetic without writing Python for-loops. Operations apply element by element.",desc_es:"Ejecuta aritmética vectorizada ultrarrápida sin escribir bucles for en Python. Las operaciones se aplican elemento por elemento.",code:`import numpy as np

a = np.array([10, 20, 30, 40])
b = np.array([1, 2, 3, 4])

print("Addition (a + b):      ", a + b)
print("Subtraction (a - b):   ", a - b)
print("Multiplication (a * b):", a * b)
print("Division (a / b):      ", a / b)
print("Exponent (b ** 2):     ", b ** 2)`,tags:["arithmetic","vectorized","add","subtract","multiply","divide","elementwise"]},{id:"np-ufuncs",name:"np.exp(), np.sqrt(), np.sin(), np.log()",desc_en:"Apply mathematical and trigonometric functions simultaneously across all array cells in compiled C speed.",desc_es:"Aplica funciones matemáticas y trigonométricas simultáneamente a todas las celdas del arreglo a velocidad de C.",code:`import numpy as np

angles = np.array([0, np.pi / 2, np.pi])
print("Sine values:       ", np.sin(angles))

values = np.array([1, 4, 9, 16])
print("Square roots:      ", np.sqrt(values))
print("Natural logarithms:", np.log(values))`,tags:["sqrt","sin","cos","exp","log","ufunc","math"]},{id:"np-dot-product",name:"Matrix Multiplication (np.dot() & @)",desc_en:"Compute vector dot products or 2D matrix multiplications using np.dot() or the @ operator.",desc_es:"Calcula productos punto de vectores o multiplicaciones de matrices 2D usando np.dot() o el operador @.",code:`import numpy as np

A = np.array([[1, 2], [3, 4]])
B = np.array([[2, 0], [1, 2]])

# Standard matrix multiplication
result = A @ B
print("Matrix Product (A @ B):\\n", result)

# Vector dot product
v1 = np.array([1, 3])
v2 = np.array([4, -1])
print("Dot Product:", np.dot(v1, v2)) # 1*4 + 3*(-1) = 1`,tags:["dot","matmul","matrix","@","multiply","linear algebra"]}]},{id:"np-indexing",title_en:"Subsetting, Slicing & Boolean Indexing",title_es:"Subconjuntos, Rebanado e Indexación Booleana",items:[{id:"np-slice-2d",name:"2D Slicing: arr[row_slice, col_slice]",desc_en:"Extract subsets of rows and columns using [start:stop:step] slice syntax.",desc_es:"Extrae subconjuntos de filas y columnas utilizando la sintaxis de rebanado [start:stop:step].",code:`import numpy as np

mat = np.array([
    [10, 11, 12, 13],
    [20, 21, 22, 23],
    [30, 31, 32, 33]
])

print("Row 0, Col 2:       ", mat[0, 2])
print("First 2 rows, cols 1-2:\\n", mat[0:2, 1:3])
print("All rows, last col: ", mat[:, -1])`,tags:["slice","indexing","subset","2d","row","column"]},{id:"np-boolean-masking",name:"Boolean Masking: arr[condition]",desc_en:"Filter array values using boolean conditional expressions without manual looping.",desc_es:"Filtra valores del arreglo mediante expresiones condicionales booleanas sin bucles manuales.",code:`import numpy as np

data = np.array([12, 45, 68, 23, 89, 5, 99])

# Create a boolean mask where condition is True
mask = data > 40
print("Mask:          ", mask)
print("Filtered items:", data[mask])`,tags:["boolean","mask","filter","conditional","indexing"]}]},{id:"np-aggregations",title_en:"Aggregates & Summary Statistics",title_es:"Agregaciones y Estadísticas de Resumen",items:[{id:"np-agg-basic",name:".sum(), .mean(), .std(), .min(), .max()",desc_en:"Compute descriptive statistics across the entire array or along a designated axis (axis=0 for columns, axis=1 for rows).",desc_es:"Calcula estadísticas descriptivas sobre todo el arreglo o a lo largo de un eje específico (axis=0 columnas, axis=1 filas).",code:`import numpy as np

grid = np.array([[10, 20], [30, 40]])

print("Overall Sum: ", grid.sum())
print("Column Means (axis=0):", grid.mean(axis=0)) # [20., 30.]
print("Row Maxima   (axis=1):", grid.max(axis=1))  # [20, 40]
print("Std Deviation:        ", np.std(grid))`,tags:["sum","mean","std","min","max","axis","aggregate","stats"]},{id:"np-reshape-transpose",name:".reshape(), .T, .ravel()",desc_en:"Change the dimensions of an array without changing its data elements.",desc_es:"Cambia las dimensiones de un arreglo sin modificar sus elementos de datos.",code:`import numpy as np

orig = np.arange(1, 7) # [1, 2, 3, 4, 5, 6]
reshaped = orig.reshape((2, 3))
print("Reshaped 2x3:\\n", reshaped)
print("Transposed (.T):\\n", reshaped.T)
print("Flattened (.ravel()):", reshaped.ravel())`,tags:["reshape","transpose","ravel","flatten","dimension"]}]},{id:"np-manipulation-copying",title_en:"Stacking, Concatenating & Array Copying",title_es:"Apilamiento, Concatenación y Copias de Arreglos",items:[{id:"np-stack-concat",name:"np.vstack(), np.hstack() & np.concatenate()",desc_en:"Stack arrays vertically (row-wise) or horizontally (column-wise) to assemble larger datasets.",desc_es:"Apila arreglos verticalmente (por filas) u horizontalmente (por columnas) para ensamblar conjuntos de datos mayores.",code:`import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# Vertical stack (rows on top of rows)
v_stacked = np.vstack((a, b))
print("Vertical Stack (vstack):\\n", v_stacked)

# Horizontal stack (columns side by side)
h_stacked = np.hstack((a, b))
print("Horizontal Stack (hstack):", h_stacked)

# Concatenate along axis 0
concat_res = np.concatenate((a, b), axis=0)
print("Concatenate axis=0:", concat_res)`,tags:["vstack","hstack","concatenate","stack","combine","append"]},{id:"np-view-vs-copy",name:"Shallow View (.view()) vs Deep Copy (.copy())",desc_en:"A view creates a new array object looking at the identical memory buffer (modifying one changes both). A copy duplicates memory safely.",desc_es:"Una vista crea un nuevo objeto que apunta al mismo búfer de memoria (modificar uno cambia ambos). Una copia duplica la memoria de forma segura.",code:`import numpy as np

original = np.array([10, 20, 30])

# Shallow view (shares RAM)
view_arr = original.view()
# Deep copy (independent RAM)
copy_arr = original.copy()

original[0] = 999
print("Original modified:", original)
print("View changed! -> ", view_arr)  # 999, 20, 30
print("Copy untouched ->", copy_arr)  # 10, 20, 30`,tags:["copy","view","memory","ram","shallow","deep","safety"]}]}]},matplotlib:{id:"matplotlib",name:"Matplotlib",title_en:"Matplotlib 3.10: Data Visualization & Figure Anatomy",title_es:"Matplotlib 3.10: Visualización de Datos y Anatomía de Figuras",badge:"v3.10+",icon:"📈",pdfFilename:"cheatsheets_matplotlib.pdf",pdfTitle:"Matplotlib 3.10 Visual Cheat Sheet (Official 2-Page Guide)",pdfPages:2,pdfSize:"2.85 MB",summary_en:"Comprehensive 2D data plotting library in Python using the modern Object-Oriented (fig, ax) API.",summary_es:"Biblioteca integral de gráficos 2D en Python mediante la moderna API orientada a objetos (fig, ax).",sections:[{id:"mpl-anatomy",title_en:"Figure Anatomy & Object-Oriented Quick Start",title_es:"Anatomía de la Figura e Inicio Rápido Orientado a Objetos",items:[{id:"mpl-quickstart",name:"fig, ax = plt.subplots()",desc_en:"The recommended object-oriented starting pattern. Creates a Figure container and an Axes plotting canvas.",desc_es:"El patrón inicial orientado a objetos recomendado. Crea un contenedor Figure y un lienzo de trazado Axes.",code:`import matplotlib.pyplot as plt
import numpy as np

# 1. Create Figure and Axes
fig, ax = plt.subplots(figsize=(6, 4))

# 2. Prepare Data
x = np.linspace(0, 10, 100)
y = np.sin(x)

# 3. Plot on the Axes
ax.plot(x, y, color='teal', linewidth=2, label='sin(x)')

# 4. Decorate & Label
ax.set_title("Sine Wave Oscillation", fontsize=12)
ax.set_xlabel("Time (seconds)")
ax.set_ylabel("Amplitude")
ax.grid(True, linestyle='--', alpha=0.6)
ax.legend()

plt.show()`,tags:["figure","axes","subplots","quickstart","oo","canvas"]},{id:"mpl-anatomy-explanation",name:"Anatomy: Figure vs Axes vs Axis",desc_en:"Understanding the 3-tier hierarchy: Figure (whole window/page), Axes (individual plot area with coordinate system), Axis (x/y number lines with ticks).",desc_es:"Comprensión de la jerarquía de 3 niveles: Figure (ventana/página completa), Axes (área de gráfico individual), Axis (líneas de números x/y con marcas).",code:`# Matplotlib Figure Anatomy Reference:
# - Figure: The top-level canvas that holds all elements
# - Axes: The actual plot/chart box (a Figure can hold multiple Axes)
# - Axis: The x-axis and y-axis lines, scales, limits, and tick marks
# - Spines: The four bounding border lines of the plot area
# - Ticks & Tick Labels: Major and minor notch marks and number values`,tags:["anatomy","figure","axes","axis","spines","ticks","theory"]}]},{id:"mpl-plot-types",title_en:"Core Plot Types & Visualizations",title_es:"Tipos Principales de Gráficos y Visualizaciones",items:[{id:"mpl-scatter",name:"Scatter Plot (ax.scatter)",desc_en:"Display individual data points with custom colors, sizes, and transparency to visualize correlations.",desc_es:"Muestra puntos de datos individuales con colores, tamaños y transparencia personalizados para visualizar correlaciones.",code:`import matplotlib.pyplot as plt
import numpy as np

np.random.seed(42)
x = np.random.randn(50)
y = 2 * x + np.random.randn(50)
sizes = np.random.randint(20, 150, 50)

fig, ax = plt.subplots()
scatter = ax.scatter(x, y, s=sizes, c=y, cmap='viridis', alpha=0.75, edgecolors='none')
ax.set_title("Scatter Plot with Color Mapping")
fig.colorbar(scatter, ax=ax, label="Y Intensity")
plt.show()`,tags:["scatter","points","correlation","cmap","viridis","bubble"]},{id:"mpl-bar",name:"Bar Charts (ax.bar & ax.barh)",desc_en:"Compare categorical quantities using vertical (ax.bar) or horizontal (ax.barh) bars.",desc_es:"Compara cantidades categóricas utilizando barras verticales (ax.bar) u horizontales (ax.barh).",code:`import matplotlib.pyplot as plt

categories = ['Module 1', 'Module 2', 'Module 3', 'Module 4', 'Module 5']
scores = [92, 85, 78, 88, 95]

fig, ax = plt.subplots(figsize=(6, 3.5))
bars = ax.bar(categories, scores, color=['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'])
ax.set_ylim(0, 100)
ax.set_ylabel("Average Score (%)")
ax.set_title("Student Mastery by Module")

# Add text labels on top of bars
for bar in bars:
    yval = bar.get_height()
    ax.text(bar.get_x() + bar.get_width()/2, yval + 1.5, f"{yval}%", ha='center', fontsize=9)

plt.tight_layout()
plt.show()`,tags:["bar","categorical","comparison","barh","chart"]},{id:"mpl-hist",name:"Histogram (ax.hist)",desc_en:"Visualize the underlying probability distribution and frequency distribution of continuous numerical data.",desc_es:"Visualiza la distribución de probabilidad subyacente y frecuencia de datos numéricos continuos.",code:`import matplotlib.pyplot as plt
import numpy as np

# Generate normally distributed data (mean=70, std=10)
exam_scores = np.random.normal(70, 10, 200)

fig, ax = plt.subplots()
n, bins, patches = ax.hist(exam_scores, bins=15, color='#6366f1', edgecolor='black', alpha=0.7)
ax.set_title("Exam Score Distribution")
ax.set_xlabel("Score")
ax.set_ylabel("Student Count")
plt.show()`,tags:["hist","histogram","distribution","frequency","bins","normal"]}]},{id:"mpl-layouts-saving",title_en:"Subplot Grids & Figure Export",title_es:"Cuadrículas de Subgráficos y Exportación",items:[{id:"mpl-multi-subplots",name:"Multi-Panel Grids (plt.subplots(nrows, ncols))",desc_en:"Create multi-panel dashboards in a single figure window with 2D subplot indexing.",desc_es:"Crea paneles múltiples en una sola ventana de figura con indexación de subgráficos 2D.",code:`import matplotlib.pyplot as plt
import numpy as np

fig, axs = plt.subplots(2, 2, figsize=(7, 5))
x = np.linspace(0, 5, 50)

axs[0, 0].plot(x, x, color='blue')
axs[0, 0].set_title("Linear")

axs[0, 1].plot(x, x**2, color='green')
axs[0, 1].set_title("Quadratic")

axs[1, 0].plot(x, np.exp(x), color='red')
axs[1, 0].set_title("Exponential")

axs[1, 1].plot(x, np.sin(x), color='purple')
axs[1, 1].set_title("Sine")

plt.tight_layout() # Prevent overlapping titles and axis labels
plt.show()`,tags:["subplots","grid","multi","dashboard","tight_layout"]},{id:"mpl-savefig",name:"Exporting Figures (fig.savefig)",desc_en:"Save vector or high-resolution raster images (PNG, PDF, SVG) with transparent backgrounds.",desc_es:"Guarda imágenes vectoriales o ráster de alta resolución (PNG, PDF, SVG) con fondos transparentes.",code:`import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [4, 5, 6])

# Export high-res PNG or vector PDF
fig.savefig("high_res_plot.png", dpi=300, bbox_inches='tight')
fig.savefig("vector_plot.pdf", bbox_inches='tight')
print("Saved successfully!")`,tags:["savefig","export","save","png","pdf","dpi"]}]},{id:"mpl-scales-rules",title_en:"Scales, Fill Between & Figure Rules",title_es:"Escalas, Relleno y Reglas de Figuras",items:[{id:"mpl-fill-scales",name:"Log Scales & ax.fill_between()",desc_en:"Render logarithmic axes for exponential phenomena and highlight confidence intervals or uncertainty bounds with fill_between.",desc_es:"Renderiza ejes logarítmicos para fenómenos exponenciales y resalta intervalos de confianza o límites de incertidumbre con fill_between.",code:`import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)
y = np.exp(x / 2)
lower = y * 0.8
upper = y * 1.2

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.plot(x, y, color='#2563eb', label='Nominal Growth')
ax.fill_between(x, lower, upper, color='#3b82f6', alpha=0.25, label='±20% Margin')

# Logarithmic y-axis
ax.set_yscale('log')
ax.set_title("Exponential Growth on Logarithmic Scale")
ax.set_xlabel("Time Step")
ax.set_ylabel("Quantity (Log Scale)")
ax.legend()
plt.tight_layout()
plt.show()`,tags:["log","scale","fill_between","uncertainty","interval","band"]},{id:"mpl-ten-rules",name:"Ten Rules for Better Scientific Figures",desc_en:"Core design principles from the official Matplotlib Cheat Sheet authored by scientific visualization experts (Rougier et al.).",desc_es:"Principios clave de diseño de la Hoja de Referencia oficial de Matplotlib desarrollada por expertos en visualización científica (Rougier et al.).",code:`# Ten Simple Rules for Better Scientific Figures:
# 1. Know your audience (tailor complexity to the reader)
# 2. Identify your message (every figure must tell ONE clear story)
# 3. Adapt the figure (match medium: slide, paper, or mobile screen)
# 4. Captions are not optional (explain everything visible)
# 5. Do not trust the defaults (tweak colors, limits, and fonts)
# 6. Use color effectively (accessible colormaps like viridis)
# 7. Do not mislead the reader (honest 0-baselines and proportional scales)
# 8. Avoid "chartjunk" (eliminate distracting 3D effects and heavy borders)
# 9. Message trumps beauty (clarity over artistic decoration)
# 10. Get the right tool (choose plots matched to data types)

print("Visualization mastery guidelines loaded.")`,tags:["rules","theory","best practices","design","chartjunk","principles"]}]}]},scipy:{id:"scipy",name:"SciPy",title_en:"SciPy: Computational Linear Algebra (scipy.linalg)",title_es:"SciPy: Álgebra Lineal Computacional (scipy.linalg)",badge:"v1.12+",icon:"🔬",pdfFilename:"Python_SciPy_Cheat_Sheet_Linear_Algebra.pdf",pdfTitle:"SciPy Linear Algebra Cheat Sheet (DataCamp)",pdfPages:1,pdfSize:"146 KB",summary_en:"The standard Python scientific library for linear algebra, system solvers (Ax = b), matrix decompositions, eigenvalues, and SVD.",summary_es:"La biblioteca científica estándar de Python para álgebra lineal, solucionadores de sistemas (Ax = b), descomposiciones matriciales, autovalores y SVD.",sections:[{id:"sp-matrix-basics",title_en:"Matrix Inversion, Determinants & Norms",title_es:"Inversión de Matrices, Determinantes y Normas",items:[{id:"sp-inv-det",name:"linalg.inv() & linalg.det()",desc_en:"Compute the inverse matrix A⁻¹ such that A · A⁻¹ = I, and calculate the matrix determinant |A|.",desc_es:"Calcula la matriz inversa A⁻¹ tal que A · A⁻¹ = I, y obtiene el determinante matricial |A|.",code:`import numpy as np
from scipy import linalg

A = np.array([[1, 2], [3, 4]])

# Determinant: ad - bc = 1*4 - 2*3 = -2
det_A = linalg.det(A)
print("Determinant |A|:", det_A)

# Inverse matrix
A_inv = linalg.inv(A)
print("Inverse Matrix A^-1:\\n", A_inv)

# Verify identity: A @ A^-1 = I
identity_check = np.allclose(A @ A_inv, np.eye(2))
print("Is A @ A^-1 equal to Identity? ->", identity_check)`,tags:["inverse","inv","det","determinant","identity","matrix"]},{id:"sp-matrix-norm",name:"linalg.norm()",desc_en:"Compute matrix or vector norms (Frobenius, 1-norm, 2-norm, infinity-norm) to quantify magnitude.",desc_es:"Calcula normas matriciales o vectoriales (Frobenius, norma 1, norma 2, norma infinito) para cuantificar magnitud.",code:`import numpy as np
from scipy import linalg

A = np.array([[1, 2], [3, 4]])

print("Frobenius Norm: ", linalg.norm(A))             # default
print("1-Norm (max col sum):", linalg.norm(A, 1))      # 1 + 3 = 4, 2 + 4 = 6 -> 6
print("Inf-Norm (max row sum):", linalg.norm(A, np.inf)) # 1 + 2 = 3, 3 + 4 = 7 -> 7`,tags:["norm","magnitude","frobenius","matrix","vector"]}]},{id:"sp-solvers",title_en:"Solving Linear Systems (Ax = b)",title_es:"Solución de Sistemas Lineales (Ax = b)",items:[{id:"sp-solve-linear",name:"linalg.solve(A, b)",desc_en:"Directly and accurately solves square systems of linear equations Ax = b via LAPACK LU decomposition.",desc_es:"Resuelve de manera directa y precisa sistemas cuadrados de ecuaciones lineales Ax = b mediante descomposición LU de LAPACK.",code:`import numpy as np
from scipy import linalg

# System of equations:
#   1*x + 2*y = 5
#   3*x + 4*y = 11

A = np.array([[1, 2], [3, 4]])
b = np.array([5, 11])

# Solve for x and y
solution = linalg.solve(A, b)
print("Solution [x, y]:", solution) # [1., 2.]

# Verification: A @ solution == b
print("Verification (A @ x):", A @ solution)`,tags:["solve","system","equations","linear","Ax=b","solution"]},{id:"sp-least-squares",name:"linalg.lstsq(A, b)",desc_en:"Compute the optimal least-squares solution to an overdetermined linear system (linear regression / line fitting).",desc_es:"Calcula la solución óptima de mínimos cuadrados para un sistema lineal sobredeterminado (regresión lineal / ajuste de línea).",code:`import numpy as np
from scipy import linalg

# Overdetermined data points: fit y = m*x + c
# Points: (0, 1), (1, 2.2), (2, 2.9), (3, 4.1)
x = np.array([0, 1, 2, 3])
y = np.array([1.0, 2.2, 2.9, 4.1])

# Design matrix with column of 1s for intercept
A = np.column_stack([x, np.ones(len(x))])

# Solve least-squares: p[0] is slope, p[1] is intercept
p, residues, rank, s = linalg.lstsq(A, y)
print(f"Fitted Line: y = {p[0]:.2f}*x + {p[1]:.2f}")`,tags:["lstsq","least squares","regression","fit","linear fit"]}]},{id:"sp-decompositions",title_en:"Eigenvalues, SVD & Decompositions",title_es:"Autovalores, SVD y Descomposiciones",items:[{id:"sp-eigenvalues",name:"linalg.eig(A)",desc_en:"Compute eigenvalues (λ) and right eigenvectors (v) satisfying A · v = λ · v. Fundamental for PCA and stability analysis.",desc_es:"Calcula autovalores (λ) y autovectores derechos (v) que satisfacen A · v = λ · v. Fundamental para PCA y análisis de estabilidad.",code:`import numpy as np
from scipy import linalg

A = np.array([[2, 0], [0, 5]])

# Compute eigenvalues and eigenvectors
eigenvalues, eigenvectors = linalg.eig(A)

print("Eigenvalues:         ", eigenvalues.real)
print("Eigenvectors (cols):\\n", eigenvectors)`,tags:["eig","eigenvalue","eigenvector","decomposition","matrix"]},{id:"sp-svd",name:"Singular Value Decomposition (linalg.svd)",desc_en:"Factorize matrix A into U · Σ · V^T, decomposing any real matrix into orthogonal rotations and scaling components.",desc_es:"Factoriza la matriz A en U · Σ · V^T, descomponiendo cualquier matriz real en rotaciones ortogonales y componentes de escala.",code:`import numpy as np
from scipy import linalg

A = np.array([[1, 2, 3], [4, 5, 6]])

# U (left singular vectors), s (singular values), Vh (right singular vectors transposed)
U, s, Vh = linalg.svd(A)

print("Singular Values (s):", s)
print("Shape of U:         ", U.shape)
print("Shape of Vh:        ", Vh.shape)`,tags:["svd","singular value","decomposition","factorization","compression"]},{id:"sp-lu-decomp",name:"LU Decomposition (linalg.lu)",desc_en:"Factorize a square matrix into a Permutation matrix P, Lower triangular L, and Upper triangular U: A = P · L · U.",desc_es:"Factoriza una matriz cuadrada en una matriz de permutación P, triangular inferior L y triangular superior U: A = P · L · U.",code:`import numpy as np
from scipy import linalg

A = np.array([[2, 5, 8], [5, 2, 2], [7, 5, 6]])

P, L, U = linalg.lu(A)

print("Permutation Matrix P:\\n", P)
print("Lower Triangular L:\\n", L)
print("Upper Triangular U:\\n", U)

# Reconstruct: P @ L @ U == A
print("Verification (P @ L @ U):\\n", P @ L @ U)`,tags:["lu","cholesky","decomposition","triangular","permutation"]},{id:"sp-cholesky",name:"Cholesky Decomposition (linalg.cholesky)",desc_en:"Factorize a symmetric positive-definite matrix A into L · L* (lower triangular matrix times its conjugate transpose).",desc_es:"Factoriza una matriz simétrica definida positiva A en L · L* (matriz triangular inferior por su traspuesta conjugada).",code:`import numpy as np
from scipy import linalg

# Symmetric positive-definite matrix
A = np.array([[4, 12, -16], [12, 37, -43], [-16, -43, 98]])

# Upper triangular Cholesky factor
L = linalg.cholesky(A, lower=True)
print("Lower Cholesky Factor L:\\n", L)

# Verification: L @ L.T == A
print("Verification (L @ L.T):\\n", L @ L.T)`,tags:["cholesky","decomposition","positive-definite","symmetric","triangular"]},{id:"sp-matrix-funcs",name:"Matrix Functions (linalg.expm & linalg.sqrtm)",desc_en:"Compute matrix exponentials e^A and principal matrix square roots A^(1/2) via Padé approximation.",desc_es:"Calcula exponenciales matriciales e^A y raíces cuadradas principales de matrices A^(1/2) mediante aproximación de Padé.",code:`import numpy as np
from scipy import linalg

A = np.array([[1, 2], [3, 4]])

# Matrix exponential: e^A
exp_A = linalg.expm(A)
print("Matrix Exponential expm(A):\\n", exp_A)

# Matrix square root: S such that S @ S == A
sqrt_A = linalg.sqrtm(A)
print("Matrix Square Root sqrtm(A):\\n", sqrt_A.real)`,tags:["expm","sqrtm","matrix exponential","matrix functions","pade"]}]}]}};function $({isOpen:s,onClose:c,t:A,lang:a="en",onExecuteCode:f,pyodideReady:v=!1}){const[g,w]=u.useState("numpy"),[o,l]=u.useState("drills"),[i,x]=u.useState(""),[C,N]=u.useState(null),[S,P]=u.useState(null),[k,D]=u.useState({}),[j,z]=u.useState(!1),M="Cox, Sarah. Data Science Reference Sheets (NumPy, Matplotlib, SciPy Linear Algebra). Shared in CCCC Python class, distributed by Prof. Jade Cao.",q=()=>{navigator.clipboard.writeText(M),z(!0),setTimeout(()=>z(!1),2e3)},F=(t,p)=>{navigator.clipboard.writeText(p),N(t),setTimeout(()=>N(null),1800)},L=async(t,p)=>{if(f){P(t);try{const n=await f(p);D(d=>({...d,[t]:{success:n.success,stdout:n.stdout||(n.success?"(Executed with no stdout output)":""),error:n.error?n.error.summary||n.error.details||String(n.error):null,elapsed:n.elapsed}}))}catch(n){D(d=>({...d,[t]:{success:!1,error:n.message||String(n)}}))}finally{P(null)}}},r=u.useMemo(()=>{const t=i.trim().toLowerCase();if(t){const n=[];return Object.values(b).forEach(d=>{d.sections.forEach(y=>{y.items.forEach(h=>{const V=h.name.toLowerCase().includes(t),E=(h.desc_en+" "+h.desc_es).toLowerCase().includes(t),I=h.code.toLowerCase().includes(t),R=h.tags.some(B=>B.toLowerCase().includes(t)),O=(y.title_en+" "+y.title_es).toLowerCase().includes(t),U=(d.name+" "+d.title_en+" "+d.title_es).toLowerCase().includes(t);(V||E||I||R||O||U)&&n.push({...h,categoryName:d.name,categoryIcon:d.icon,sectionTitle:a==="es"?y.title_es:y.title_en})})})}),{isSearch:!0,results:n}}return{isSearch:!1,category:b[g]||b.numpy}},[i,g,a]);if(!s)return null;const m=b[g]||b.numpy,_=`/P101/cheatsheets/${m.pdfFilename}`;return e.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4",children:e.jsxs("div",{className:"bg-slate-900 border border-slate-700/80 rounded-2xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden text-slate-200",children:[e.jsxs("div",{className:"px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-teal-500/20 border border-blue-500/30 flex items-center justify-center text-xl shadow-inner",children:"📊"}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("h2",{className:"text-base sm:text-lg font-bold text-white tracking-tight",children:a==="es"?"Kit de Referencia de Ciencia de Datos":"Data Science Reference Toolkit"}),e.jsx("span",{className:"hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30 font-semibold",children:"NumPy • Matplotlib • SciPy"})]}),e.jsx("p",{className:"text-[11px] text-slate-400",children:a==="es"?"Guía interactiva, buscador de APIs, fragmentos ejecutables y visualizador de PDFs originales":"Interactive quick-reference, searchable APIs, executable drills, and original PDF viewer"})]})]}),e.jsx("button",{onClick:c,className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-lg transition-colors border border-slate-700",title:a==="es"?"Cerrar":"Close",children:"×"})]}),e.jsxs("div",{className:"px-5 py-2.5 bg-gradient-to-r from-emerald-950/40 via-teal-950/30 to-slate-950 border-b border-emerald-500/20 flex flex-wrap items-center justify-between gap-3 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-2.5 text-xs",children:[e.jsx("span",{className:"text-lg",children:"🤝"}),e.jsxs("div",{children:[e.jsxs("span",{className:"font-semibold text-emerald-300",children:[a==="es"?"Aporte de la Clase:":"Classroom Share & Peer Citation:"," "]}),e.jsxs("span",{className:"text-slate-300 text-[11px]",children:[a==="es"?"Hojas de referencia compartidas por la compañera ":"Reference cheat sheets shared with the class by peer contributor ",e.jsx("strong",{className:"text-white font-bold underline decoration-emerald-400 decoration-1 underline-offset-2",children:"Sarah Cox"}),a==="es"?" • Distribuidas a la clase por la ":" • Distributed to the class by ",e.jsx("strong",{className:"text-purple-300 font-bold",children:"Prof. Jade Cao (CCCC)"}),"."]})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{onClick:()=>l("pdf"),className:`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all flex items-center gap-1.5 shadow-sm ${o==="pdf"?"bg-blue-600 text-white border-blue-400 font-bold":"bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700"}`,title:"Open full PDF viewer",children:[e.jsx("span",{children:"📄"}),e.jsx("span",{children:a==="es"?"Ver PDFs Originales":"View Original PDFs"})]}),e.jsxs("button",{onClick:q,className:`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all flex items-center gap-1.5 shadow-sm ${j?"bg-emerald-500/25 text-emerald-200 border-emerald-500/60 font-bold":"bg-emerald-900/30 hover:bg-emerald-900/50 text-emerald-300 border-emerald-700/50 hover:border-emerald-600"}`,title:"Copy formal citation for Sarah Cox & Prof. Jade Cao",children:[e.jsx("span",{children:j?"✓":"📜"}),e.jsx("span",{children:j?a==="es"?"¡Copiado!":"Copied!":a==="es"?"Citar a Sarah":"Cite Sarah Cox"})]})]})]}),e.jsxs("div",{className:"px-5 py-3 border-b border-slate-800 bg-slate-900/90 flex flex-col md:flex-row items-center justify-between gap-3 shrink-0",children:[e.jsx("div",{className:"flex items-center gap-1.5 w-full md:w-auto overflow-x-auto custom-scroll pb-1 md:pb-0",children:Object.values(b).map(t=>{const p=g===t.id;return e.jsxs("button",{onClick:()=>{w(t.id),i&&x("")},className:`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shrink-0 border ${p?"bg-blue-600 text-white border-blue-400 shadow-md shadow-blue-600/30 font-bold":"bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border-slate-700"}`,children:[e.jsx("span",{className:"text-sm",children:t.icon}),e.jsx("span",{children:t.name}),e.jsxs("span",{className:`text-[10px] px-1.5 py-0.2 rounded font-mono ${p?"bg-blue-700 text-blue-100":"bg-slate-900 text-slate-400"}`,children:[t.pdfPages,"p"]})]},t.id)})}),e.jsxs("div",{className:"flex items-center gap-2.5 w-full md:w-auto justify-end",children:[e.jsxs("div",{className:"flex items-center bg-slate-950 border border-slate-700 rounded-xl p-0.5 text-xs font-mono font-bold shadow-inner shrink-0",children:[e.jsxs("button",{onClick:()=>l("drills"),className:`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 text-[11px] ${o==="drills"?"bg-blue-600 text-white shadow":"text-slate-400 hover:text-slate-200"}`,title:"Interactive drills and copyable code cards",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:a==="es"?"Prácticas":"Drills"})]}),e.jsxs("button",{onClick:()=>l("pdf"),className:`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 text-[11px] ${o==="pdf"?"bg-emerald-600 text-white shadow":"text-slate-400 hover:text-slate-200"}`,title:"Full original PDF viewer and direct download",children:[e.jsx("span",{children:"📄"}),e.jsx("span",{children:a==="es"?"PDF Original":"Full PDF"})]})]}),o==="drills"&&e.jsxs("div",{className:"relative w-full md:w-64",children:[e.jsx("span",{className:"absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs",children:"🔍"}),e.jsx("input",{type:"text",value:i,onChange:t=>x(t.target.value),placeholder:a==="es"?"Buscar fórmulas, APIs...":"Search APIs, methods...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-8 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"}),i&&e.jsx("button",{onClick:()=>x(""),className:"absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs w-4 h-4 rounded-full flex items-center justify-center hover:bg-slate-800",children:"✕"})]})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto custom-scroll p-3 sm:p-5 space-y-5",children:o==="pdf"?e.jsxs("div",{className:"flex flex-col h-full space-y-3",children:[e.jsxs("div",{className:"p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-inner",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl",children:m.icon}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:m.pdfTitle}),e.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:[m.pdfPages," ",a==="es"?"Páginas":"Pages"]})]}),e.jsxs("p",{className:"text-[11px] text-slate-400 font-mono",children:[m.pdfFilename," • ",m.pdfSize," • ",a==="es"?"Archivo oficial compartido por Sarah Cox":"Original class share from Sarah Cox"]})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("a",{href:_,target:"_blank",rel:"noopener noreferrer",className:"px-3 py-1.5 rounded-xl text-xs font-mono bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 transition-all flex items-center gap-1.5 shadow-sm font-medium",title:"Open PDF in a dedicated browser tab",children:[e.jsx("span",{children:"↗"}),e.jsx("span",{children:a==="es"?"Abrir en Pestaña Nueva":"Open in New Tab"})]}),e.jsxs("a",{href:_,download:m.pdfFilename,className:"px-3 py-1.5 rounded-xl text-xs font-mono bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 transition-all flex items-center gap-1.5 shadow-sm font-medium",title:"Download the PDF directly to your device",children:[e.jsx("span",{children:"⬇"}),e.jsx("span",{children:a==="es"?"Descargar PDF":"Download PDF"})]}),e.jsxs("button",{onClick:()=>l("drills"),className:"px-3 py-1.5 rounded-xl text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all flex items-center gap-1.5 shadow-sm font-medium",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:a==="es"?"Ver Prácticas":"Interactive Drills"})]})]})]}),e.jsx("div",{className:"w-full h-[62vh] rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl relative",children:e.jsx("iframe",{src:`${_}#toolbar=1&navpanes=0`,className:"w-full h-full border-0",title:m.pdfTitle})}),e.jsxs("div",{className:"text-center text-[11px] text-slate-400",children:[a==="es"?"¿No se visualiza el visor de PDF integrado en tu navegador? ":"If the embedded PDF viewer does not render on your mobile browser, ",e.jsx("a",{href:_,target:"_blank",rel:"noopener noreferrer",className:"text-blue-400 underline hover:text-blue-300 font-mono",children:a==="es"?"Haz clic aquí para abrirlo directamente":"click here to open it directly"}),"."]})]}):e.jsx(e.Fragment,{children:r.isSearch?e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2",children:[e.jsxs("span",{children:[a==="es"?"Resultados para":"Matching results for",":"," ",e.jsxs("strong",{className:"text-blue-300 font-mono",children:['"',i,'"']})]}),e.jsxs("span",{className:"font-mono text-slate-500",children:[r.results.length," ",a==="es"?"encontrados":"found"]})]}),r.results.length===0?e.jsxs("div",{className:"text-center py-12 text-slate-500 space-y-2",children:[e.jsx("div",{className:"text-3xl",children:"🔎"}),e.jsx("p",{className:"text-xs",children:a==="es"?'No se encontraron comandos coincidentes. Intenta con "solve", "scatter", "dot", o "array".':'No matching cheat sheet commands found. Try searching for "solve", "scatter", "dot", or "array".'}),e.jsx("button",{onClick:()=>x(""),className:"px-3 py-1 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg text-xs",children:a==="es"?"Limpiar Búsqueda":"Clear Search"})]}):e.jsx("div",{className:"grid grid-cols-1 gap-4",children:r.results.map(t=>T(t,a,C,F,S,L,k,v))})]}):e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3.5",children:[e.jsxs("div",{className:"flex items-start gap-3.5",children:[e.jsx("span",{className:"text-3xl mt-0.5",children:r.category.icon}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("h3",{className:"text-sm sm:text-base font-bold text-white",children:a==="es"?r.category.title_es:r.category.title_en}),e.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold",children:r.category.badge})]}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:a==="es"?r.category.summary_es:r.category.summary_en})]})]}),e.jsxs("button",{onClick:()=>l("pdf"),className:"px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600/25 to-indigo-600/25 hover:from-blue-600/35 hover:to-indigo-600/35 text-blue-200 border border-blue-500/40 text-xs font-mono font-bold flex items-center gap-2 transition-all shrink-0 shadow-md",title:"View the original PDF document",children:[e.jsx("span",{className:"text-sm",children:"📄"}),e.jsxs("span",{children:[a==="es"?"Ver PDF Original":"View Original PDF"," (",r.category.pdfPages,"p)"]}),e.jsx("span",{children:"→"})]})]}),r.category.sections.map(t=>e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 border-b border-slate-800 pb-2",children:[e.jsx("h4",{className:"text-xs font-bold uppercase tracking-wider text-slate-300",children:a==="es"?t.title_es:t.title_en}),e.jsxs("span",{className:"text-[10px] font-mono text-slate-500",children:["(",t.items.length,")"]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:t.items.map(p=>T(p,a,C,F,S,L,k,v))})]},t.id))]})})}),e.jsxs("div",{className:"px-5 py-3 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400 shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),e.jsx("span",{className:"text-[11px] hidden sm:inline",children:a==="es"?"Todos los ejercicios corren en tu navegador vía WebAssembly (Pyodide) con los 3 PDFs originales disponibles.":"All drills run locally via Pyodide WebAssembly with all 3 original PDFs embedded."})]}),e.jsx("button",{onClick:c,className:"px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/20",children:a==="es"?"Entendido ✓":"Done ✓"})]})]})})}function T(s,c,A,a,f,v,g,w){const o=A===s.id,l=f===s.id,i=g[s.id];return e.jsxs("div",{className:"rounded-xl bg-slate-950/90 border border-slate-800 hover:border-slate-700 transition-all p-3.5 space-y-3 flex flex-col justify-between shadow-sm",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsxs("div",{className:"space-y-0.5",children:[s.categoryName&&e.jsxs("span",{className:"text-[10px] font-mono text-slate-500 flex items-center gap-1",children:[e.jsx("span",{children:s.categoryIcon}),e.jsx("span",{children:s.categoryName}),e.jsx("span",{children:"•"}),e.jsx("span",{children:s.sectionTitle})]}),e.jsxs("h5",{className:"text-xs font-bold text-white font-mono flex items-center gap-1.5",children:[e.jsx("span",{className:"text-amber-400",children:"›"}),s.name]})]}),e.jsx("div",{className:"flex flex-wrap gap-1 justify-end shrink-0 max-w-[150px]",children:s.tags.slice(0,3).map(x=>e.jsxs("span",{className:"text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:["#",x]},x))})]}),e.jsx("p",{className:"text-[11px] text-slate-300 leading-relaxed",children:c==="es"?s.desc_es:s.desc_en}),e.jsx("div",{className:"relative group",children:e.jsx("pre",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto custom-scroll max-h-48 leading-snug",children:e.jsx("code",{children:s.code})})})]}),e.jsxs("div",{className:"space-y-2 pt-1 border-t border-slate-850",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:o?c==="es"?"¡En portapapeles!":"In clipboard!":"Python 3.12"}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("button",{onClick:()=>v(s.id,s.code),disabled:l,className:`px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-all flex items-center gap-1 ${l?"bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse":"bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border-emerald-500/40 hover:border-emerald-500"}`,title:w?"Execute snippet via Pyodide WebAssembly":"Run in static mode or wait for Pyodide",children:[e.jsx("span",{children:l?"⏳":"▶"}),e.jsx("span",{children:l?c==="es"?"Ejecutando...":"Running...":c==="es"?"Ejecutar":"Run"})]}),e.jsxs("button",{onClick:()=>a(s.id,s.code),className:`px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-all flex items-center gap-1 ${o?"bg-blue-600 text-white border-blue-400 font-bold":"bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700"}`,children:[e.jsx("span",{children:o?"✓":"📋"}),e.jsx("span",{children:o?c==="es"?"Copiado":"Copied":c==="es"?"Copiar":"Copy"})]})]})]}),i&&e.jsxs("div",{className:`p-2 rounded-lg text-[10px] font-mono border transition-all space-y-1 ${i.success?"bg-slate-900 border-emerald-500/40 text-emerald-300":"bg-red-950/40 border-red-500/40 text-red-300"}`,children:[e.jsxs("div",{className:"flex items-center justify-between text-[9px] text-slate-400 border-b border-slate-800/80 pb-1",children:[e.jsx("span",{children:i.success?"✓ STDOUT Output":"⚠ Error Output"}),i.elapsed!==void 0&&e.jsxs("span",{children:["⚡ ",i.elapsed,"ms"]})]}),e.jsx("pre",{className:"whitespace-pre-wrap overflow-x-auto max-h-36 custom-scroll leading-tight",children:i.success?i.stdout:i.error})]})]})]},s.id)}export{$ as CheatSheetModal,$ as default};
