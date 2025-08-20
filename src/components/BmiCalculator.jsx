import {ContentCard} from "./ContentCard.jsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faMars, faMinus, faPlus, faVenus} from "@fortawesome/free-solid-svg-icons";
import {useContext} from "react";
import Swal from "sweetalert2";
import {BmiContext} from "../contexts/BmiContext.js";

export const BmiCalculator = () => {
    const { height, weight, age, gender, setHeight, setWeight, setAge, setGender, setIsLoading } = useContext(BmiContext);

    const changeHeight = (e) => {
        setHeight(e.target.value);
    }

    const calculateBMI = () => {
        setIsLoading(true);

        const bmi = weight / (height * height) * 10_000;
        console.log(bmi)
        const resultado = {}

        if (bmi < 18.5) {
            Object.assign(resultado,{
                icon: 'warning',
                mensaje: 'Tu resultado indica un IMC en el rango de bajo peso',
                recomendaciones: 'Incorpora alimentos ricos en nutrientes como aguacates, frutos secos. Asegúrate de consumir suficiente proteína. Considera rutinas de ejercicio con pesas o de resistencia.'
            })
        } else if (18.5 <= bmi && bmi <= 24.9) {
            Object.assign(resultado,{
                icon: 'success',
                mensaje: '¡Excelente! Tu IMC está en el rango de peso normal',
                recomendaciones: 'Continúa con una dieta variada que incluya frutas, verduras, proteínas magras y granos integrales. Sigue realizando la actividad física que disfrutas para mantener la salud cardiovascular y muscular.'
            })
        } else if (25 <= bmi && bmi <= 29.9) {
            Object.assign(resultado,{
                icon: 'warning',
                mensaje: 'Tu resultado sugiere un IMC en el rango de sobrepeso',
                recomendaciones: 'Presta atención al tamaño de las porciones sin necesidad de dietas restrictivas. Busca aumentar tu actividad física diaria. Prioriza el consumo de alimentos en su estado natural.'
            })
        } else if (30 <= bmi) {
            Object.assign(resultado,{
                icon: 'error',
                mensaje: 'Tu resultado se encuentra en el rango de obesidad',
                recomendaciones: 'Hablar con un médico o un nutricionista puede darte un plan personalizado y seguro para alcanzar tus metas. Beber suficiente agua y consumir alimentos ricos en fibra puede ayudarte a sentirte satisfecho y mejorar tu digestión.'
            })
        }

        setTimeout(() => {
            setIsLoading(false);
            Swal.fire({
                icon: resultado['icon'],
                title: resultado['mensaje'],
                text: resultado['recomendaciones'],
            })
        }, 750)
    }

    return (
        <div className="container pt-5">
        <div className="row g-3 mb-3">
            <div className="col-12 col-md-6">
                <ContentCard bgColor={gender === 'male' ? '#1D1E33' : '#111328'}>
                    <button className="btn text-white" onClick={()=>setGender('male')}>
                        <FontAwesomeIcon icon={faMars} size="2x" />
                        <h3>Male</h3>
                    </button>
                </ContentCard>
            </div>
            <div className="col-12 col-md-6">
                <ContentCard bgColor={gender === 'female' ? '#1D1E33' : '#111328'}>
                    <button className="btn text-white" onClick={()=>setGender('female')}>
                        <FontAwesomeIcon icon={faVenus} size="2x" />
                        <h3>Female</h3>
                    </button>
                </ContentCard>
            </div>
        </div>
        <div className="row mb-3">
            <div className="col">
                <ContentCard>
                    <div className="d-flex flex-column">
                        <h3>Height</h3>
                        <h2>{height} <small>cm</small></h2>
                        <input
                            type="range" name="height" id="height"
                            className="form-range"
                            min="120" max="210"
                            value={height} onChange={changeHeight} />
                    </div>
                </ContentCard>
            </div>
        </div>
        <div className="row mb-3">
            <div className="col">
                <ContentCard>
                    <div className="d-flex flex-column">
                        <h3>Weight</h3>
                        <h2>{weight}</h2>
                        <div className="row">
                            <div className="col">
                                <button
                                    className="btn btn-light"
                                    onClick={() => setWeight(weight - 1)}
                                >
                                    <FontAwesomeIcon icon={faMinus}/>
                                </button>
                            </div>
                            <div className="col">
                                <button
                                    className="btn btn-light"
                                    onClick={() => setWeight(weight + 1)}
                                >
                                    <FontAwesomeIcon icon={faPlus}/>
                                </button>
                            </div>
                        </div>
                    </div>
                </ContentCard>
            </div>
            <div className="col">
                <ContentCard>
                    <div className="d-flex flex-column">
                        <h3>Age</h3>
                        <h2>{age}</h2>
                        <div className="row">
                            <div className="col">
                                <button
                                    className="btn btn-light"
                                    onClick={() => setAge(age - 1)}
                                >
                                    <FontAwesomeIcon icon={faMinus}/>
                                </button>
                            </div>
                            <div className="col">
                                <button
                                    className="btn btn-light"
                                    onClick={() => setAge(age + 1)}
                                >
                                    <FontAwesomeIcon icon={faPlus}/>
                                </button>
                            </div>
                        </div>
                    </div>
                </ContentCard>
            </div>
        </div>
        <div className="row">
            <div className="col">
                <button
                    className="btn w-100" style={{backgroundColor: '#EB1555', color: 'white'}}
                    onClick={() => calculateBMI()}
                >
                    <h3>Calcular</h3>
                </button>
            </div>
        </div>
    </div>
    );
}