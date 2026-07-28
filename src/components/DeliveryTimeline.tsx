import React from 'react';
import { CheckCircle2, Cpu, MailCheck, ShieldCheck, Clock, Download, ArrowRight } from 'lucide-react';

export const DeliveryTimeline: React.FC = () => {
  const steps = [
    {
      stepNumber: '01',
      title: 'Order Received & Verified',
      status: 'Completed',
      statusBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      icon: CheckCircle2,
      time: 'Instant',
      description: 'Your payment was processed securely via 256-bit encrypted gateway. Your order is registered in our licensing system.',
      isCurrent: false,
    },
    {
      stepNumber: '02',
      title: 'License & File Generation',
      status: 'In Progress',
      statusBg: 'bg-teal-500/20 text-teal-300 border-teal-500/40 animate-pulse',
      icon: Cpu,
      time: '10-30 Mins',
      description: 'Our automated licensing engine generates your unique encrypted BotVaultFX EA license tied to your registration email.',
      isCurrent: true,
    },
    {
      stepNumber: '03',
      title: 'Email Dispatch',
      status: 'Upcoming',
      statusBg: 'bg-gray-800 text-gray-400 border-gray-700',
      icon: MailCheck,
      time: 'Within 24 Hours',
      description: 'The complete BotVaultFX package, installation guide, and license credentials are sent directly to your inbox.',
      isCurrent: false,
    },
    {
      stepNumber: '04',
      title: 'MT4/MT5 Setup & Live Trading',
      status: 'Next Step',
      statusBg: 'bg-gray-800 text-gray-400 border-gray-700',
      icon: ShieldCheck,
      time: '5-Min Setup',
      description: 'Attach BotVaultFX to your charts, select your preferred preset risk profile, and begin automated execution.',
      isCurrent: false,
    },
  ];

  return (
    <section id="delivery-timeline" className="py-12 sm:py-16 bg-[#090D14] border-y border-gray-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>Delivery Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            What Happens Next?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-400">
            Track the status of your BotVaultFX license delivery in real-time.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.stepNumber}
                className={`relative rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                  step.isCurrent
                    ? 'bg-gradient-to-b from-[#121B2A] to-[#0E1522] border-2 border-emerald-500/60 shadow-xl shadow-emerald-500/10 scale-[1.02]'
                    : 'bg-[#0F1521] border border-gray-800 hover:border-gray-700'
                }`}
              >
                <div>
                  {/* Top Row: Number & Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl sm:text-3xl font-mono font-black text-gray-700">
                      {step.stepNumber}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${step.statusBg}`}
                    >
                      {step.status}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        step.isCurrent
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-gray-800 text-gray-300'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white leading-tight">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Footer Time tag */}
                <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between text-xs">
                  <span className="text-gray-500">Estimated Time:</span>
                  <span className="font-mono font-medium text-emerald-300">{step.time}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Status reassurance banner */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-2xl bg-gray-900/90 border border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <p className="text-xs sm:text-sm text-gray-300">
              <strong className="text-white">Active Queue Status:</strong> All systems operating normally. Average EA dispatch time today is under <span className="text-emerald-400 font-mono font-bold">18 minutes</span>.
            </p>
          </div>
          <div className="text-xs text-gray-400 font-mono bg-gray-950 px-3 py-1.5 rounded-lg border border-gray-800 shrink-0">
            System Uptime: 99.98%
          </div>
        </div>

      </div>
    </section>
  );
};
