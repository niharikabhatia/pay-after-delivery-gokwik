import React, { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  HelpCircle,
  Lock,
  Shirt,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomerDetails, PaymentMethod } from '../types';
import { DEMO_ORDER, PRODUCT_IMAGE_PATH, formatINR } from '../data/demoData';
import { GoKwikBadge } from './BrandMark';

interface ScreenCheckoutProps {
  customer: CustomerDetails;
  onChangeCustomer: (updated: CustomerDetails) => void;
  paymentMethod: PaymentMethod;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
  onOpenHowItWorks: () => void;
  onProceedPayAfterDelivery: () => void;
}

export const ScreenCheckout: React.FC<ScreenCheckoutProps> = ({
  customer,
  onChangeCustomer,
  paymentMethod,
  onSelectPaymentMethod,
  onOpenHowItWorks,
  onProceedPayAfterDelivery,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [altMethodConfirmed, setAltMethodConfirmed] = useState<PaymentMethod | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [discountInput, setDiscountInput] = useState('');
  const [discountNotice, setDiscountNotice] = useState<string | null>(null);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const handleFieldChange = (field: keyof CustomerDetails, value: string) => {
    setFormError(null);
    onChangeCustomer({ ...customer, [field]: value });
  };

  const handleSelectMethod = (method: PaymentMethod) => {
    setAltMethodConfirmed(null);
    onSelectPaymentMethod(method);
  };

  const handleApplyDiscount = () => {
    if (!discountInput.trim()) {
      setDiscountNotice('Enter a promo code to check eligibility.');
      return;
    }
    setDiscountNotice('Demo pricing of ₹1,499 is locked for this Pay After Delivery prototype.');
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.fullName.trim() || !customer.mobile.trim() || !customer.pinCode.trim()) {
      setFormError('Please enter your name, mobile number, and PIN code to continue.');
      return;
    }

    if (paymentMethod === 'pay_after_delivery') {
      onProceedPayAfterDelivery();
    } else {
      setAltMethodConfirmed(paymentMethod);
    }
  };

  const renderOrderSummaryContent = () => (
    <div className="space-y-5">
      {/* Product Line Item (Shopify 64x64 thumbnail + qty badge) */}
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 shrink-0">
          <div className="w-16 h-16 rounded-[8px] overflow-hidden bg-white border border-[#DEDEDE]">
            {!imageFailed ? (
              <img
                src={PRODUCT_IMAGE_PATH}
                alt="AVA STUDIO Everyday Linen Co-ord Set in Beige"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#F4EFE6]">
                <Shirt className="w-5 h-5 text-[#7B8492]" />
              </div>
            )}
          </div>
          <span
            aria-label={`Quantity ${DEMO_ORDER.quantity}`}
            className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1.5 rounded-full bg-[#666666] text-white text-[11px] font-semibold flex items-center justify-center tabular-nums shadow-xs"
          >
            {DEMO_ORDER.quantity}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-[#17212F] leading-snug">
            {DEMO_ORDER.productName}
          </p>
          <p className="text-[12px] text-[#7B8492] mt-0.5">
            Size: {DEMO_ORDER.size} / Colour: {DEMO_ORDER.colour}
          </p>
        </div>

        <div className="text-[14px] font-medium text-[#17212F] tabular-nums shrink-0">
          {formatINR(DEMO_ORDER.price)}
        </div>
      </div>

      {/* Discount Code Input (Shopify native detail) */}
      <div className="pt-1">
        <div className="flex gap-2.5">
          <input
            type="text"
            value={discountInput}
            onChange={(e) => {
              setDiscountInput(e.target.value);
              setDiscountNotice(null);
            }}
            placeholder="Discount code or gift card"
            aria-label="Discount code or gift card"
            className="flex-1 min-w-0 h-[44px] px-3.5 text-[13px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] placeholder:text-[#7B8492] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D]"
          />
          <button
            type="button"
            onClick={handleApplyDiscount}
            className="h-[44px] px-4 rounded-[6px] border border-[#D6D9DF] bg-[#EDEDED] hover:bg-[#E2E4E8] text-[13px] font-semibold text-[#515C6C] transition-colors cursor-pointer shrink-0"
          >
            Apply
          </button>
        </div>
        {discountNotice && (
          <p className="mt-1.5 text-[12px] text-[#004B8D]">{discountNotice}</p>
        )}
      </div>

      {/* Totals Breakdown */}
      <div className="pt-4 border-t border-[#E5E5E5] space-y-2.5 text-[14px]">
        <div className="flex items-center justify-between text-[#515C6C]">
          <span>Subtotal</span>
          <span className="text-[#17212F] font-medium tabular-nums">
            {formatINR(DEMO_ORDER.price)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[#515C6C]">
          <span>Shipping</span>
          <span className="text-[#004B8D] font-semibold text-[13px]">FREE</span>
        </div>
        <div className="pt-3 border-t border-[#E5E5E5] flex items-baseline justify-between">
          <div>
            <span className="text-[16px] font-semibold text-[#17212F]">Total</span>
            <p className="text-[11px] text-[#7B8492] mt-0.5">
              Expected delivery: {DEMO_ORDER.expectedDelivery}
            </p>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[11px] text-[#7B8492] font-medium">INR</span>
            <span className="text-[20px] font-bold text-[#000428] tabular-nums">
              {formatINR(DEMO_ORDER.total)}
            </span>
          </div>
        </div>
      </div>

      {/* Pay After Delivery Clarity Box */}
      {paymentMethod === 'pay_after_delivery' && (
        <div className="p-4 rounded-[8px] bg-[#EFF5FA] border border-[#C9DCF0] space-y-2.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D4E2F1]">
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#004B8D]">
              Pay After Delivery Summary
            </span>
            <GoKwikBadge size="sm" />
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#17212F]">Due today at checkout</span>
            <span className="font-bold text-[#004B8D] tabular-nums">₹0</span>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#17212F]">Payable after delivery</span>
            <span className="font-bold text-[#000428] tabular-nums">
              {formatINR(DEMO_ORDER.total)}
            </span>
          </div>
          <p className="text-[11px] text-[#515C6C] flex items-center gap-1.5 pt-1">
            <Check className="w-3.5 h-3.5 text-[#004B8D] shrink-0" />
            <span>Authorise via UPI now; debited only after delivery</span>
          </p>
        </div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="bg-white min-h-[calc(100vh-116px)]"
    >
      {/* Mobile Collapsible Order Summary Bar (Authentic Shopify Mobile Checkout Pattern) */}
      <div className="lg:hidden bg-[#FAFAFA] border-b border-[#E5E5E5]">
        <button
          type="button"
          onClick={() => setMobileSummaryOpen((prev) => !prev)}
          aria-expanded={mobileSummaryOpen}
          className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-4 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#004B8D]">
            <ShoppingBag className="w-4 h-4" />
            <span>{mobileSummaryOpen ? 'Hide order summary' : 'Show order summary'}</span>
            {mobileSummaryOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
          <span className="text-[16px] font-bold text-[#000428] tabular-nums">
            {formatINR(DEMO_ORDER.total)}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {mobileSummaryOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[#E5E5E5]"
            >
              <div className="px-4 sm:px-6 py-5">{renderOrderSummaryContent()}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Full-Bleed Shopify Asymmetric Two-Column Split */}
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: SHOPIFY CHECKOUT FORM */}
        <form
          onSubmit={validateAndSubmit}
          className="lg:col-span-7 px-4 sm:px-8 lg:pr-12 py-7 sm:py-9 space-y-7 bg-white"
        >
          {/* Store Identity & Breadcrumb */}
          <div className="pb-4 border-b border-[#EAEAEA] flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[12px] text-[#7B8492]">
                {DEMO_ORDER.merchant} · {DEMO_ORDER.merchantSubtitle}
              </p>
              <nav aria-label="Checkout breadcrumbs" className="mt-1 flex items-center gap-1.5 text-[12px]">
                <span className="text-[#7B8492]">Cart</span>
                <span className="text-[#B8C1CE]">›</span>
                <span className="font-semibold text-[#17212F]">Information &amp; Shipping</span>
                <span className="text-[#B8C1CE]">›</span>
                <span className="font-semibold text-[#004B8D]">Payment</span>
              </nav>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[12px] text-[#7B8492]">
              <Lock className="w-3.5 h-3.5 text-[#004B8D]" />
              <span>Encrypted checkout</span>
            </div>
          </div>

          {/* SECTION 1: Contact */}
          <section className="space-y-3.5">
            <div className="flex items-baseline justify-between">
              <h1 className="text-[19px] font-semibold text-[#17212F] tracking-[-0.01em]">
                Contact
              </h1>
              <span className="text-[12px] text-[#7B8492]">Order updates via SMS &amp; Email</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder="Full name"
                  className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="mobile" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                  Mobile number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-[#7B8492] tabular-nums select-none">
                    +91
                  </span>
                  <input
                    id="mobile"
                    type="tel"
                    value={customer.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full h-[46px] pl-12 pr-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] tabular-nums focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="Email"
                  className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                />
              </div>
            </div>
          </section>

          {/* SECTION 2: Delivery */}
          <section className="space-y-3.5">
            <h2 className="text-[19px] font-semibold text-[#17212F] tracking-[-0.01em]">
              Delivery
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="houseNo" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                  House / Flat number
                </label>
                <input
                  id="houseNo"
                  type="text"
                  value={customer.houseNo}
                  onChange={(e) => handleFieldChange('houseNo', e.target.value)}
                  className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="street" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                  Street / Locality
                </label>
                <input
                  id="street"
                  type="text"
                  value={customer.street}
                  onChange={(e) => handleFieldChange('street', e.target.value)}
                  className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                />
              </div>

              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="city" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={customer.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="state" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                    State
                  </label>
                  <input
                    id="state"
                    type="text"
                    value={customer.state}
                    onChange={(e) => handleFieldChange('state', e.target.value)}
                    className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="pinCode" className="block text-[12px] font-medium text-[#515C6C] mb-1">
                    PIN code
                  </label>
                  <input
                    id="pinCode"
                    type="text"
                    value={customer.pinCode}
                    onChange={(e) => handleFieldChange('pinCode', e.target.value)}
                    className="w-full h-[46px] px-3.5 text-[14px] text-[#17212F] bg-white border border-[#D6D9DF] rounded-[6px] tabular-nums focus:outline-none focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D] transition-colors"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: Shipping Method (Shopify Standard Row) */}
          <section className="space-y-3">
            <h2 className="text-[16px] font-semibold text-[#17212F]">Shipping method</h2>
            <div className="rounded-[6px] border border-[#004B8D] bg-[#EFF5FA]/45 px-4 py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#004B8D] shrink-0" />
                <div>
                  <p className="text-[14px] font-medium text-[#17212F]">Standard Express Delivery</p>
                  <p className="text-[12px] text-[#515C6C]">
                    Expected delivery: {DEMO_ORDER.expectedDelivery}
                  </p>
                </div>
              </div>
              <span className="text-[14px] font-semibold text-[#004B8D]">FREE</span>
            </div>
          </section>

          {/* SECTION 4: Payment (Shopify Grouped Accordion Container) */}
          <section className="space-y-3.5">
            <div>
              <h2 className="text-[19px] font-semibold text-[#17212F] tracking-[-0.01em]">
                Payment
              </h2>
              <p className="text-[13px] text-[#7B8492] mt-0.5">
                All transactions are secure and encrypted.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Payment method"
              className="rounded-[8px] border border-[#D6D9DF] overflow-hidden divide-y divide-[#D6D9DF]"
            >
              {/* Option 1: PREPAID */}
              <div
                role="radio"
                aria-checked={paymentMethod === 'prepaid'}
                tabIndex={0}
                onClick={() => handleSelectMethod('prepaid')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectMethod('prepaid');
                  }
                }}
                className={`cursor-pointer transition-colors ${
                  paymentMethod === 'prepaid' ? 'bg-[#F4F6F9]' : 'bg-white hover:bg-[#FAFAFA]'
                }`}
              >
                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 ${
                        paymentMethod === 'prepaid'
                          ? 'border-[#004B8D] bg-[#004B8D]'
                          : 'border-[#B8C1CE] bg-white'
                      }`}
                    >
                      {paymentMethod === 'prepaid' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="text-[14px] font-semibold text-[#17212F]">PREPAID</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7B8492]">
                    <CreditCard className="w-4 h-4 text-[#515C6C]" />
                    <span>UPI · Cards · NetBanking</span>
                  </div>
                </div>
                {paymentMethod === 'prepaid' && (
                  <div className="px-4 pb-4 pt-1 pl-11 border-t border-[#EAEAEA] bg-[#FAFAFA]">
                    <p className="text-[13px] text-[#515C6C]">
                      Pay now using UPI, cards or other payment methods.
                    </p>
                  </div>
                )}
              </div>

              {/* Option 2: CASH ON DELIVERY */}
              <div
                role="radio"
                aria-checked={paymentMethod === 'cod'}
                tabIndex={0}
                onClick={() => handleSelectMethod('cod')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectMethod('cod');
                  }
                }}
                className={`cursor-pointer transition-colors ${
                  paymentMethod === 'cod' ? 'bg-[#F4F6F9]' : 'bg-white hover:bg-[#FAFAFA]'
                }`}
              >
                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 ${
                        paymentMethod === 'cod'
                          ? 'border-[#004B8D] bg-[#004B8D]'
                          : 'border-[#B8C1CE] bg-white'
                      }`}
                    >
                      {paymentMethod === 'cod' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="text-[14px] font-semibold text-[#17212F]">
                      CASH ON DELIVERY
                    </span>
                  </div>
                  <Banknote className="w-4 h-4 text-[#515C6C] shrink-0" />
                </div>
                {paymentMethod === 'cod' && (
                  <div className="px-4 pb-4 pt-1 pl-11 border-t border-[#EAEAEA] bg-[#FAFAFA]">
                    <p className="text-[13px] text-[#515C6C]">
                      Pay in cash when your parcel arrives.
                    </p>
                  </div>
                )}
              </div>

              {/* Option 3: PAY AFTER DELIVERY (Prominent GoKwik Experience) */}
              <div
                role="radio"
                aria-checked={paymentMethod === 'pay_after_delivery'}
                tabIndex={0}
                onClick={() => handleSelectMethod('pay_after_delivery')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectMethod('pay_after_delivery');
                  }
                }}
                className={`cursor-pointer transition-colors ${
                  paymentMethod === 'pay_after_delivery'
                    ? 'bg-[#EFF5FA] ring-2 ring-inset ring-[#004B8D]'
                    : 'bg-[#EFF5FA]/35 hover:bg-[#EFF5FA]/65'
                }`}
              >
                <div className="px-4 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 ${
                        paymentMethod === 'pay_after_delivery'
                          ? 'border-[#004B8D] bg-[#004B8D]'
                          : 'border-[#004B8D] bg-white'
                      }`}
                    >
                      {paymentMethod === 'pay_after_delivery' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-bold text-[#000428]">
                          PAY AFTER DELIVERY
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.06em] uppercase bg-[#EDCE4D] text-[#000428] px-2 py-0.5 rounded-[4px]">
                          NEW PAYMENT EXPERIENCE
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#515C6C]">Powered by</span>
                    <GoKwikBadge size="md" />
                  </div>
                </div>

                {/* Expanded GoKwik Pay After Delivery Details */}
                <div className="px-4 pb-4 pt-3 pl-11 border-t border-[#D4E2F1] bg-[#EFF5FA]">
                  <p className="text-[14px] font-semibold text-[#000428]">
                    Shop now. Pay only after delivery.
                  </p>
                  <p className="text-[13px] text-[#515C6C] mt-1 leading-relaxed">
                    Your money stays in your bank account. Authorise through UPI now and pay only after your order is successfully delivered.
                  </p>

                  <div className="mt-3 pt-3 border-t border-[#D4E2F1] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenHowItWorks();
                      }}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#004B8D] hover:text-[#000428] underline underline-offset-4 cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>How does it work?</span>
                    </button>

                    <span className="text-[12px] font-semibold text-[#004B8D] tabular-nums">
                      ₹0 debited today
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-[13px] font-medium text-red-600">
                {formError}
              </p>
            )}

            {/* Simulated Alternate Confirmation State for Prepaid or COD */}
            {altMethodConfirmed && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-[8px] bg-[#F7F8FA] border border-[#D6D9DF]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#004B8D] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-[#000428]">
                      {altMethodConfirmed === 'prepaid'
                        ? 'Simulated Prepaid Order Placed'
                        : 'Simulated Cash on Delivery Order Placed'}
                    </p>
                    <p className="text-[13px] text-[#515C6C] mt-1 leading-relaxed">
                      {altMethodConfirmed === 'prepaid'
                        ? `With Prepaid, ${formatINR(DEMO_ORDER.total)} is debited upfront before dispatch. Switch to Pay After Delivery to authorise now and pay only after your parcel arrives.`
                        : `With Cash on Delivery, ${formatINR(DEMO_ORDER.total)} must be kept ready in cash at your doorstep. Switch to Pay After Delivery for cashless post-delivery UPI payment.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectMethod('pay_after_delivery')}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#004B8D] hover:text-[#000428] underline underline-offset-4 cursor-pointer"
                    >
                      <span>Switch to Pay After Delivery demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Shopify Full-Width Primary CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className={`w-full h-[52px] px-6 rounded-[6px] text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  paymentMethod === 'pay_after_delivery'
                    ? 'bg-[#004B8D] hover:bg-[#003A70] text-white'
                    : 'bg-[#000428] hover:bg-[#17212F] text-white'
                }`}
              >
                <span>
                  {paymentMethod === 'pay_after_delivery'
                    ? 'Continue with Pay After Delivery'
                    : paymentMethod === 'prepaid'
                    ? `Pay ${formatINR(DEMO_ORDER.total)} now`
                    : 'Complete Cash on Delivery order'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Shopify Checkout Policy Footer */}
          <div className="pt-5 border-t border-[#EAEAEA]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#004B8D]">
              {['Refund policy', 'Shipping policy', 'Privacy policy', 'Terms of service'].map(
                (label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActivePolicy(activePolicy === label ? null : label)}
                    className="hover:underline underline-offset-4 cursor-pointer"
                  >
                    {label}
                  </button>
                )
              )}
            </div>
            {activePolicy && (
              <p className="mt-2.5 text-[12px] text-[#7B8492] bg-[#FAFAFA] border border-[#EAEAEA] rounded-[6px] px-3 py-2">
                <strong className="text-[#17212F]">{activePolicy}:</strong> AVA STUDIO standard store policy applies. Pay After Delivery UPI authorisation and debit are governed by GoKwik and partner bank terms.
              </p>
            )}
          </div>
        </form>

        {/* RIGHT COLUMN: SHOPIFY TINTED ORDER SUMMARY RAIL */}
        <aside className="hidden lg:block lg:col-span-5 bg-[#FAFAFA] border-l border-[#E5E5E5] px-8 lg:pl-10 py-9">
          <div className="sticky top-[132px]">{renderOrderSummaryContent()}</div>
        </aside>
      </div>
    </motion.div>
  );
};
