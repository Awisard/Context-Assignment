import React, { useContext } from "react";
import { FormContext } from "./FormContext";

const Step1 = () => {
  const { formData, updateFormData, setCurrentStep } = useContext(FormContext);

  return (
    <div>
      <h2 className="subtitle">Step 1: Personal Info</h2>
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => updateFormData("name", e.target.value)}
        className="input"
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => updateFormData("email", e.target.value)}
        className="input"
      />
      <button onClick={() => setCurrentStep(2)} className="btn next-btn">
        Next
      </button>
    </div>
  );
};

export default Step1;
