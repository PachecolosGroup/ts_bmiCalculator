import React, { useState } from "react";
import Healthy from "./assets/bodyShapes/healthy.png";
import Over from "./assets/bodyShapes/overweight.png";
import Under from "./assets/bodyShapes/underweight.png";
import { type AppProps } from "./assets/interface/apppros";

import "./index.css";

function App() {
  //State

  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");
  const [feet, setFeet] = useState(0);
  const [lbs, setLbs] = useState(0);

  let calcBmi = (event: AppProps["event"]) => {
    //prevent submitting;
    event.preventDefault();

    if (weight === 0 || height === 0) {
      alert("Porfavor ingresar un numero valido");
    } else {
      const heightInMeters = height > 3 ? height / 100 : height;
      let bmi = weight / (heightInMeters * heightInMeters);
      setBmi(bmi.toFixed(1));

      if (bmi < 18.5) {
        setMessage("You are underweight");
      } else if (bmi >= 18.5 && bmi < 25) {
        setMessage("You are a healthy weight / Tienes un peso saludable");
      } else if (bmi >= 25 && bmi < 30) {
        setMessage("You are overweight / Tienes sobrepeso");
      } else {
        setMessage("You are obese / Tienes obesidad");
      }
    }
  };

  //reload
  let reload = () => {
    window.location.reload();
  };

  //images showed after calculation
  let imgSrc;

  if (bmi < 1) {
    imgSrc = null;
  } else {
    if (bmi < 18.5) {
      imgSrc = Under;
    } else if (bmi >= 18.5 && bmi < 25) {
      imgSrc = Healthy;
    } else {
      imgSrc = Over;
    }
  }

  //Feet to meters
  const feetToMeters = (feet: AppProps["feet"]) => {
    const meters = feet * 0.3048;
    return meters.toFixed(2);
  };

  //Lbs to Kgs
  const lbstoKgs = (lbs: AppProps["lbs"]) => {
    const kgs = lbs * 0.4536;
    return kgs.toFixed(2);
  };

  return (
    <div className="app">
      <div className="container">
        <h2 className="center">BMI Calculator</h2>
        <p className="center">Calculadora normal en kgs y metros </p>

        <div className="center cbpr-fixed">
          <p>
            Esta app usa kgs y metros
            <br />
            <span className="p-fix">
              {" "}
              Te ayudamos a convertirlo de pies a metros
            </span>
          </p>
          {/* feet to meters */}
          <div className="flex-container">
            <div className="placeHolder red ">
              <label>Feet (ft) to meters (mts) </label>
              {/* <p>Ex: 5.5 ft = 1.68mts </p> */}
              <input
                type="number"
                value={feet}
                onChange={(e) => setFeet(e?.target.value)}
              />
              <p> {feetToMeters(feet)} meters</p>
            </div>
            {/* lbs to kgs */}
            <div className="placeHolder blue ">
              <label>Libras (lbs) to kgs (kgs) </label>
              {/*  <p>Ex: 15 lbs = 6.80kgs </p> */}
              <input
                type="number"
                value={lbs}
                onChange={(e) => setLbs(e?.target.value)}
              />
              <p> {lbstoKgs(lbs)} kgs</p>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <form onSubmit={calcBmi}>
          <div>
            <label>Height (mts)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e?.target.value)}
            />
          </div>
          <div>
            <label>Weight (kgs)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e?.target.value)}
            />
          </div>
          <div>
            <button className="btn" type="submit" onClick={calcBmi}>
              Submit
            </button>
            <button className="btn btn-outline" type="submit" onClick={reload}>
              Clear
            </button>
          </div>
        </form>

        <div className="center">
          <h3>Your BMI is: {bmi}</h3>
          <p>{message}</p>
        </div>

        <div className="img-container">
          <img src={imgSrc} alt="BMI Category"></img>
        </div>
      </div>
    </div>
  );
}

export default App;
