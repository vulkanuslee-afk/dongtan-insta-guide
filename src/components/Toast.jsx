import { CheckCircle2 } from 'lucide-react';

export function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-md items-center justify-center md:bottom-8"
    >
      <div className="animate-fade-up flex items-center gap-2.5 rounded-2xl bg-[#222222] px-5 py-3.5 text-sm font-medium text-white shadow-xl">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7AD193]" />
        <span>{message}</span>
      </div>
    </div>
  );
}
