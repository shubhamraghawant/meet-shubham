import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          className="fixed bottom-20 right-5 z-50 flex items-center gap-2 rounded-full border border-theme bg-zinc-900/92 px-4 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-md lg:bottom-6 dark:bg-white/95 dark:text-zinc-950"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
