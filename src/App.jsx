import './App.css'
import {BmiCalculator} from "./components/BmiCalculator.jsx";
import {Spinner} from "./components/Spinner.jsx";
import {useContext} from "react";
import {BmiContext} from "./contexts/BmiContext.js";

function App() {
    const {isLoading} = useContext(BmiContext)
    return (
        isLoading ? <Spinner /> : <BmiCalculator />
  )
}

export default App
