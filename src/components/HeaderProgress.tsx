import React from 'react';
import { Check, Lock, RotateCcw, ShoppingBag } from 'lucide-react';
import { ScreenStep } from '../types';
import { GoKwikBadge } from './BrandMark';

interface HeaderProgressProps {
  currentScreen: ScreenStep;
  onReset: () => void;
}

const STEPS: Array<{ key: ScreenStep; label: string; shortLabel: string }> = [
  { key: 'checkout', label: 'CHECKOUT', shortLabel: 'Checkout' },
  { key: 'authorisation', label: 'AUTHORISATION', shortLabel: 'Authorise' },
  { key: 'confirmation', label: 'ORDER CONFIRMED', shortLabel: 'Confirmed' },
  { key: 'tracking', label: 'DELIVERY', shortLabel: 'Delivery' },
  { key: 'payment_complete', label: 'PAYMENT COMPLETE', shortLabel: 'Paid' },
];

export const HeaderProgress: React.FC<HeaderProgressProps> = ({
  currentScreen,
  onReset,
}) => {
  const activeIndex = STEPS.findIndex((s) => s.key === currentScreen);

  return (
    <header className="bg-white border-b border-[#E5E5E5] sticky top-0 z-30">
      {/* Shopify-style Merchant Header */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onReset}
          className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004B8D] rounded-md cursor-pointer"
          title="Return to Checkout"
        >
          <span className="font-display block text-[19px] sm:text-[21px] font-semibold tracking-[0.16em] text-[#000428] whitespace-nowrap">
            AVA STUDIO
          </span>
        </button>

        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-xs text-[#7B8492] whitespace-nowrap">
            <Lock className="w-3.5 h-3.5 text-[#004B8D]" />
            <span>Secure checkout</span>
          </div>

          <div className="h-4 w-px bg-[#E5E5E5] hidden md:block" />

          <div className="flex items-center gap-2 text-xs text-[#7B8492] whitespace-nowrap">
            <span className="hidden sm:inline">Powered by</span>
            <GoKwikBadge size="sm" />
          </div>

          <button
            type="button"
            onClick={onReset}
            aria-label="Cart and restart checkout"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#004B8D] hover:text-[#000428] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {currentScreen === 'checkout' ? (
              <ShoppingBag className="w-[18px] h-[18px]" />
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#F7F8FA] hover:bg-[#EFF5FA] border border-[#E5E5E5] text-[#17212F]">
                <RotateCcw className="w-3.5 h-3.5 text-[#004B8D]" />
                <span>Restart</span>
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Compact 5-Step Journey Breadcrumb Strip */}
      <div className="bg-[#FAFAFA] border-t border-[#EAEAEA]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-2.5 overflow-x-auto">
          <nav
            aria-label="Order and payment progress"
            className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3 min-w-max"
          >
            {STEPS.map((step, index) => {
              const isCompleted = index < activeIndex;
              const isCurrent = index === activeIndex;

              return (
                <React.Fragment key={step.key}>
                  <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-semibold tabular-nums transition-colors ${
                        isCompleted
                          ? 'bg-[#004B8D] text-white'
                          : isCurrent
                          ? 'bg-[#000428] text-[#EDCE4D]'
                          : 'bg-[#E7EAF0] text-[#7B8492]'
                      }`}
                    >
                      {isCompleted ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : index + 1}
                    </span>
                    <span
                      className={`text-[11px] tracking-[0.05em] font-semibold transition-colors ${
                        isCurrent
                          ? 'text-[#004B8D]'
                          : isCompleted
                          ? 'text-[#17212F]'
                          : 'text-[#7B8492] font-medium'
                      }`}
                    >
                      <span className="hidden md:inline">{step.label}</span>
                      <span className="md:hidden">{step.shortLabel}</span>
                    </span>
                  </div>

                  {index < STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`text-xs select-none ${
                        index < activeIndex ? 'text-[#004B8D]' : 'text-[#C6CDD8]'
                      }`}
                    >
                      →
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
