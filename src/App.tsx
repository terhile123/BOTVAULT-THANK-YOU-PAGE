import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroConfirmation } from './components/HeroConfirmation';
import { DeliveryTimeline } from './components/DeliveryTimeline';
import { BundleContents } from './components/BundleContents';
import { RiskCalculator } from './components/RiskCalculator';
import { SupportFaq } from './components/SupportFaq';
import { CommunityBanner } from './components/CommunityBanner';
import { OrderReceiptModal } from './components/OrderReceiptModal';
import { TeamSignoff } from './components/TeamSignoff';
import { OrderInfo } from './types';

export default function App() {
  // Mock initialized order state reflecting successful checkout
  const [order, setOrder] = useState<OrderInfo>({
    orderId: 'BVFX-84920',
    customerEmail: 'trader@example.com',
    customerName: 'Valued Trader',
    purchaseDate: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    productName: 'BotVaultFX Expert Advisor (EA)',
    licenseTier: 'Pro Unlimited MT4 / MT5 License',
    amountPaid: '$299.00 USD',
    paymentMethod: 'Credit Card (Stripe Verified)',
    status: 'generating_license',
  });

  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const scrollToTimeline = () => {
    const el = document.getElementById('delivery-timeline');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSupport = () => {
    const el = document.getElementById('support-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-gray-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* Top Navbar */}
      <Header
        order={order}
        onOpenReceipt={() => setShowReceiptModal(true)}
        onOpenSupport={scrollToSupport}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroConfirmation
          order={order}
          onOpenReceipt={() => setShowReceiptModal(true)}
          onScrollToTimeline={scrollToTimeline}
        />

        {/* Timeline Pipeline */}
        <DeliveryTimeline />

        {/* What You'll Receive (While You Wait) */}
        <BundleContents />

        {/* Lot Size & Risk Calculator */}
        <RiskCalculator />

        {/* VIP Telegram Community Invitation */}
        <CommunityBanner />

        {/* Need Help? & Post-Purchase FAQ */}
        <SupportFaq customerEmail={order.customerEmail} />
      </main>

      {/* Team Signoff Footer */}
      <TeamSignoff />

      {/* Order Receipt Overlay Modal */}
      {showReceiptModal && (
        <OrderReceiptModal
          order={order}
          onClose={() => setShowReceiptModal(false)}
        />
      )}

    </div>
  );
}
