import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldAlert, Clock, Copy, Check, ArrowRight, Download, Sparkles } from 'lucide-react';
import { OrderInfo } from '../types';

interface HeroConfirmationProps {
  order: OrderInfo;
  onOpenReceipt: () => void;
  onScrollToTimeline: () => void;
}

export const HeroConfirmation: React.FC<HeroConfirmationProps> = ({
  order,
  onOpenReceipt,
  onScrollToTimeline,
}) => {
  const [copied, setCopied] = useState(false);
  const supportEmail = 'delivery@botvaultfx.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(supportEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative pt-8 sm:pt-14 pb-12 sm:pb-16 overflow-hidden">
      {/* Background glow graphics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[350px] bg-gradient-to-tr from-emerald-600/15 via-teal-500/10 to-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Success Badge Banner */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-medium shadow-xl shadow-emerald-500/10">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Order #{order.orderId} Confirmed & Payment Verified</span>
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            🎉 Thank You for Your Purchase!
          </h1>
          <p className="mt-4 sm:mt-6 text-xl sm:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300">
            Welcome to the BotVaultFX Community!
          </p>
          <p className="mt-3 text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Your order has been received successfully, and we're excited to have you onboard. Your journey toward disciplined, automated trading starts right here.
          </p>
        </div>

        {/* Key Delivery Notice Card */}
        <div className="mt-8 sm:mt-12 bg-gradient-to-b from-[#131B2B] to-[#0E1522] border border-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Delivery Icon & Status */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Mail className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    What Happens Next?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400">
                    License Preparation in Progress
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                Our team is currently preparing your licensed copy of <strong className="text-emerald-400 font-semibold">BotVaultFX</strong> for delivery.
              </p>

              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-emerald-200">
                  <p className="font-semibold text-white">
                    📧 Your Expert Advisor (EA) will be sent to the email address you used during checkout within 24 hours.
                  </p>
                  <p className="mt-1 text-gray-300 text-xs">
                    Sent to: <span className="font-mono text-emerald-300 font-medium">{order.customerEmail}</span>
                  </p>
                </div>
              </div>

              {/* Spam Notice */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs sm:text-sm">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  Please keep an eye on your <strong>Inbox</strong>, and don't forget to check your <strong>Spam</strong> or <strong>Junk</strong> folder just in case our delivery email gets routed there.
                </p>
              </div>
            </div>

            {/* Quick Actions & Whitelist helper */}
            <div className="lg:col-span-5 bg-[#0A0E17] rounded-xl sm:rounded-2xl p-5 border border-gray-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-mono text-gray-400 tracking-wider">Whitelist Delivery Sender</span>
                  <span className="text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10">Recommended</span>
                </div>
                <p className="text-xs text-gray-400 mb-3">
                  Add our delivery email to your safe senders list to ensure immediate delivery:
                </p>
                
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-gray-900 border border-gray-800 font-mono text-xs text-gray-200">
                  <span className="truncate mr-2">{supportEmail}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[11px] font-sans font-medium flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-800/80 space-y-2">
                <button
                  onClick={onScrollToTimeline}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-emerald-600/20"
                >
                  <span>Track Delivery Timeline</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenReceipt}
                  className="w-full py-2 px-4 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>View Order Summary & Invoice</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
