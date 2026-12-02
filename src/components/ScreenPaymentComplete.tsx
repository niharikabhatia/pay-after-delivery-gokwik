import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Loader2,
  PackageCheck,
  Printer,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomerDetails, UpiAppId } from '../types';
import {
  DEMO_ORDER,
  PARCEL_IMAGE_PATH,
  PRODUCT_IMAGE_PATH,
  UPI_APPS,
  formatINR,
} from '../data/demoData';
import { GoKwikBadge } from './BrandMark';

interface ScreenPaymentCompleteProps {
  customer: CustomerDetails;
  selectedUpiApp: UpiAppId;
  onStartAgain: () => void;
}

export const ScreenPaymentComplete: React.FC<ScreenPaymentCompleteProps> = ({
  customer,
  selectedUpiApp,
  onStartAgain,
}) => {
  const [isCollecting, setIsCollecting] = useState(true);
  const [parcelImgError, setParcelImgError] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const upiApp = UPI_APPS.find((a) => a.id === selectedUpiApp) ?? UPI_APPS[0];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsCollecting(false);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showReceiptModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowReceiptModal(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showReceiptModal]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-10"
    >
      <AnimatePresence mode="wait">
        {isCollecting ? (
          <motion.div
            key="collecting"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-[10px] border border-[#E5E5E5] p-10 sm:p-14 text-center max-w-xl mx-auto"
          >
            <div className="w-16 h-16 rounded-xl bg-[#EFF5FA] border border-[#C9DCF0] flex items-center justify-center mx-auto mb-5">
              <Loader2 className="w-8 h-8 text-[#004B8D] animate-spin" />
            </div>
            <div className="mb-3 flex justify-center">
              <GoKwikBadge size="md" />
            </div>
            <h1 className="font-display text-[20px] font-bold text-[#000428]">
              Collecting authorised payment...
            </h1>
            <p className="text-[14px] text-[#7B8492] mt-2">
              Order #{DEMO_ORDER.orderId} has been marked delivered. Processing{' '}
              <span className="font-semibold text-[#17212F] tabular-nums">
                {formatINR(DEMO_ORDER.total)}
              </span>{' '}
              via {upiApp.name}.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="completed"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* Main Celebration Card */}
            <div className="bg-white rounded-[10px] border border-[#E5E5E5] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                {/* Left Copy & 2 Distinct Status Steps */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <GoKwikBadge size="md" />
                      <span className="text-[12px] text-[#7B8492]">· Pay After Delivery</span>
                    </div>

                    <h1 className="font-display text-[24px] sm:text-[28px] font-bold text-[#000428] tracking-tight text-balance">
                      DELIVERED. PAYMENT COMPLETE.
                    </h1>
                    <p className="text-[15px] text-[#515C6C] mt-1">
                      Hope you love your new look!
                    </p>

                    {/* Two Distinct Status Steps */}
                    <div className="mt-6 space-y-3">
                      <div className="rounded-[8px] bg-[#EFF5FA] border border-[#C9DCF0] px-4 py-3.5 flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-[#004B8D] text-white flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[14px] font-semibold text-[#000428]">
                            1. Order successfully delivered.
                          </p>
                          <p className="text-[12px] text-[#515C6C]">
                            Delivered to {customer.fullName} · 3 Dec, 01:12 PM
                          </p>
                        </div>
                      </div>

                      <div className="rounded-[8px] bg-emerald-50 border border-emerald-200 px-4 py-3.5 flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[14px] font-semibold text-[#000428]">
                            2. Payment successfully collected.
                          </p>
                          <p className="text-[12px] text-emerald-800">
                            {formatINR(DEMO_ORDER.total)} settled via {upiApp.name} after delivery
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 pt-5 border-t border-[#EAEAEA] text-[13px] text-[#17212F] leading-relaxed">
                    You chose <strong className="text-[#004B8D]">Pay After Delivery</strong>. You received your parcel first, and your payment was collected after successful delivery.
                  </p>
                </div>

                {/* Right Delivery Illustration */}
                <div className="md:col-span-5 bg-[#FAFAFA] border-t md:border-t-0 md:border-l border-[#E5E5E5] relative min-h-[220px]">
                  {!parcelImgError ? (
                    <img
                      src={PARCEL_IMAGE_PATH}
                      alt="Delivered AVA STUDIO parcel on doorstep"
                      referrerPolicy="no-referrer"
                      onError={() => setParcelImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFF5FA] to-[#E7EAF0]">
                      <PackageCheck className="w-12 h-12 text-[#004B8D] mb-2" />
                      <p className="text-sm font-semibold text-[#000428]">Parcel Delivered</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Receipt Card */}
            <section className="bg-white rounded-[10px] border border-[#E5E5E5] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAEAEA]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#004B8D]" />
                  <h2 className="text-[16px] font-semibold text-[#000428]">Payment Receipt</h2>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-[4px]">
                  PAYMENT STATUS: SUCCESSFUL
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 text-[14px]">
                <div>
                  <dt className="text-[12px] text-[#7B8492]">Merchant</dt>
                  <dd className="font-bold text-[#000428] mt-0.5">{DEMO_ORDER.merchant}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#7B8492]">Order ID</dt>
                  <dd className="font-mono font-semibold text-[#17212F] mt-0.5">
                    {DEMO_ORDER.orderId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#7B8492]">Amount</dt>
                  <dd className="font-bold text-[#000428] tabular-nums mt-0.5">
                    {formatINR(DEMO_ORDER.total)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#7B8492]">Payment method</dt>
                  <dd className="font-semibold text-[#17212F] mt-0.5">
                    UPI ({upiApp.name})
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#7B8492]">Payment status</dt>
                  <dd className="font-bold text-emerald-700 mt-0.5">SUCCESSFUL</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#7B8492]">Payment reference</dt>
                  <dd className="font-mono font-semibold text-[#004B8D] mt-0.5">
                    {DEMO_ORDER.paymentReference}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 pt-6 border-t border-[#EAEAEA] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowReceiptModal(true)}
                  className="px-6 h-[48px] rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Order Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={onStartAgain}
                  className="px-6 h-[48px] rounded-[6px] border border-[#D6D9DF] bg-[#FAFAFA] hover:bg-[#EFF5FA] text-[#17212F] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-[#004B8D]" />
                  <span>Start Again</span>
                </button>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Order Receipt Modal */}
      <AnimatePresence>
        {showReceiptModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-receipt-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#000428]/50 backdrop-blur-[2px]"
              onClick={() => setShowReceiptModal(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white rounded-[10px] border border-[#E5E5E5] shadow-xl overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#004B8D]">
                      AVA STUDIO · Tax Invoice &amp; Receipt
                    </span>
                    <GoKwikBadge size="sm" />
                  </div>
                  <h2 id="order-receipt-title" className="text-[18px] font-bold text-[#000428]">
                    Order #{DEMO_ORDER.orderId}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReceiptModal(false)}
                  aria-label="Close receipt"
                  className="w-9 h-9 rounded-[6px] border border-[#E5E5E5] bg-white hover:bg-[#F7F8FA] flex items-center justify-center text-[#7B8492] hover:text-[#17212F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5 text-[12px]">
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#EAEAEA]">
                  <img
                    src={PRODUCT_IMAGE_PATH}
                    alt={DEMO_ORDER.productName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-16 rounded-[6px] object-cover border border-[#E5E5E5] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-[#17212F]">
                      {DEMO_ORDER.productName}
                    </p>
                    <p className="text-[#7B8492] mt-0.5">
                      Size {DEMO_ORDER.size} · {DEMO_ORDER.colour} · Qty {DEMO_ORDER.quantity}
                    </p>
                  </div>
                  <p className="text-[14px] font-bold text-[#000428] tabular-nums">
                    {formatINR(DEMO_ORDER.total)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#EAEAEA]">
                  <div>
                    <p className="text-[#7B8492] mb-1">Delivered to</p>
                    <p className="font-semibold text-[#17212F]">{customer.fullName}</p>
                    <p className="text-[#515C6C] leading-relaxed mt-0.5">
                      {customer.houseNo}, {customer.street}, {customer.city}, {customer.state}{' '}
                      {customer.pinCode}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#7B8492] mb-1">Payment timeline</p>
                    <p className="text-[#17212F]">
                      <strong>Authorised:</strong> 2 Dec, 10:14 AM
                    </p>
                    <p className="text-[#17212F] mt-0.5">
                      <strong>Delivered:</strong> 3 Dec, 01:12 PM
                    </p>
                    <p className="text-emerald-700 font-semibold mt-0.5">
                      Debited: 3 Dec, 01:12 PM
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[#7B8492]">
                    <span>Shipping</span>
                    <span className="font-semibold text-[#004B8D]">FREE</span>
                  </div>
                  <div className="flex justify-between text-[14px] font-bold text-[#000428]">
                    <span>Total Paid via {upiApp.name}</span>
                    <span className="tabular-nums">{formatINR(DEMO_ORDER.total)}</span>
                  </div>
                  <div className="flex justify-between text-[#7B8492] pt-1">
                    <span>GoKwik Reference</span>
                    <span className="font-mono font-semibold text-[#17212F]">
                      {DEMO_ORDER.paymentReference}
                    </span>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex-1 h-[42px] px-4 rounded-[6px] border border-[#D6D9DF] bg-[#FAFAFA] hover:bg-[#EFF5FA] text-[#17212F] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Receipt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowReceiptModal(false)}
                    className="flex-1 h-[42px] px-4 rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
