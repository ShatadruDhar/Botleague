import { useState, type FormEvent } from 'react';
import { Button, Spinner } from './ui/Button';
import { validateSignupForm, type FormErrors } from '../utils/validation';

const forms = [
  { id: 'judge', title: 'BECOME A JUDGE' },
  { id: 'volunteer', title: 'VOLUNTEER' },
  { id: 'community', title: 'COMMUNITY MEMBER' },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
}

const emptyForm: FormState = { name: '', email: '', phone: '' };

export function EcosystemForms() {
  return (
    <section id="ecosystem" className="bg-alt py-16 md:py-20">
      <div className="px-8">
        <h2 className="mb-10 text-center text-[clamp(22px,3vw,32px)] font-bold uppercase">
          JOIN THE ECOSYSTEM
        </h2>
        <div id="community" className="grid gap-6 md:grid-cols-3">
          {forms.map((form) => (
            <SignupFormCard key={form.id} title={form.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SignupFormCard({ title }: { title: string }) {
  const [values, setValues] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateSignupForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setValues(emptyForm);
      setErrors({});
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-5 text-base font-bold uppercase">{title}</h3>
        <div className="rounded-lg border border-[#00C853]/30 bg-[#00C853]/10 p-3 text-center text-xs text-[#00C853]">
          Thank you! Your sign-up was successful.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h3 className="mb-5 text-base font-bold uppercase">{title}</h3>
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <Field
          name="name"
          placeholder="NAME"
          value={values.name}
          error={errors.name}
          onChange={(v) => setValues((prev) => ({ ...prev, name: v }))}
          onClearError={() => setErrors((prev) => ({ ...prev, name: undefined }))}
        />
        <Field
          name="email"
          placeholder="EMAIL"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(v) => setValues((prev) => ({ ...prev, email: v }))}
          onClearError={() => setErrors((prev) => ({ ...prev, email: undefined }))}
        />
        <Field
          name="phone"
          placeholder="PHONE"
          type="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => setValues((prev) => ({ ...prev, phone: v }))}
          onClearError={() => setErrors((prev) => ({ ...prev, phone: undefined }))}
        />
        <Button type="submit" fullWidth disabled={loading} className="mt-1">
          {loading ? <Spinner /> : 'SIGN UP'}
        </Button>
      </form>
    </div>
  );
}

function Field({
  name,
  placeholder,
  value,
  error,
  onChange,
  onClearError,
  type = 'text',
}: {
  name: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onClearError: () => void;
  type?: string;
}) {
  return (
    <div>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          if (error) onClearError();
        }}
        className={[
          'h-10 w-full rounded border bg-input px-3 text-xs uppercase tracking-wide text-white outline-none placeholder:text-secondary focus:border-accent',
          error ? 'border-red-500' : 'border-input-border',
        ].join(' ')}
      />
      {error && <span className="mt-1 block min-h-4 text-[11px] text-red-500">{error}</span>}
    </div>
  );
}
