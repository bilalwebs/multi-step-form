import { AnimatePresence, motion } from 'framer-motion';
import { useFormContext } from '../../context/FormContext';
import { FormLayout } from '../../components/Layout/FormLayout';
import { Stepper } from '../../components/Stepper/Stepper';
import { PersonalInfo } from '../../components/FormSteps/PersonalInfo/PersonalInfo';
import { AddressInfo } from '../../components/FormSteps/AddressInfo/AddressInfo';
import { AccountSetup } from '../../components/FormSteps/AccountSetup/AccountSetup';
import { ReviewSubmit } from '../../components/FormSteps/ReviewSubmit/ReviewSubmit';
import { SuccessScreen } from '../../components/FormSteps/Success/SuccessScreen';
import { Button } from '../../components/UI/Button';

const stepTransition = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

export function MultiStepForm() {
  const { currentStep, isSubmitted, nextStep, prevStep, submitForm } = useFormContext();

  if (isSubmitted) {
    return (
      <FormLayout>
        <div className="p-6 sm:p-10">
          <SuccessScreen />
        </div>
      </FormLayout>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfo key="step-1" />;
      case 2:
        return <AddressInfo key="step-2" />;
      case 3:
        return <AccountSetup key="step-3" />;
      case 4:
        return <ReviewSubmit key="step-4" />;
      default:
        return null;
    }
  };

  const handleSubmit = () => {
    submitForm();
  };

  return (
    <FormLayout
      header={
        <div className="hidden sm:block">
          <p className="text-xs text-slate-400">
            Step {currentStep} of 4
          </p>
        </div>
      }
    >
      {/* Stepper */}
      <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-slate-100">
        <Stepper />
      </div>

      {/* Step content */}
      <div className="px-6 sm:px-8 py-8 min-h-[380px]">
        <AnimatePresence mode="wait">
          <motion.div key={currentStep} {...stepTransition}>
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="px-6 sm:px-8 py-5 border-t border-slate-100 bg-slate-50/30">
        <div className="flex items-center justify-between">
          <div>
            {currentStep > 1 && (
              <Button variant="ghost" onClick={prevStep}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back
              </Button>
            )}
          </div>
          <div>
            {currentStep < 4 ? (
              <Button variant="primary" onClick={nextStep}>
                Continue
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Button>
            ) : (
              <Button variant="primary" onClick={handleSubmit}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Submit Form
              </Button>
            )}
          </div>
        </div>
      </div>
    </FormLayout>
  );
}
