import React, { useContext } from "react";
import { FormContext } from "./FormContext";

const Step2 = () => {
  const { formData, updateFormData, setCurrentStep } = useContext(FormContext);

  return (
    <div>
      <h2 className="subtitle">Step 2: Address</h2>
      <input
        type="text"
        placeholder="Street"
        value={formData.street}
        onChange={(e) => updateFormData("street", e.target.value)}
        className="input"
      />
      <div className="btn-group">
        <button onClick={() => setCurrentStep(1)} className="btn prev-btn">
          Previous
        </button>
        <button onClick={() => setCurrentStep(3)} className="btn next-btn">
          Next
        </button>
      </div>
    </div>
  );
};

export default Step2;
