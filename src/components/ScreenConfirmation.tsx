import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Shirt,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CustomerDetails, UpiAppId } from '../types';
import { DEMO_ORDER, PRODUCT_IMAGE_PATH, UPI_APPS, formatINR } from '../data/demoData';
import { GoKwikBadge } from './BrandMark';

interface ScreenConfirmationProps {
  customer: CustomerDetails;
  selectedUpiApp: UpiAppId;
  onTrackOrder: () => void;
}

export const ScreenConfirmation: React.FC<ScreenConfirmationProps> = ({
  customer,
  selectedUpiApp,
  onTrackOrder,
}) => {
  const [imgError, setImgError] = useState(false);
  const upiAppName = UPI_APPS.find((a) => a.id === selectedUpiApp)?.name ?? 'UPI';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="bg-white min-h-[calc(100vh-116px)]"
    >
      {/* Shopify Order Status Split-Pane Layout */}
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: SHOPIFY THANK-YOU & ORDER DETAILS */}
        <div className="lg:col-span-7 px-4 sm:px-8 lg:pr-12 py-8 sm:py-10 space-y-6 bg-white">
          {/* Shopify Confirmation Title Header */}
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-12 h-12 rounded-full border-2 border-[#004B8D] text-[#004B8D] flex items-center justify-center shrink-0 mt-0.5"
            >
              <CheckCircle2 className="w-6 h-6" />
            </motion.div>

            <div>
              <p className="text-[13px] font-medium text-[#7B8492]">
                Confirmation #{DEMO_ORDER.orderId}
              </p>
              <h1 className="font-display text-[22px] sm:text-[26px] font-bold text-[#000428] tracking-tight mt-0.5">
                YOUR ORDER IS CONFIRMED!
              </h1>
              <p className="text-[14px] text-[#515C6C] mt-1">
                Thank you, {customer.fullName.split(' ')[0]}. Your new look is on its way. Pay only after successful delivery.
              </p>
            </div>
          </div>

          {/* GoKwik Payment Protection Card */}
          <section className="rounded-[8px] border border-[#C9DCF0] bg-[#EFF5FA] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#D4E2F1]">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#000428]">
                  Pay After Delivery Status
                </p>
                <p className="text-[12px] text-[#515C6C] mt-0.5">
                  Authorised via {upiAppName}
                </p>
              </div>
              <GoKwikBadge size="md" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white rounded-[6px] border border-[#D4E2F1] px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#7B8492]">
                  UPI AUTHORISATION
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>SUCCESSFUL</span>
                </span>
              </div>

              <div className="bg-white rounded-[6px] border border-[#D4E2F1] px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#7B8492]">
                  PAYMENT STATUS
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#004B8D]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>NOT YET DEBITED</span>
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-baseline justify-between border-t border-[#D4E2F1]">
              <span className="text-[13px] font-medium text-[#17212F]">
                Amount payable after delivery
              </span>
              <span className="text-[18px] font-bold text-[#000428] tabular-nums">
                {formatINR(DEMO_ORDER.total)}
              </span>
            </div>

            <p className="text-[13px] text-[#515C6C] leading-relaxed">
              Your money stays in your account until successful delivery. We will notify you when your parcel arrives.
            </p>
          </section>

          {/* Shopify Order Details Grid Box */}
          <section className="rounded-[8px] border border-[#E5E5E5] bg-white p-5 sm:p-6">
            <h2 className="text-[16px] font-semibold text-[#17212F] mb-4">Order details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 text-[13px]">
              <div>
                <p className="font-semibold text-[#17212F] mb-1">Contact information</p>
                <p className="text-[#515C6C]">{customer.email}</p>
                <p className="text-[#515C6C] tabular-nums">+91 {customer.mobile}</p>
              </div>

              <div>
                <p className="font-semibold text-[#17212F] mb-1">Payment method</p>
                <p className="text-[#515C6C]">
                  Pay After Delivery ({upiAppName}) —{' '}
                  <strong className="text-[#004B8D] tabular-nums">₹0 paid</strong>
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#17212F] mb-1">Shipping address</p>
                <p className="text-[#515C6C] leading-relaxed">
                  {customer.fullName}
                  <br />
                  {customer.houseNo}, {customer.street}
                  <br />
                  {customer.city}, {customer.state} <span className="tabular-nums">{customer.pinCode}</span>
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#17212F] mb-1">Shipping method</p>
                <p className="text-[#515C6C]">Standard Express Delivery (FREE)</p>
                <p className="text-[#17212F] font-medium mt-0.5">
                  Expected delivery: {DEMO_ORDER.expectedDelivery}
                </p>
              </div>
            </div>
          </section>

          {/* Primary CTA */}
          <div>
            <button
              type="button"
              onClick={onTrackOrder}
              className="w-full sm:w-auto px-7 h-[50px] rounded-[6px] bg-[#004B8D] hover:bg-[#003A70] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              <span>Track My Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: SHOPIFY ORDER SUMMARY RAIL */}
        <aside className="lg:col-span-5 bg-[#FAFAFA] border-t lg:border-t-0 lg:border-l border-[#E5E5E5] px-4 sm:px-8 lg:pl-10 py-8 sm:py-10">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
              <h2 className="text-[15px] font-semibold text-[#17212F]">Order summary</h2>
              <span className="text-[12px] font-mono text-[#7B8492]">#{DEMO_ORDER.orderId}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0">
                <div className="w-16 h-16 rounded-[8px] overflow-hidden bg-white border border-[#DEDEDE]">
                  {!imgError ? (
                    <img
                      src={PRODUCT_IMAGE_PATH}
                      alt={DEMO_ORDER.productName}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#F4EFE6]">
                      <Shirt className="w-5 h-5 text-[#7B8492]" />
                    </div>
                  )}
                </div>
                <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1.5 rounded-full bg-[#666666] text-white text-[11px] font-semibold flex items-center justify-center tabular-nums">
                  {DEMO_ORDER.quantity}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium text-[#17212F]">{DEMO_ORDER.productName}</p>
                <p className="text-[12px] text-[#7B8492] mt-0.5">
                  Size: {DEMO_ORDER.size} / Colour: {DEMO_ORDER.colour}
                </p>
              </div>

              <span className="text-[14px] font-medium text-[#17212F] tabular-nums">
                {formatINR(DEMO_ORDER.total)}
              </span>
            </div>

            <div className="pt-4 border-t border-[#E5E5E5] space-y-2.5 text-[14px]">
              <div className="flex justify-between text-[#515C6C]">
                <span>Merchant</span>
                <span className="font-medium text-[#17212F]">{DEMO_ORDER.merchant}</span>
              </div>
              <div className="flex justify-between text-[#515C6C]">
                <span>Shipping</span>
                <span className="font-semibold text-[#004B8D]">FREE</span>
              </div>
              <div className="pt-3 border-t border-[#E5E5E5] flex items-baseline justify-between">
                <span className="text-[16px] font-semibold text-[#17212F]">Total</span>
                <span className="text-[20px] font-bold text-[#000428] tabular-nums">
                  {formatINR(DEMO_ORDER.total)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};
