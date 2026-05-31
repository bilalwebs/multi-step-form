import { motion } from 'framer-motion';
import { Input } from '../../UI/Input';
import { useFormContext } from '../../../context/FormContext';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export function PersonalInfo() {
  const { formData, updatePersonalInfo, errors, setErrors } = useFormContext();
  const { fullName, email, phone } = formData.personalInfo;

  const handleChange = (field: keyof typeof formData.personalInfo, value: string) => {
    updatePersonalInfo({ ...formData.personalInfo, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Personal Information</h2>
          <p className="text-sm text-slate-500 mt-1.5">Let's start with your basic details.</p>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <Input
          label="Full Name"
          placeholder="John Doe"
          value={fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          error={errors.fullName}
          autoComplete="name"
        />
      </motion.div>

      <motion.div variants={item}>
        <Input
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
      </motion.div>

      <motion.div variants={item}>
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          error={errors.phone}
          autoComplete="tel"
          hint="Include country code for international numbers"
        />
      </motion.div>
    </motion.div>
  );
}
