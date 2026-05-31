import { motion } from 'framer-motion';
import { STEPS } from '../../types/formTypes';
import { useFormContext } from '../../context/FormContext';

export function Stepper() {
  const { currentStep, completedSteps, setStep } = useFormContext();

  return (
    <div className="w-full">
      {/* Desktop stepper */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-100 z-0" />
        {/* Progress line */}
        <motion.div
          className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 z-[1]"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] as const }}
        />

        {STEPS.map((step) => {
          const isActive = step.id === currentStep;
          const isCompleted = completedSteps.has(step.id);
          const isPast = step.id < currentStep;
          const isClickable = isCompleted || isPast;

          return (
            <button
              key={step.id}
              onClick={() => isClickable && setStep(step.id)}
              disabled={!isClickable}
              className={`
                relative z-10 flex flex-col items-center gap-2 bg-transparent border-0 p-0
                ${isClickable ? 'cursor-pointer' : 'cursor-default'}
              `}
            >
              <motion.div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                  transition-colors duration-300
                  ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                      : isCompleted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-400 border-2 border-slate-200'
                  }
                `}
                animate={isActive ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                {isCompleted && !isActive ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.id
                )}
              </motion.div>
              <div className="text-center">
                <p
                  className={`text-xs font-semibold transition-colors duration-300 ${
                    isActive ? 'text-indigo-600' : isCompleted ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5 hidden md:block">{step.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile stepper */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold text-slate-900">
            Step {currentStep} of {STEPS.length}
          </p>
          <p className="text-sm text-indigo-600 font-medium">{STEPS[currentStep - 1].title}</p>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${(currentStep / STEPS.length) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] as const }}
          />
        </div>
      </div>
    </div>
  );
}
