import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Home,
  MapPin,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  XCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomerDetails, OrderOutcome } from '../types';
import {
  DELIVERY_STAGES,
  DEMO_ORDER,
  PARCEL_IMAGE_PATH,
  formatINR,
} from '../data/demoData';
import { GoKwikBadge } from './BrandMark';

interface ScreenTrackingProps {
  customer: CustomerDetails;
  stageIndex: number;
  outcome: OrderOutcome;
  onAdvanceStage: () => void;
  onTriggerOutcome: (outcome: OrderOutcome) => void;
  onAutoAdvanceToPayment: () => void;
  onRestartDemo: () => void;
}

const STAGE_ICONS = [ShoppingBag, CheckCircle2, Package, Truck, MapPin, Home];

export const ScreenTracking: React.FC<ScreenTrackingProps> = ({
  customer,
  stageIndex,
  outcome,
  onAdvanceStage,
  onTriggerOutcome,
  onAutoAdvanceToPayment,
  onRestartDemo,
}) => {
  const [parcelImgError, setParcelImgError] = useState(false);

  const isOutForDelivery = outcome === 'active' && stageIndex === 4;
  const isDelivered = outcome === 'active' && stageIndex >= 5;

  useEffect(() => {
    if (!isDelivered) return;
    const timer = window.setTimeout(() => {
      onAutoAdvanceToPayment();
    }, 1850);
    return () => window.clearTimeout(timer);
  }, [isDelivered, onAutoAdvanceToPayment]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1040px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-5"
    >
      {/* Main Shopify Order Tracking Card */}
      <div className="bg-white rounded-[10px] border border-[#E5E5E5] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#7B8492] mb-1.5">
              <span className="font-mono font-semibold text-[#004B8D]">
                Order #{DEMO_ORDER.orderId}
              </span>
              <span aria-hidden="true">·</span>
              <span>{DEMO_ORDER.productName}</span>
              <span aria-hidden="true">·</span>
              <span>Expected: {DEMO_ORDER.expectedDelivery}</span>
            </div>
            <h1 className="font-display text-[22px] sm:text-[26px] font-bold text-[#000428] tracking-tight">
              {outcome === 'cancelled'
                ? 'Order Cancelled'
                : outcome === 'delivery_unsuccessful'
                ? 'Delivery Unsuccessful'
                : isDelivered
                ? 'Your order has been delivered!'
                : 'Your order is on its way!'}
            </h1>
          </div>

          {/* Live Payment Protection Strip */}
          <div className="rounded-[8px] bg-[#EFF5FA] border border-[#C9DCF0] px-4 py-3 shrink-0">
            <div className="flex items-center justify-between gap-4 mb-1">
              <GoKwikBadge size="sm" />
              <span className="text-[11px] font-bold text-[#004B8D] tabular-nums">
                {formatINR(DEMO_ORDER.total)} protected
              </span>
            </div>
            <p className="text-[12px] font-semibold text-[#17212F]">
              {outcome === 'active' && !isDelivered
                ? 'UPI Authorised · Payment Not Yet Debited'
                : outcome === 'active' && isDelivered
                ? 'Delivered · Initiating Authorised Debit'
                : 'Payment Status: NOT DEBITED'}
            </p>
          </div>
        </div>

        {/* ACTIVE SHIPMENT TRACKING FLOW */}
        {outcome === 'active' ? (
          <div className="pt-6 space-y-6">
            {/* Desktop Horizontal 6-Stage Tracker */}
            <div className="hidden md:grid md:grid-cols-6 gap-3 relative">
              {DELIVERY_STAGES.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx] ?? Package;
                const completed = idx <= stageIndex;
                const isCurrent = idx === stageIndex;

                return (
                  <div key={stage.key} className="relative flex flex-col">
                    {idx < DELIVERY_STAGES.length - 1 && (
                      <div
                        aria-hidden="true"
                        className={`absolute top-5 left-[calc(50%+20px)] right-[calc(-50%+20px)] h-0.5 transition-colors duration-300 ${
                          idx < stageIndex ? 'bg-[#004B8D]' : 'bg-[#E5E5E5]'
                        }`}
                      />
                    )}

                    <div className="flex flex-col items-center text-center">
                      <motion.div
                        initial={false}
                        animate={{ scale: isCurrent ? 1.08 : 1 }}
                        transition={{ duration: 0.2 }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 transition-colors ${
                          isCurrent
                            ? 'bg-[#004B8D] border-[#004B8D] text-white ring-4 ring-[#EFF5FA]'
                            : completed
                            ? 'bg-[#004B8D] border-[#004B8D] text-white'
                            : 'bg-white border-[#E5E5E5] text-[#7B8492]'
                        }`}
                      >
                        {completed && idx < stageIndex ? (
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </motion.div>

                      <p
                        className={`mt-3 text-[12px] font-semibold ${
                          completed ? 'text-[#000428]' : 'text-[#7B8492]'
                        }`}
                      >
                        {stage.label}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#004B8D] tabular-nums min-h-[16px]">
                        {completed ? stage.timestamp : 'Pending'}
                      </p>
                      <p className="mt-1 text-[11px] text-[#7B8492] leading-snug">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Vertical 6-Stage Timeline */}
            <div className="md:hidden space-y-4">
              {DELIVERY_STAGES.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx] ?? Package;
                const completed = idx <= stageIndex;
                const isCurrent = idx === stageIndex;

                return (
                  <div key={stage.key} className="flex gap-3.5 relative">
                    {idx < DELIVERY_STAGES.length - 1 && (
                      <div
                        aria-hidden="true"
                        className={`absolute left-[18px] top-9 bottom-[-16px] w-0.5 ${
                          idx < stageIndex ? 'bg-[#004B8D]' : 'bg-[#E5E5E5]'
                        }`}
                      />
                    )}
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center border shrink-0 z-10 ${
                        isCurrent
                          ? 'bg-[#004B8D] border-[#004B8D] text-white ring-4 ring-[#EFF5FA]'
                          : completed
                          ? 'bg-[#004B8D] border-[#004B8D] text-white'
                          : 'bg-white border-[#E5E5E5] text-[#7B8492]'
                      }`}
                    >
                      {completed && idx < stageIndex ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="pb-2">
                      <div className="flex items-center gap-2">
                        <p
                          className={`text-[14px] font-semibold ${
                            completed ? 'text-[#000428]' : 'text-[#7B8492]'
                          }`}
                        >
                          {stage.label}
                        </p>
                        <span className="text-[11px] text-[#004B8D] font-medium tabular-nums">
                          {completed ? stage.timestamp : 'Pending'}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#7B8492] mt-0.5">{stage.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stage 5: Out for Delivery Banner */}
            <AnimatePresence mode="wait">
              {isOutForDelivery && (
                <motion.div
                  key="out-for-delivery"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-[8px] bg-[#FFFDF2] border border-[#EDCE4D] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                >
                  <div className="w-24 h-18 rounded-[6px] overflow-hidden border border-[#E5E5E5] bg-white shrink-0">
                    {!parcelImgError ? (
                      <img
                        src={PARCEL_IMAGE_PATH}
                        alt="AVA Studio parcel out for delivery"
                        referrerPolicy="no-referrer"
                        onError={() => setParcelImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#EFF5FA] text-[#004B8D]">
                        <Package className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-[#000428]">
                      Your AVA Studio parcel is arriving today!
                    </p>
                    <p className="text-[13px] text-[#515C6C] mt-1">
                      Delivering to {customer.houseNo}, {customer.street}, {customer.city}. No cash needed at your doorstep — your authorised UPI payment of{' '}
                      <strong className="tabular-nums">{formatINR(DEMO_ORDER.total)}</strong> will only be collected after handover.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Stage 6: Delivered Celebration Animation */}
              {isDelivered && (
                <motion.div
                  key="delivered"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-[8px] bg-emerald-50 border border-emerald-200 p-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3"
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                  <h2 className="text-[18px] font-bold text-[#000428]">
                    Your order has been delivered!
                  </h2>
                  <p className="text-[13px] text-[#515C6C] mt-1">
                    Confirming delivery and moving to payment collection...
                  </p>
                  <button
                    type="button"
                    onClick={onAutoAdvanceToPayment}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#004B8D] hover:text-[#000428] underline underline-offset-4 cursor-pointer"
                  >
                    <span>Proceed to Payment Confirmation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Demo Control Bar: Simulate Delivery Progress */}
            {!isDelivered && (
              <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#004B8D]">
                    SIMULATE DELIVERY PROGRESS
                  </p>
                  <p className="text-[12px] text-[#7B8492] mt-0.5">
                    Click to advance the courier milestone to the next stage ({stageIndex + 1} of{' '}
                    {DELIVERY_STAGES.length}).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onAdvanceStage}
                  className="px-5 h-[46px] rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <span>Next Delivery Update</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* ALTERNATE OUTCOME STATE: CANCELLED OR DELIVERY UNSUCCESSFUL */
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-6 space-y-5"
          >
            <div
              className={`rounded-[8px] border p-6 ${
                outcome === 'cancelled'
                  ? 'bg-[#FAFAFA] border-[#E5E5E5]'
                  : 'bg-amber-50/70 border-amber-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-[8px] flex items-center justify-center shrink-0 ${
                    outcome === 'cancelled'
                      ? 'bg-slate-200 text-[#17212F]'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {outcome === 'cancelled' ? (
                    <XCircle className="w-6 h-6" />
                  ) : (
                    <AlertTriangle className="w-6 h-6" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-[4px] bg-white border border-[#E5E5E5] text-[#000428]">
                      ORDER STATUS:{' '}
                      {outcome === 'cancelled' ? 'CANCELLED' : 'DELIVERY UNSUCCESSFUL'}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-[4px] bg-white border border-[#C9DCF0] text-[#004B8D]">
                      PAYMENT STATUS: NOT DEBITED
                    </span>
                  </div>

                  <h2 className="text-[16px] font-bold text-[#000428]">
                    {outcome === 'cancelled'
                      ? 'Cancellation Confirmed — No Payment Collected'
                      : 'Delivery Could Not Be Completed — No Payment Collected'}
                  </h2>

                  <p className="text-[14px] text-[#17212F] mt-1.5 leading-relaxed">
                    {outcome === 'cancelled'
                      ? 'Your order has been cancelled. No payment has been collected. Authorisation release has been initiated according to payment partner rules.'
                      : 'Your delivery could not be completed. No payment has been collected. Your authorisation will be released according to payment partner rules.'}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#004B8D]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>UPI authorisation release initiated · ₹0 debited</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onTriggerOutcome('active')}
                        className="px-3.5 py-2 rounded-[6px] border border-[#D6D9DF] bg-white hover:bg-[#F7F8FA] text-[12px] font-semibold text-[#17212F] transition-colors cursor-pointer"
                      >
                        Resume Active Tracking
                      </button>
                      <button
                        type="button"
                        onClick={onRestartDemo}
                        className="px-4 py-2 rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restart Demo</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Unobtrusive Alternate Outcomes Demo Section */}
      {!isDelivered && (
        <section className="bg-white rounded-[10px] border border-[#E5E5E5] p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#7B8492]">
                EXPLORE OTHER DELIVERY OUTCOMES
              </h2>
              <p className="text-[12px] text-[#7B8492] mt-1">
                See how GoKwik Pay After Delivery protects the customer when an order is cancelled or delivery fails.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onTriggerOutcome('cancelled')}
                className={`px-3.5 py-2 rounded-[6px] border text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  outcome === 'cancelled'
                    ? 'border-[#000428] bg-[#000428] text-white'
                    : 'border-[#D6D9DF] bg-[#FAFAFA] hover:bg-[#EFF5FA] text-[#17212F]'
                }`}
              >
                Scenario A: Order Cancelled
              </button>

              <button
                type="button"
                onClick={() => onTriggerOutcome('delivery_unsuccessful')}
                className={`px-3.5 py-2 rounded-[6px] border text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  outcome === 'delivery_unsuccessful'
                    ? 'border-[#000428] bg-[#000428] text-white'
                    : 'border-[#D6D9DF] bg-[#FAFAFA] hover:bg-[#EFF5FA] text-[#17212F]'
                }`}
              >
                Scenario B: Delivery Unsuccessful
              </button>
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
};
