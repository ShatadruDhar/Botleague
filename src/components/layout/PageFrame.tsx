import type { ReactNode } from 'react';

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-primary">
      <div className="w-full border-x border-highlight/40">{children}</div>
    </div>
  );
}
