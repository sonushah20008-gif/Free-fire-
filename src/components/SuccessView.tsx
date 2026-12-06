import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { FreeFireDiamondIcon } from './FreeFireDiamond';

export interface CompletedTransaction {
  orderId: string;
  playerId: string;
  playerName: string;
  itemLabel: string;
  diamondsAdded: number;
  paymentMethodName: string;
  priceLabel: string;
  timestamp: string;
}

interface SuccessViewProps {
  phase: 'loading' | 'success';
  transaction: CompletedTransaction;
  onDone: () => void;
}

export function SuccessView({ phase, transaction, onDone }: SuccessViewProps) {
  if (phase === 'loading') {
    return (
      <div className="min-h-[calc(100vh-52px)] bg-[#F7F8FA] flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="w-full max-w-md bg-white rounded-2xl border border-gray-200/80 shadow-sm p-8 text-center"
        >
          <div className="relative mx-auto w-20 h-20 flex items-center justify-center mb-5">
            <Loader2 className="w-20 h-20 text-[#D81B24] animate-spin" strokeWidth={2} />
            <div className="absolute inset-0 flex items-center justify-center">
              <FreeFireDiamondIcon size={34} />
            </div>
          </div>

          <h2 className="font-display font-bold text-xl text-[#1E2430]">
            Sending Diamonds...
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Processing top-up for Player ID{' '}
            <span className="font-semibold text-gray-800 tabular-nums">
              {transaction.playerId}
            </span>
          </p>

          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-50 border border-sky-200/70">
            <FreeFireDiamondIcon size={20} />
            <span className="font-display font-bold text-base text-slate-900 tabular-nums">
              +{transaction.diamondsAdded.toLocaleString()} Diamonds
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#F7F8FA] flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden"
      >
        {/* Top Success Banner */}
        <div className="px-6 pt-7 pb-5 text-center border-b border-gray-100">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-3.5">
            <CheckCircle2 className="w-9 h-9 text-emerald-600" strokeWidth={2.2} />
          </div>

          <h2 className="font-display font-bold text-2xl text-[#1E2430]">
            Top-Up Successful!
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Your Free Fire diamonds have been sent to your account.
          </p>

          {/* Highlighted Diamond Credit Box */}
          <div className="mt-5 rounded-xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200 px-4 py-3.5 flex items-center justify-center gap-3">
            <FreeFireDiamondIcon size={36} />
            <div className="text-left">
              <div className="font-display font-extrabold text-xl text-[#1E2430] leading-tight tabular-nums">
                +{transaction.diamondsAdded.toLocaleString()} Diamonds
              </div>
              {transaction.itemLabel && (
                <div className="text-xs font-medium text-sky-700 mt-0.5">
                  {transaction.itemLabel}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Receipt Details */}
        <div className="px-6 py-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-gray-500">Player ID</span>
            <span className="font-semibold text-[#1E2430] tabular-nums">
              {transaction.playerId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-gray-500">Nickname</span>
            <span className="font-semibold text-[#1E2430]">{transaction.playerName}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-gray-500">Payment Method</span>
            <span className="font-semibold text-[#1E2430]">{transaction.paymentMethodName}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-gray-500">Order ID</span>
            <span className="font-mono text-xs font-semibold text-gray-700 tabular-nums">
              {transaction.orderId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-gray-500">Total Paid</span>
            <span className="font-bold text-[#D81B24] tabular-nums">
              {transaction.priceLabel}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-1 border-t border-gray-100">
            <span className="text-gray-500">Status</span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
              Completed
            </span>
          </div>
        </div>

        {/* Done Button - Immediate return to main screen without loading */}
        <div className="px-6 pb-6 pt-2">
          <button
            type="button"
            onClick={onDone}
            className="w-full h-12 rounded-xl bg-[#D81B24] hover:bg-[#B9151D] active:scale-[0.99] text-white font-display font-bold text-base transition-all cursor-pointer shadow-sm"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
}
