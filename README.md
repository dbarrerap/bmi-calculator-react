# Calculadora de IMC

Una calculadora de Índice de Masa Corporal (IMC) moderna e interactiva, construida con React y Vite. Esta aplicación proporciona una interfaz fácil de usar para calcular el IMC basándose en la altura, el peso, la edad y el género, ofreciendo recomendaciones de salud según el resultado.

## Características

- **Interfaz de Usuario Interactiva:** Selecciona el género y ajusta fácilmente la altura, el peso y la edad.
- **Cálculo de IMC:** Calcula el IMC utilizando la fórmula estándar.
- **Recomendaciones de Salud:** Ofrece consejos de salud personalizados según el resultado del IMC (bajo peso, normal, sobrepeso u obesidad).
- **Diseño Adaptable:** Funciona perfectamente en diferentes tamaños de pantalla.
- **Feedback Instantáneo:** Utiliza modales de `SweetAlert2` para mostrar los resultados de una manera clara y atractiva.

## Tecnologías Utilizadas

- **React 19:** Para construir la interfaz de usuario.
- **Vite:** Como herramienta de construcción rápida y servidor de desarrollo.
- **React Context API:** Para la gestión del estado global (altura, peso, edad, género, estado de carga).
- **Bootstrap 5:** Para el diseño adaptable y los estilos.
- **Font Awesome:** Para los iconos.
- **SweetAlert2:** Para mostrar diálogos modales atractivos y adaptables.
- **ESLint:** Para el análisis estático del código y el aseguramiento de la calidad.

## Cómo Ejecutar el Proyecto

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/dbarrera-sw/bmi-calculator-react.git
    ```
2.  **Navega al directorio del proyecto:**
    ```bash
    cd bmi-calculator-react
    ```
3.  **Instala las dependencias:**
    ```bash
    npm install
    ```
4.  **Inicia el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
5.  Abre tu navegador y ve a `http://localhost:5173/` para ver la aplicación.

## Estructura del Proyecto

-   **`public/`:** Activos estáticos.
-   **`src/`:** Código fuente de la aplicación.
    -   **`assets/`:** Imágenes y activos SVG.
    -   **`components/`:** Componentes de React reutilizables (`BmiCalculator`, `ContentCard`, `Spinner`).
    -   **`contexts/`:** Context de React para el estado global (`BmiContext`, `BmiProvider`).
    -   **`App.jsx`:** El componente principal de la aplicación.
    -   **`main.jsx`:** El punto de entrada de la aplicación de React.
-   **`index.html`:** El archivo HTML principal.
-   **`vite.config.js`:** Configuración de Vite.
-   **`eslint.config.js`:** Configuración de ESLint.
-   **`package.json`:** Dependencias y scripts del proyecto.