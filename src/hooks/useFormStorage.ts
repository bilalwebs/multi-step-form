import { useFormContext } from '../context/FormContext';

export function useFormStorage() {
  const { formData, currentStep } = useFormContext();
  return { formData, currentStep };
}
