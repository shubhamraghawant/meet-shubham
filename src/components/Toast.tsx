import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export interface ToastPayload {
  id: number;
  text: string;
}

interface ToastProps {
  toast: ToastPayload | null;
}

const TOAST_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Toast({ toast }: ToastProps) {
  return (
    <AnimatePresence mode="wait">
      {toast && (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.24, ease: TOAST_EASE }}
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-50 flex items-center gap-2 rounded-full border border-theme bg-zinc-900/92 px-4 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-md sm:right-5 lg:bottom-6 dark:bg-white/95 dark:text-zinc-950"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
          <span>{toast.text}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
