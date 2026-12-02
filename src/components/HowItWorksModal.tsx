import React, { useEffect } from 'react';
import { X, ShieldCheck, Package, Truck, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoKwikBadge } from './BrandMark';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HOW_STEPS = [
  {
    number: '01',
    title: 'Authorise your payment through UPI.',
    detail: 'Confirm a ₹1,499 Pay After Delivery authorisation in your UPI app. Your balance stays untouched.',
    icon: ShieldCheck,
  },
  {
    number: '02',
    title: 'We ship your order.',
    detail: 'AVA STUDIO packs and dispatches your parcel right away with real-time shipment tracking.',
    icon: Package,
  },
  {
    number: '03',
    title: 'Receive your parcel.',
    detail: 'Verify delivery at your doorstep just like Cash on Delivery — with zero cash hassle.',
    icon: Truck,
  },
  {
    number: '04',
    title: 'Payment is collected only after successful delivery.',
    detail: 'Only once your order is marked delivered is your authorised payment processed.',
    icon: CheckCircle2,
  },
];

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-it-works-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-[#000428]/50 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-white rounded-2xl border border-[#E7EAF0] shadow-xl overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-[#E7EAF0] flex items-center justify-between gap-4 bg-[#EFF5FA]/60">
              <div>
                <div className="mb-1">
                  <GoKwikBadge compact />
                </div>
                <h2
                  id="how-it-works-title"
                  className="text-lg font-bold text-[#000428] tracking-tight"
                >
                  How Pay After Delivery Works
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg border border-[#E7EAF0] bg-white hover:bg-[#F7F8FA] flex items-center justify-center text-[#7B8492] hover:text-[#17212F] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-4">
                {HOW_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.number} className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-[#EFF5FA] border border-[#D8E5F2] flex items-center justify-center shrink-0 text-[#004B8D]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#17212F]">
                          <span className="text-[#004B8D] font-mono mr-1.5">{step.number}.</span>
                          {step.title}
                        </p>
                        <p className="text-xs text-[#7B8492] mt-0.5 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F8FA] border border-[#E7EAF0]">
                <p className="text-xs text-[#7B8492] leading-relaxed">
                  Payment authorisation and subsequent debit are subject to supported payment mechanisms and partner terms.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-[#004B8D] hover:bg-[#003B70] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Got it, back to checkout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
