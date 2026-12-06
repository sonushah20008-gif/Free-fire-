import { useState, type FormEvent } from 'react';
import { X, Plus } from 'lucide-react';
import { FreeFireDiamondIcon } from './FreeFireDiamond';

interface AddDiamondModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPack: (amount: number) => void;
}

const QUICK_AMOUNTS = [50, 500, 1500, 3000, 10000, 25000];

export function AddDiamondModal({ isOpen, onClose, onAddPack }: AddDiamondModalProps) {
  const [customValue, setCustomValue] = useState('500');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(customValue.replace(/,/g, ''), 10);
    if (isNaN(parsed) || parsed < 1) {
      setError('Please enter at least 1 diamond.');
      return;
    }
    if (parsed > 999999) {
      setError('Maximum custom pack is 999,999 diamonds.');
      return;
    }
    setError('');
    onAddPack(parsed);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-diamond-title"
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Mobile grab handle */}
        <div className="sm:hidden flex justify-center pt-2.5">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        <div className="px-5 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FreeFireDiamondIcon size={24} />
            <h2 id="add-diamond-title" className="font-display font-bold text-lg text-[#1E2430]">
              Add Diamond
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label
              htmlFor="custom-diamond-input"
              className="block text-xs font-semibold text-gray-600 mb-1.5"
            >
              Enter Diamond Amount
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-3.5 pointer-events-none">
                <FreeFireDiamondIcon size={22} />
              </div>
              <input
                id="custom-diamond-input"
                type="number"
                min={1}
                max={999999}
                value={customValue}
                onChange={(e) => {
                  setCustomValue(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. 500"
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-300 text-base font-bold text-[#1E2430] tabular-nums focus:outline-none focus:border-[#D81B24] focus:ring-2 focus:ring-[#D81B24]/15"
                autoFocus
              />
            </div>
            {error && <p className="mt-1.5 text-xs font-medium text-[#D81B24]">{error}</p>}
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Quick Select</p>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_AMOUNTS.map((amt) => {
                const isSelected = Number(customValue) === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setCustomValue(String(amt));
                      setError('');
                    }}
                    className={`h-11 rounded-lg border px-2.5 flex items-center justify-center gap-1.5 text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D81B24] bg-red-50 text-[#D81B24]'
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-[#1E2430]'
                    }`}
                  >
                    <FreeFireDiamondIcon size={16} />
                    <span>{amt.toLocaleString()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-1 flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-xl bg-[#D81B24] hover:bg-[#B9151D] text-white text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Diamond</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
