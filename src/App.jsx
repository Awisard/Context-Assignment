import React, { useContext } from "react";
import { FormProvider, FormContext } from "./FormContext";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Confirmation from "./Confirmation";
import "./styles.css"; // add this for vanilla CSS

const StepController = () => {
  const { currentStep } = useContext(FormContext);

  switch (currentStep) {
    case 1:
      return <Step1 />;
    case 2:
      return <Step2 />;
    case 3:
      return <Confirmation />;
    default:
      return <Step1 />;
  }
};

const App = () => {
  return (
    <FormProvider>
      <div className="app">
        <div className="form-container">
          <h1 className="title">Multi-Step Form</h1>
          <StepController />
        </div>
      </div>
    </FormProvider>
  );
};

export default App;
