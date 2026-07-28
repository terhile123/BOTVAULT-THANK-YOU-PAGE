import React from 'react';
import { Heart, ShieldCheck, Lock, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export const TeamSignoff: React.FC = () => {
  return (
    <footer className="py-16 sm:py-24 bg-[#070A10] border-t border-gray-800/80 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Signoff Card */}
        <div className="bg-gradient-to-b from-[#0E1522] to-[#0A0E17] border border-gray-800 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6">
          
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 mx-auto flex items-center justify-center text-emerald-400">
            <Heart className="w-6 h-6 fill-emerald-500/20" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Thank You for Choosing BotVaultFX!
          </h2>

          <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto leading-relaxed">
            We appreciate your trust and look forward to being part of your trading journey.
          </p>

          <div className="pt-4">
            <p className="text-lg font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
              The BotVaultFX Team
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Algorithmic Systems & Financial Engineering Division
            </p>
          </div>

          {/* Security & Guarantee Badges */}
          <div className="pt-8 border-t border-gray-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-400">
            <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>256-Bit SSL Encryption</span>
            </div>

            <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Verified License Key Engine</span>
            </div>

            <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>24/7 Priority Support</span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 text-xs text-gray-500 space-y-2">
          <p>© {new Date().getFullYear()} BotVaultFX. All rights reserved.</p>
          <p className="max-w-2xl mx-auto text-[11px] text-gray-500 leading-normal">
            Trading foreign exchange and CFDs carries a high level of risk and may not be suitable for all investors. Past performance of automated algorithmic trading strategies does not guarantee future results.
          </p>
        </div>

      </div>
    </footer>
  );
};
