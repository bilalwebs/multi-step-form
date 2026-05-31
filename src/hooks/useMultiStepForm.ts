import { useFormContext } from '../context/FormContext';

export function useMultiStepForm() {
  const {
    currentStep,
    completedSteps,
    setStep,
    nextStep,
    prevStep,
    validateCurrentStep,
  } = useFormContext();

  return {
    currentStep,
    completedSteps,
    setStep,
    nextStep,
    prevStep,
    validateCurrentStep,
    isFirstStep: currentStep === 1,
    isLastStep: currentStep === 4,
  };
}
