import React from 'react';
import { ShieldCheck, Receipt, MessageCircleCode, Sparkles } from 'lucide-react';
import { OrderInfo } from '../types';

interface HeaderProps {
  order: OrderInfo;
  onOpenReceipt: () => void;
  onOpenSupport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ order, onOpenReceipt, onOpenSupport }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0B0F17]/85 border-b border-gray-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 p-[1px] shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-[#0D131E] rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white font-mono">
                BotVault<span className="text-emerald-400">FX</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                PRO EA
              </span>
            </div>
            <p className="text-[11px] text-gray-400 hidden sm:block">Automated Forex Trading System</p>
          </div>
        </div>

        {/* Order Status Badge */}
        <div className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono text-emerald-300 font-medium">
            Order <span className="font-bold text-white">#{order.orderId}</span> Confirmed
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="view-receipt-btn"
            onClick={onOpenReceipt}
            className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-medium text-gray-300 hover:text-white bg-gray-900/80 hover:bg-gray-800 border border-gray-700/60 transition-all cursor-pointer"
          >
            <Receipt className="w-4 h-4 text-emerald-400" />
            <span>Receipt</span>
          </button>

          <button
            id="support-header-btn"
            onClick={onOpenSupport}
            className="flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
          >
            <MessageCircleCode className="w-4 h-4" />
            <span className="hidden sm:inline">24/7</span> Support
          </button>
        </div>

      </div>
    </header>
  );
};
