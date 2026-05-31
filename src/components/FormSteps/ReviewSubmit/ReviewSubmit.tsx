import { motion } from 'framer-motion';
import { useFormContext } from '../../../context/FormContext';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex justify-between items-start py-2.5">
      <span className="text-sm text-slate-500 shrink-0">{label}</span>
      <span className="text-sm font-medium text-slate-900 text-right ml-4">{value || '—'}</span>
    </div>
  );
}

interface SectionCardProps {
  title: string;
  stepNumber: number;
  children: React.ReactNode;
  onEdit: () => void;
}

function SectionCard({ title, stepNumber, children, onEdit }: SectionCardProps) {
  return (
    <motion.div
      variants={item}
      className="rounded-2xl border border-slate-100 bg-white overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50/50 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
            {stepNumber}
          </div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        </div>
        <button
          onClick={onEdit}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 bg-transparent border-0 cursor-pointer transition-colors px-2 py-1 rounded-lg hover:bg-indigo-50"
        >
          Edit
        </button>
      </div>
      <div className="px-5 py-2 divide-y divide-slate-50">{children}</div>
    </motion.div>
  );
}

export function ReviewSubmit() {
  const { formData, setStep } = useFormContext();
  const { personalInfo, addressInfo, accountSetup } = formData;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
      <motion.div variants={item}>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Review & Submit</h2>
          <p className="text-sm text-slate-500 mt-1.5">Please verify your information before submitting.</p>
        </div>
      </motion.div>

      <SectionCard title="Personal Information" stepNumber={1} onEdit={() => setStep(1)}>
        <InfoRow label="Full Name" value={personalInfo.fullName} />
        <InfoRow label="Email" value={personalInfo.email} />
        <InfoRow label="Phone" value={personalInfo.phone} />
      </SectionCard>

      <SectionCard title="Address Information" stepNumber={2} onEdit={() => setStep(2)}>
        <InfoRow label="Country" value={addressInfo.country} />
        <InfoRow label="City" value={addressInfo.city} />
        <InfoRow label="Street Address" value={addressInfo.streetAddress} />
        <InfoRow label="Postal Code" value={addressInfo.postalCode} />
      </SectionCard>

      <SectionCard title="Account Setup" stepNumber={3} onEdit={() => setStep(3)}>
        <InfoRow label="Username" value={accountSetup.username} />
        <InfoRow label="Password" value={'•'.repeat(accountSetup.password.length)} />
      </SectionCard>
    </motion.div>
  );
}
