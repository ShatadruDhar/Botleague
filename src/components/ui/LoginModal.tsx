import { Button } from './Button';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-border bg-card p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id="login-modal-title" className="text-lg font-bold">
            LOGIN
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-secondary transition-colors hover:text-white"
            aria-label="Close login modal"
          >
            ✕
          </button>
        </div>
        <p className="mb-6 text-sm text-secondary">
          Frontend-only demo. Connect your account system here in production.
        </p>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          <input
            type="email"
            placeholder="Email"
            className="h-10 w-full rounded border border-input-border bg-input px-3 text-sm text-white outline-none placeholder:text-secondary focus:border-accent"
          />
          <input
            type="password"
            placeholder="Password"
            className="h-10 w-full rounded border border-input-border bg-input px-3 text-sm text-white outline-none placeholder:text-secondary focus:border-accent"
          />
          <Button type="submit" fullWidth>
            LOGIN
          </Button>
        </form>
      </div>
    </div>
  );
}
