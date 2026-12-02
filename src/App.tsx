/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  CustomerDetails,
  OrderOutcome,
  PaymentMethod,
  ScreenStep,
  UpiAppId,
} from './types';
import { DEFAULT_CUSTOMER, DELIVERY_STAGES } from './data/demoData';
import { HeaderProgress } from './components/HeaderProgress';
import { HowItWorksModal } from './components/HowItWorksModal';
import { ScreenCheckout } from './components/ScreenCheckout';
import { ScreenAuthorisation } from './components/ScreenAuthorisation';
import { ScreenConfirmation } from './components/ScreenConfirmation';
import { ScreenTracking } from './components/ScreenTracking';
import { ScreenPaymentComplete } from './components/ScreenPaymentComplete';

export default function App() {
  const [screen, setScreen] = useState<ScreenStep>('checkout');
  const [customer, setCustomer] = useState<CustomerDetails>(DEFAULT_CUSTOMER);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pay_after_delivery');
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [selectedUpiApp, setSelectedUpiApp] = useState<UpiAppId>('gpay');
  const [isAuthorised, setIsAuthorised] = useState(false);
  const [deliveryStageIndex, setDeliveryStageIndex] = useState(1); // Starts at Confirmed (stage 2 of 6)
  const [orderOutcome, setOrderOutcome] = useState<OrderOutcome>('active');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemo = useCallback(() => {
    setScreen('checkout');
    setCustomer(DEFAULT_CUSTOMER);
    setPaymentMethod('pay_after_delivery');
    setHowItWorksOpen(false);
    setSelectedUpiApp('gpay');
    setIsAuthorised(false);
    setDeliveryStageIndex(1);
    setOrderOutcome('active');
    scrollToTop();
  }, []);

  const handleProceedToAuthorisation = () => {
    setScreen('authorisation');
    scrollToTop();
  };

  const handleContinueToConfirmation = () => {
    setScreen('confirmation');
    scrollToTop();
  };

  const handleTrackOrder = () => {
    setOrderOutcome('active');
    setDeliveryStageIndex(1);
    setScreen('tracking');
    scrollToTop();
  };

  const handleAdvanceDeliveryStage = () => {
    setDeliveryStageIndex((prev) => Math.min(prev + 1, DELIVERY_STAGES.length - 1));
  };

  const handleAutoAdvanceToPayment = useCallback(() => {
    setScreen('payment_complete');
    scrollToTop();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#17212F]">
      <HeaderProgress currentScreen={screen} onReset={handleResetDemo} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {screen === 'checkout' && (
            <ScreenCheckout
              key="checkout"
              customer={customer}
              onChangeCustomer={setCustomer}
              paymentMethod={paymentMethod}
              onSelectPaymentMethod={setPaymentMethod}
              onOpenHowItWorks={() => setHowItWorksOpen(true)}
              onProceedPayAfterDelivery={handleProceedToAuthorisation}
            />
          )}

          {screen === 'authorisation' && (
            <ScreenAuthorisation
              key="authorisation"
              selectedUpiApp={selectedUpiApp}
              onSelectUpiApp={setSelectedUpiApp}
              isAuthorised={isAuthorised}
              onAuthoriseSuccess={() => setIsAuthorised(true)}
              onContinueToConfirmation={handleContinueToConfirmation}
              onBackToCheckout={() => {
                setScreen('checkout');
                scrollToTop();
              }}
            />
          )}

          {screen === 'confirmation' && (
            <ScreenConfirmation
              key="confirmation"
              customer={customer}
              selectedUpiApp={selectedUpiApp}
              onTrackOrder={handleTrackOrder}
            />
          )}

          {screen === 'tracking' && (
            <ScreenTracking
              key="tracking"
              customer={customer}
              stageIndex={deliveryStageIndex}
              outcome={orderOutcome}
              onAdvanceStage={handleAdvanceDeliveryStage}
              onTriggerOutcome={setOrderOutcome}
              onAutoAdvanceToPayment={handleAutoAdvanceToPayment}
              onRestartDemo={handleResetDemo}
            />
          )}

          {screen === 'payment_complete' && (
            <ScreenPaymentComplete
              key="payment_complete"
              customer={customer}
              selectedUpiApp={selectedUpiApp}
              onStartAgain={handleResetDemo}
            />
          )}
        </AnimatePresence>
      </main>

      {screen !== 'checkout' && screen !== 'confirmation' && (
        <footer className="border-t border-[#E5E5E5] bg-white py-5 mt-8">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7B8492]">
            <p>
              <strong className="font-semibold text-[#17212F]">AVA STUDIO</strong> · Interactive Checkout Prototype
            </p>
            <p className="flex items-center gap-2">
              <span>Pay After Delivery powered by GoKwik</span>
              <span>·</span>
              <span>Sample demonstration data only</span>
            </p>
          </div>
        </footer>
      )}

      <HowItWorksModal
        isOpen={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
      />
    </div>
  );
}
