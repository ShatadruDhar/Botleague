import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'pill';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  fullWidth?: boolean;
  small?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:opacity-90',
  ghost: 'border border-white bg-transparent text-white hover:opacity-90',
  outline: 'border border-white bg-transparent text-white hover:opacity-90',
  pill: 'rounded-full bg-accent px-3.5 py-1.5 text-[10px] hover:opacity-90',
};

export function Button({
  variant = 'primary',
  children,
  fullWidth = false,
  small = false,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center rounded font-bold uppercase tracking-wide transition-opacity disabled:cursor-not-allowed disabled:opacity-60',
        small ? 'px-4 py-2 text-[11px]' : 'px-6 py-3 text-[13px]',
        fullWidth ? 'w-full' : '',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  children,
  fullWidth = false,
  small = false,
  className = '',
  onClick,
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  fullWidth?: boolean;
  small?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center rounded font-bold uppercase tracking-wide transition-opacity',
        small ? 'px-4 py-2 text-[11px]' : 'px-6 py-3 text-[13px]',
        fullWidth ? 'w-full' : '',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </a>
  );
}

export function Spinner() {
  return (
    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
  );
}
