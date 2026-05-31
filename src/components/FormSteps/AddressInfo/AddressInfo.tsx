import { motion } from 'framer-motion';
import { Input, Textarea } from '../../UI/Input';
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

const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
  'Australia', 'Japan', 'India', 'Brazil', 'Netherlands',
  'Sweden', 'Singapore', 'United Arab Emirates', 'Pakistan', 'Other',
];

export function AddressInfo() {
  const { formData, updateAddressInfo, errors, setErrors } = useFormContext();
  const { country, city, streetAddress, postalCode } = formData.addressInfo;

  const handleChange = (field: keyof typeof formData.addressInfo, value: string) => {
    updateAddressInfo({ ...formData.addressInfo, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Address Information</h2>
          <p className="text-sm text-slate-500 mt-1.5">Where can we reach you?</p>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <div className="space-y-1.5">
          <label htmlFor="country" className="block text-sm font-medium text-slate-700">
            Country
          </label>
          <select
            id="country"
            value={country}
            onChange={(e) => handleChange('country', e.target.value)}
            className={`
              block w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900
              transition-all duration-200 ease-out appearance-none cursor-pointer
              focus:outline-none focus:ring-2 focus:ring-offset-0
              ${
                errors.country
                  ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                  : 'border-slate-200 hover:border-slate-300 focus:border-indigo-400 focus:ring-indigo-100'
              }
            `}
          >
            <option value="">Select a country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.country && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-500 flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.country}
            </motion.p>
          )}
        </div>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="City"
          placeholder="New York"
          value={city}
          onChange={(e) => handleChange('city', e.target.value)}
          error={errors.city}
        />
        <Input
          label="Postal Code"
          placeholder="10001"
          value={postalCode}
          onChange={(e) => handleChange('postalCode', e.target.value)}
          error={errors.postalCode}
        />
      </motion.div>

      <motion.div variants={item}>
        <Textarea
          label="Street Address"
          placeholder="123 Main Street, Apt 4B"
          value={streetAddress}
          onChange={(e) => handleChange('streetAddress', e.target.value)}
          error={errors.streetAddress}
          rows={3}
        />
      </motion.div>
    </motion.div>
  );
}
