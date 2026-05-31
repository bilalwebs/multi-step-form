import { motion } from 'framer-motion';
import { Button } from '../../UI/Button';
import { useFormContext } from '../../../context/FormContext';

const checkVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.3, ease: [0.65, 0, 0.35, 1] as const },
  },
};

const circleVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] as const },
  },
};

export function SuccessScreen() {
  const { formData, resetForm } = useFormContext();
  const { personalInfo } = formData;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center py-8"
    >
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative mb-8"
      >
        {/* Glow effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.3, 0], scale: [0.5, 1.5, 2] }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute inset-0 rounded-full bg-emerald-300 blur-2xl"
        />

        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" className="relative z-10">
          <motion.circle
            cx="48"
            cy="48"
            r="44"
            stroke="#10b981"
            strokeWidth="3"
            fill="none"
            variants={circleVariants}
            initial="hidden"
            animate="visible"
          />
          <motion.circle
            cx="48"
            cy="48"
            r="44"
            fill="#ecfdf5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.3 }}
          />
          <motion.path
            d="M30 48L43 61L66 35"
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            variants={checkVariants}
            initial="hidden"
            animate="visible"
          />
        </svg>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="text-2xl font-bold text-slate-900 mb-2"
      >
        Form Submitted Successfully!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="text-slate-500 mb-8 max-w-sm"
      >
        Thank you{personalInfo.fullName ? `, ${personalInfo.fullName.split(' ')[0]}` : ''}! Your information has been received and processed.
      </motion.p>

      {/* Submitted data summary */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="w-full max-w-md rounded-2xl bg-slate-50 border border-slate-100 p-6 mb-8 text-left"
      >
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Submission Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Name</span>
            <span className="text-xs font-medium text-slate-900">{formData.personalInfo.fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Email</span>
            <span className="text-xs font-medium text-slate-900">{formData.personalInfo.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Location</span>
            <span className="text-xs font-medium text-slate-900">
              {formData.addressInfo.city}, {formData.addressInfo.country}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Username</span>
            <span className="text-xs font-medium text-slate-900">{formData.accountSetup.username}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.4 }}
      >
        <Button variant="primary" size="lg" onClick={resetForm}>
          Start New Form
        </Button>
      </motion.div>
    </motion.div>
  );
}
