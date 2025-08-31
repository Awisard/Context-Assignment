import React, { createContext, useState } from "react";

// Create context
const FormContext = createContext();

// Provider component
const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    street: "",
  });

  const [currentStep, setCurrentStep] = useState(1);

  // Update form data
  const updateFormData = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <FormContext.Provider
      value={{ formData, updateFormData, currentStep, setCurrentStep }}
    >
      {children}
    </FormContext.Provider>
  );
};

export { FormProvider, FormContext };
