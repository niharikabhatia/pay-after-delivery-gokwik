import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { UpiAppId } from '../types';
import { DEMO_ORDER, UPI_APPS, formatINR } from '../data/demoData';
import { GoKwikBadge, UpiAppIcon } from './BrandMark';

interface ScreenAuthorisationProps {
  selectedUpiApp: UpiAppId;
  onSelectUpiApp: (app: UpiAppId) => void;
  isAuthorised: boolean;
  onAuthoriseSuccess: () => void;
  onContinueToConfirmation: () => void;
  onBackToCheckout: () => void;
}

export const ScreenAuthorisation: React.FC<ScreenAuthorisationProps> = ({
  selectedUpiApp,
  onSelectUpiApp,
  isAuthorised,
  onAuthoriseSuccess,
  onContinueToConfirmation,
  onBackToCheckout,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  const activeApp = UPI_APPS.find((a) => a.id === selectedUpiApp) ?? UPI_APPS[0];

  useEffect(() => {
    if (!isProcessing) return;
    const t1 = window.setTimeout(() => setProcessingStep(1), 550);
    const t2 = window.setTimeout(() => setProcessingStep(2), 1100);
    const t3 = window.setTimeout(() => {
      setIsProcessing(false);
      onAuthoriseSuccess();
    }, 1700);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isProcessing, onAuthoriseSuccess]);

  const handleAuthoriseClick = () => {
    if (isProcessing || isAuthorised) return;
    setProcessingStep(0);
    setIsProcessing(true);
  };

  const processingMessages = [
    `Opening secure request in ${activeApp.name}...`,
    `Verifying Pay After Delivery mandate (${formatINR(DEMO_ORDER.total)})...`,
    'Confirming ₹0 immediate debit...',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[760px] mx-auto px-4 sm:px-6 py-8 sm:py-10"
    >
      {/* Top GoKwik Authorisation Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCheckout}
          disabled={isProcessing}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#004B8D] hover:text-[#000428] disabled:opacity-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to checkout</span>
        </button>

        <div className="flex items-center gap-2.5">
          <GoKwikBadge size="md" />
          <span className="text-[#D6D9DF]">|</span>
          <span className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#004B8D]">
            SECURE PAYMENT AUTHORISATION
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-[10px] border border-[#E5E5E5] overflow-hidden shadow-xs">
        <div className="px-6 sm:px-8 py-6 border-b border-[#E5E5E5] bg-[#EFF5FA]/60">
          <h1 className="font-display text-[22px] sm:text-[25px] font-bold text-[#000428] tracking-tight text-balance">
            One quick step before we ship your order.
          </h1>
          <p className="text-[14px] text-[#515C6C] mt-1.5">
            Authorise your payment now. Your money will be collected only after successful delivery.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Payment Summary Box */}
          <div className="rounded-[8px] border border-[#E5E5E5] bg-[#FAFAFA] p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#E5E5E5]">
              <div>
                <p className="text-[11px] font-medium text-[#7B8492]">Merchant</p>
                <p className="text-[14px] font-bold text-[#000428] mt-0.5">{DEMO_ORDER.merchant}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#7B8492]">Order amount</p>
                <p className="text-[14px] font-bold text-[#000428] tabular-nums mt-0.5">
                  {formatINR(DEMO_ORDER.total)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#7B8492]">Payment mode</p>
                <p className="text-[14px] font-semibold text-[#004B8D] mt-0.5">
                  Pay After Delivery
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#7B8492]">Current debit</p>
                <p className="text-[14px] font-bold text-[#004B8D] tabular-nums mt-0.5">₹0</p>
              </div>
            </div>

            {/* Distinct Authorisation vs Debit Statuses */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                className={`rounded-[6px] px-3.5 py-2.5 border flex items-center justify-between gap-2 transition-colors ${
                  isAuthorised
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-[#FFFDF2] border-[#EDCE4D]'
                }`}
              >
                <span className="text-[11px] font-semibold tracking-[0.04em] text-[#515C6C]">
                  UPI AUTHORISATION
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[12px] font-bold ${
                    isAuthorised ? 'text-emerald-700' : 'text-[#8B6B00]'
                  }`}
                >
                  {isAuthorised ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>SUCCESSFUL</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5" />
                      <span>PENDING</span>
                    </>
                  )}
                </span>
              </div>

              <div className="rounded-[6px] px-3.5 py-2.5 bg-white border border-[#E5E5E5] flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.04em] text-[#515C6C]">
                  PAYMENT DEBIT
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#004B8D]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isAuthorised ? 'NOT YET DEBITED' : 'NOT YET PROCESSED'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Selection vs Processing vs Authorised */}
          {!isAuthorised ? (
            <>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-[14px] font-semibold text-[#17212F]">
                    Select your UPI app to authorise
                  </h2>
                  <span className="text-[12px] text-[#7B8492]">No UPI PIN required in demo</span>
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  role="radiogroup"
                  aria-label="UPI app selection"
                >
                  {UPI_APPS.map((app) => {
                    const isSelected = selectedUpiApp === app.id;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={isProcessing}
                        onClick={() => onSelectUpiApp(app.id)}
                        className={`text-left rounded-[8px] border p-4 transition-all cursor-pointer disabled:opacity-60 ${
                          isSelected
                            ? 'border-[#004B8D] bg-[#EFF5FA] ring-1 ring-[#004B8D]'
                            : 'border-[#D6D9DF] bg-white hover:border-[#A8B2C1]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <UpiAppIcon appId={app.id} />
                          <span
                            className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'border-[#004B8D] bg-[#004B8D]'
                                : 'border-[#B8C1CE] bg-white'
                            }`}
                          >
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </div>
                        <p className="text-[14px] font-semibold text-[#17212F]">{app.name}</p>
                        <p className="text-[12px] text-[#7B8492] font-mono truncate mt-0.5">
                          {app.handle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {isProcessing ? (
                <div className="rounded-[8px] border border-[#C9DCF0] bg-[#EFF5FA] p-6 flex flex-col items-center text-center">
                  <Loader2 className="w-7 h-7 text-[#004B8D] animate-spin mb-3" />
                  <p className="text-[14px] font-semibold text-[#000428]">
                    {processingMessages[processingStep]}
                  </p>
                  <p className="text-[12px] text-[#515C6C] mt-1">
                    Simulated UPI authorisation · ₹0 is being deducted
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleAuthoriseClick}
                    className="w-full h-[50px] px-6 rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Authorise Payment</span>
                  </button>
                  <p className="text-center text-[12px] text-[#7B8492]">
                    Demonstration prototype only. No real UPI PIN, bank credentials, or payment APIs are used.
                  </p>
                </div>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[8px] border border-emerald-200 bg-emerald-50/60 p-6 text-center"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 className="w-8 h-8" />
              </motion.div>

              <h2 className="text-[19px] font-bold text-[#000428]">
                Payment authorised successfully!
              </h2>
              <p className="text-[14px] text-[#17212F] mt-1.5">
                Your order is confirmed. No money has been deducted yet.
              </p>

              <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#515C6C] bg-white px-4 py-2 rounded-[6px] border border-[#E5E5E5]">
                <span>
                  Authorised via <strong className="text-[#17212F]">{activeApp.name}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Mandate:{' '}
                  <strong className="text-[#17212F] tabular-nums">
                    {formatINR(DEMO_ORDER.total)}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Debited now: <strong className="text-[#004B8D] tabular-nums">₹0</strong>
                </span>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onContinueToConfirmation}
                  className="w-full sm:w-auto px-7 h-[48px] rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Continue to Order Confirmation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
