# BMI Calculator

A modern and interactive Body Mass Index (BMI) calculator built with React and Vite. This application provides a user-friendly interface to calculate BMI based on height, weight, age, and gender, offering health recommendations based on the result.

## Features

- **Interactive UI:** Select gender, and easily adjust height, weight, and age.
- **BMI Calculation:** Calculates BMI using the standard formula.
- **Health Recommendations:** Provides personalized health tips based on the BMI result (underweight, normal, overweight, or obese).
- **Responsive Design:** Works seamlessly on different screen sizes.
- **Instant Feedback:** Uses modals from `SweetAlert2` to display results in a clear and attractive way.

## Technologies Used

- **React 19:** For building the user interface.
- **Vite:** As a fast build tool and development server.
- **React Context API:** For global state management (height, weight, age, gender, loading status).
- **Bootstrap 5:** For responsive layout and styling.
- **Font Awesome:** For icons.
- **SweetAlert2:** For displaying beautiful and responsive modal dialogs.
- **ESLint:** For code linting and quality assurance.

## How to Run the Project

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/dbarrera-sw/bmi-calculator-react.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd bmi-calculator-react
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Start the development server:**
    ```bash
    npm run dev
    ```
5.  Open your browser and go to `http://localhost:5173/` to see the application.

## Project Structure

-   **`public/`:** Static assets.
-   **`src/`:** Application source code.
    -   **`assets/`:** Image and SVG assets.
    -   **`components/`:** Reusable React components (`BmiCalculator`, `ContentCard`, `Spinner`).
    -   **`contexts/`:** React Context for global state (`BmiContext`, `BmiProvider`).
    -   **`App.jsx`:** The main application component.
    -   **`main.jsx`:** The entry point of the React application.
-   **`index.html`:** The main HTML file.
-   **`vite.config.js`:** Vite configuration.
-   **`eslint.config.js`:** ESLint configuration.
-   **`package.json`:** Project dependencies and scripts.
