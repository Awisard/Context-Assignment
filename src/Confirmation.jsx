import React, { useContext } from "react";
import { FormContext } from "./FormContext";

const Confirmation = () => {
  const { formData, setCurrentStep } = useContext(FormContext);

  return (
    <div>
      <h2 className="subtitle">Step 3: Confirmation</h2>
      <div className="confirm-box">
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Street:</strong> {formData.street}</p>
      </div>
      <div className="btn-group">
        <button onClick={() => setCurrentStep(2)} className="btn prev-btn">
          Previous
        </button>
        <button onClick={() => alert("Form Submitted!")} className="btn submit-btn">
          Submit
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
