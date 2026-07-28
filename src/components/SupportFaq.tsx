import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Mail, MessageSquare, Send, Check, ShieldCheck, LifeBuoy, AlertCircle } from 'lucide-react';
import { FaqItem } from '../types';

interface SupportFaqProps {
  customerEmail: string;
}

export const SupportFaq: React.FC<SupportFaqProps> = ({ customerEmail }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);

  // Form states
  const [subject, setSubject] = useState('Question about Order Delivery / License');
  const [message, setMessage] = useState('');

  const supportEmail = 'delivery@botvaultfx.com';

  const faqs: FaqItem[] = [
    {
      question: "What should I do if I don't receive my EA within 24 hours?",
      answer: "First, check your Spam, Junk, or Promotions folder. If you still cannot find our email with your BotVaultFX file and license key, please contact our 24/7 support team using the form on this page or by emailing delivery@botvaultfx.com with your order number. We will re-send your files immediately.",
      category: 'delivery',
    },
    {
      question: "Can I run BotVaultFX on both MT4 and MT5?",
      answer: "Yes! Your license includes access to both MetaTrader 4 (.ex4) and MetaTrader 5 (.ex5) compiled Expert Advisor binaries. You can install it on either platform based on your preferred broker setup.",
      category: 'setup',
    },
    {
      question: "Do I need a Virtual Private Server (VPS) to run BotVaultFX?",
      answer: "While a VPS is not mandatory, we strongly recommend using a Forex VPS (such as ForexVPS.net or NYC Servers) so that your Expert Advisor runs 24/7 with zero latency and no dependence on your home internet connection.",
      category: 'broker',
    },
    {
      question: "Which brokers work best with BotVaultFX?",
      answer: "BotVaultFX performs best on ECN / Raw Spread account types with low spreads (under 1.5 pips) and low slippage. Recommended brokers include IC Markets, Pepperstone, Vantage Markets, and Fusion Markets.",
      category: 'broker',
    },
    {
      question: "How do I update my registered MT4/MT5 account number?",
      answer: "Your initial license is tied to your email. Inside your delivery email, you will receive access to the BotVaultFX License Portal, where you can update your active MT4/MT5 live or demo account numbers whenever you switch accounts.",
      category: 'license',
    },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(supportEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setShowSupportModal(false);
      setMessage('');
    }, 3500);
  };

  return (
    <section id="support-section" className="py-14 sm:py-20 bg-[#0B0F17] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Support Callout Banner requested by user */}
        <div className="bg-gradient-to-r from-emerald-950/70 via-[#111927] to-teal-950/70 border border-emerald-500/30 rounded-2xl sm:rounded-3xl p-6 sm:p-10 mb-14 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                <LifeBuoy className="w-4 h-4" />
                <span>Dedicated Support Portal</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Need Help With Your Order?
              </h2>
              <p className="text-sm sm:text-base text-gray-200 max-w-2xl leading-relaxed">
                If you don't receive your EA within <strong>24 hours</strong>, or you have any questions about your order, please contact our support team. We'll be happy to assist you.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => setShowSupportModal(true)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Submit Priority Support Ticket</span>
              </button>

              <button
                onClick={handleCopyEmail}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-200 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-emerald-400" />
                    <span>Copy Support Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Post-Purchase FAQ Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Frequently Asked Questions
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Quick answers to help you prepare your trading setup smoothly.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#0E1420] border border-gray-800 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-white hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-gray-800/60 mt-1 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Support Ticket Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0E1420] border border-gray-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Contact BotVaultFX Support</h3>
              </div>
              <button
                onClick={() => setShowSupportModal(false)}
                className="text-gray-400 hover:text-white text-sm font-mono cursor-pointer"
              >
                ✕
              </button>
            </div>

            {ticketSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Support Ticket Submitted!</h4>
                <p className="text-xs text-gray-300">
                  Our engineering team has received your ticket. We will respond to <strong className="text-emerald-300">{customerEmail}</strong> as quickly as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendTicket} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Your Registered Email
                  </label>
                  <input
                    type="email"
                    readOnly
                    value={customerEmail}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-3.5 py-2 text-xs font-mono text-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Subject / Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#080C14] border border-gray-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Question about Order Delivery / License">Question about Order Delivery / License</option>
                    <option value="Installation / MetaTrader Help">Installation / MetaTrader Help</option>
                    <option value="Broker & VPS Settings">Broker & VPS Settings</option>
                    <option value="Other Order Inquiry">Other Order Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    How can we help you?
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your question or requirement here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#080C14] border border-gray-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSupportModal(false)}
                    className="px-4 py-2 rounded-xl bg-gray-900 text-gray-300 hover:text-white text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
