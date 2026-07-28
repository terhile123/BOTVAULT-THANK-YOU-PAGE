import React from 'react';
import { ShieldCheck, Printer, Download, CheckCircle2, Copy, Check, Sparkles, X } from 'lucide-react';
import { OrderInfo } from '../types';

interface OrderReceiptModalProps {
  order: OrderInfo;
  onClose: () => void;
}

export const OrderReceiptModal: React.FC<OrderReceiptModalProps> = ({ order, onClose }) => {
  const [copiedId, setCopiedId] = React.useState(false);

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(order.orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0E1420] border border-gray-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-gray-800/80 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Order Receipt & Confirmation</h3>
              <p className="text-xs text-gray-400">BotVaultFX Automated Trading License</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Content Card */}
        <div className="bg-[#080C14] border border-gray-800/90 rounded-xl p-5 space-y-4">
          
          {/* Order ID & Status */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase font-mono text-gray-400">Order Reference</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-mono font-bold text-white text-base">#{order.orderId}</span>
                <button
                  onClick={handleCopyOrderId}
                  className="p-1 rounded text-gray-400 hover:text-emerald-400 hover:bg-gray-800 transition-colors cursor-pointer"
                  title="Copy Order ID"
                >
                  {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] uppercase font-mono text-gray-400">Payment Status</span>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Paid & Verified</span>
              </div>
            </div>
          </div>

          {/* Details Table */}
          <div className="space-y-2.5 pt-3 border-t border-gray-800/80 text-xs">
            <div className="flex justify-between text-gray-300">
              <span className="text-gray-400">Customer Email:</span>
              <span className="font-mono text-white font-medium">{order.customerEmail}</span>
            </div>

            <div className="flex justify-between text-gray-300">
              <span className="text-gray-400">Date of Purchase:</span>
              <span className="font-mono text-white">{order.purchaseDate}</span>
            </div>

            <div className="flex justify-between text-gray-300">
              <span className="text-gray-400">License Type:</span>
              <span className="text-emerald-300 font-semibold">{order.licenseTier}</span>
            </div>

            <div className="flex justify-between text-gray-300">
              <span className="text-gray-400">Payment Method:</span>
              <span className="text-gray-200">{order.paymentMethod}</span>
            </div>
          </div>

          {/* Itemized Total */}
          <div className="pt-3 border-t border-gray-800/80 space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-white">{order.productName}</p>
                <p className="text-[11px] text-gray-400">MT4 & MT5 Lifetime License Bundle</p>
              </div>
              <p className="font-mono font-bold text-lg text-emerald-400">{order.amountPaid}</p>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Encrypted SSL Invoice</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handlePrint}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer border border-gray-700"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 text-xs font-bold transition-colors cursor-pointer shadow-lg shadow-emerald-500/20"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
