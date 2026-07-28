import React, { useState } from 'react';
import { Users, Send, ExternalLink, ShieldAlert, Sparkles, Check } from 'lucide-react';

export const CommunityBanner: React.FC = () => {
  const [joined, setJoined] = useState(false);

  const handleJoinCommunity = () => {
    setJoined(true);
    window.open('https://t.me', '_blank');
    setTimeout(() => setJoined(false), 4000);
  };

  return (
    <section className="py-12 sm:py-16 bg-[#080C14] border-t border-gray-800/80 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-blue-950/60 via-[#101827] to-emerald-950/60 border border-blue-500/30 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
                <Users className="w-4 h-4" />
                <span>1,480+ Active Traders Onboarded</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Join the VIP BotVaultFX Community
              </h3>

              <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
                Connect with fellow automated Forex traders, get early access to optimized weekly set files, discuss market news filters, and trade alongside our algorithmic engineering team.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-gray-400 pt-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Set File Share
                </span>
                <span className="text-gray-600">•</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  Weekly Market Outlook
                </span>
                <span className="text-gray-600">•</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  News Filter Alerts
                </span>
              </div>
            </div>

            {/* Right Action */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-3">
              <button
                onClick={handleJoinCommunity}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-400 hover:to-teal-400 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl shadow-blue-500/20 transition-all cursor-pointer"
              >
                {joined ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Opening Telegram...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Join VIP Telegram Channel</span>
                    <ExternalLink className="w-4 h-4 opacity-70" />
                  </>
                )}
              </button>
              <span className="text-[11px] text-gray-500">Free lifetime community access included with your license</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
