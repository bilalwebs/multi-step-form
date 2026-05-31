import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { FormData, ValidationErrors } from '../types/formTypes';
import { DEFAULT_FORM_DATA } from '../types/formTypes';
import {
  saveFormData,
  loadFormData,
  clearFormData,
  saveCurrentStep,
  loadCurrentStep,
  markAsSubmitted,
  isSubmitted as checkSubmitted,
} from '../storage/localStorage';
import {
  validatePersonalInfo,
  validateAddressInfo,
  validateAccountSetup,
  hasErrors,
} from '../utils/validation';

interface FormContextType {
  formData: FormData;
  currentStep: number;
  completedSteps: Set<number>;
  isSubmitted: boolean;
  errors: ValidationErrors;
  updatePersonalInfo: (data: FormData['personalInfo']) => void;
  updateAddressInfo: (data: FormData['addressInfo']) => void;
  updateAccountSetup: (data: FormData['accountSetup']) => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  submitForm: () => void;
  resetForm: () => void;
  validateCurrentStep: () => boolean;
  setErrors: (errors: ValidationErrors) => void;
}

const FormContext = createContext<FormContextType | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = loadFormData();
    return saved ?? { ...DEFAULT_FORM_DATA };
  });

  const [currentStep, setCurrentStep] = useState<number>(() => loadCurrentStep());
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => {
    const saved = loadFormData();
    if (!saved) return new Set();
    const completed = new Set<number>();
    if (saved.personalInfo.fullName && saved.personalInfo.email && saved.personalInfo.phone) {
      completed.add(1);
    }
    if (saved.addressInfo.country && saved.addressInfo.city && saved.addressInfo.streetAddress && saved.addressInfo.postalCode) {
      completed.add(2);
    }
    if (saved.accountSetup.username && saved.accountSetup.password && saved.accountSetup.confirmPassword) {
      completed.add(3);
    }
    return completed;
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(() => checkSubmitted());
  const [errors, setErrors] = useState<ValidationErrors>({});

  // Auto-save on data change
  useEffect(() => {
    if (!isSubmitted) {
      saveFormData(formData);
    }
  }, [formData, isSubmitted]);

  // Auto-save step
  useEffect(() => {
    saveCurrentStep(currentStep);
  }, [currentStep]);

  const updatePersonalInfo = useCallback((data: FormData['personalInfo']) => {
    setFormData((prev) => ({ ...prev, personalInfo: data }));
  }, []);

  const updateAddressInfo = useCallback((data: FormData['addressInfo']) => {
    setFormData((prev) => ({ ...prev, addressInfo: data }));
  }, []);

  const updateAccountSetup = useCallback((data: FormData['accountSetup']) => {
    setFormData((prev) => ({ ...prev, accountSetup: data }));
  }, []);

  const validateCurrentStep = useCallback((): boolean => {
    let stepErrors: ValidationErrors = {};
    switch (currentStep) {
      case 1:
        stepErrors = validatePersonalInfo(formData.personalInfo);
        break;
      case 2:
        stepErrors = validateAddressInfo(formData.addressInfo);
        break;
      case 3:
        stepErrors = validateAccountSetup(formData.accountSetup);
        break;
      default:
        return true;
    }
    setErrors(stepErrors);
    const valid = !hasErrors(stepErrors);
    if (valid) {
      setCompletedSteps((prev) => new Set(prev).add(currentStep));
    }
    return valid;
  }, [currentStep, formData]);

  const setStep = useCallback(
    (step: number) => {
      if (step >= 1 && step <= 4) {
        // If going forward, validate current step
        if (step > currentStep) {
          if (!validateCurrentStep()) return;
        }
        setCurrentStep(step);
        setErrors({});
      }
    },
    [currentStep, validateCurrentStep]
  );

  const nextStep = useCallback(() => {
    if (validateCurrentStep() && currentStep < 4) {
      setCurrentStep((s) => s + 1);
      setErrors({});
    }
  }, [currentStep, validateCurrentStep]);

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
      setErrors({});
    }
  }, [currentStep]);

  const submitForm = useCallback(() => {
    markAsSubmitted();
    setIsSubmitted(true);
  }, []);

  const resetForm = useCallback(() => {
    clearFormData();
    setFormData({ ...DEFAULT_FORM_DATA });
    setCurrentStep(1);
    setCompletedSteps(new Set());
    setIsSubmitted(false);
    setErrors({});
  }, []);

  return (
    <FormContext.Provider
      value={{
        formData,
        currentStep,
        completedSteps,
        isSubmitted,
        errors,
        updatePersonalInfo,
        updateAddressInfo,
        updateAccountSetup,
        setStep,
        nextStep,
        prevStep,
        submitForm,
        resetForm,
        validateCurrentStep,
        setErrors,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used within FormProvider');
  return ctx;
}
