import {BmiContext} from "./BmiContext.js";
import {useState} from "react";

export const BmiProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [gender, setGender] = useState('male');
    const [height, setHeight] = useState(175);
    const [weight, setWeight] = useState(74);
    const [age, setAge] = useState(19);

    return (
        <BmiContext.Provider value={{
            gender, height, weight, age, isLoading,
            setGender, setHeight, setWeight, setAge, setIsLoading}}>
            {children}
        </BmiContext.Provider>
    )
}