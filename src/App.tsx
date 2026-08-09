import React, { useState } from "react";
import Healthy from "./assets/bodyShapes/healthy.png";
import Over from "./assets/bodyShapes/overweight.png";
import Under from "./assets/bodyShapes/underweight.png";

import "./index.css";

function App() {
  //State

  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  let calcBmi = (event) => {
    //prevent submitting;
    event.preventDefault();

    if (weight === 0 || height === 0) {
      alert("please enter a valid number");
    } else {
      let bmi = (weight / (height * height)) * 703;
      setBmi(bmi.toFixed(1));

      //Logic for msg

      if (bmi < 25) {
        setMessage("You are underweight");
      } else if (bmi >= 25 && bmi < 30) {
        setMessage("You are a healthy weight / Tienes un peso saludable");
      } else if (bmi >= 30 && bmi < 35) {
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
    if (bmi < 25) {
      imgSrc = Under;
    } else if (bmi >= 25 && bmi < 30) {
      imgSrc = Healthy;
    } else {
      imgSrc = Over;
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h2 className="center">BMI Calculator</h2>
        <p className="center">Calculadora normal en kgs y metros </p>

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
