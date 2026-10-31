"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string | number;
  period?: string;
  currencySymbol?: string;
  isPopular?: boolean;
  buttonText: string;
  features: string[];
}

export const defaultPricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "STARTER",
    subtitle: "Best for new fighters, local gyms, and early-stage competitors",
    price: "39",
    currencySymbol: "$",
    buttonText: "BUY STARTER",
    features: [
      "Fighter or gym profile on FNT platform",
      "Basic promotion visibility on event pages",
      "Access to upcoming fight opportunities",
      "Fight record and stats management",
      "Standard platform support",
      "Inclusion in FNT network",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    subtitle: "Best for active fighters, competitive teams, and growing MMA gyms",
    price: "79",
    currencySymbol: "$",
    isPopular: true,
    buttonText: "BUY PRO",
    features: [
      "Fighter or gym profile on FNT platform",
      "Basic promotion visibility on event pages",
      "Access to upcoming fight opportunities",
      "Fight record and stats management",
      "Standard platform support",
      "Inclusion in FNT network",
    ],
  },
  {
    id: "elite",
    name: "ELITE",
    subtitle: "Best for professional athletes, top-tier gyms, and official FNT partners",
    price: "129",
    currencySymbol: "$",
    buttonText: "BUY ELITE",
    features: [
      "Everything in Pro",
      "Premium positioning across FNT platforms",
      "Dedicated promotion and brand exposure",
      "Priority matchmaking and event access",
      "Direct communication with FNT management",
      "Priority support and exclusive opportunities",
    ],
  },
];

export function PricingCards({
  plans = defaultPricingPlans,
  onSelectPlan,
}: {
  plans?: PricingPlan[];
  onSelectPlan?: (plan: PricingPlan) => void;
}) {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [confirmedPlan, setConfirmedPlan] = useState<string | null>(null);

  const handleSelect = (plan: PricingPlan) => {
    setSelectedPlanId(plan.id);
    setConfirmedPlan(plan.name);
    if (onSelectPlan) {
      onSelectPlan(plan);
    }
  };

  // SVG Hexagon Mesh Background Data URI
  const honeycombBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill='none' stroke='%23222226' stroke-width='1.2'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM0 49l12.98-7.5v-15L0 19v30zm27.98 0l-12.98-7.5v-15l12.98 7.5v15zM0 0l12.98 7.5v15L0 15V0zm27.98 0l-12.98 7.5v15l12.98-7.5V0z'/%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <div className="w-full">
      {confirmedPlan && (
        <div className="mx-auto mb-8 max-w-xl border border-primary/50 bg-primary/10 p-4 text-center text-xs font-black uppercase tracking-wider text-primary">
          Plan Selected: {confirmedPlan} — Proceeding to checkout verification.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
        {plans.map((plan) => {
          const isDark = Boolean(plan.isPopular);

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                isDark
                  ? "shadow-[0_24px_50px_rgba(0,0,0,0.65)] hover:shadow-[0_30px_60px_rgba(225,29,72,0.25)]"
                  : "shadow-[0_16px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
              }`}
              style={{
                // Cut top-right corner
                clipPath: "polygon(0 0, calc(100% - 42px) 0, 100% 42px, 100% 100%, 0 100%)",
              }}
            >
              <div
                className={`flex flex-col justify-between h-full p-8 sm:p-10 lg:p-12 transition-colors ${
                  isDark ? "text-white" : "text-[#111111] bg-white"
                }`}
                style={
                  isDark
                    ? {
                        backgroundColor: "#0d0d0f",
                        backgroundImage: honeycombBg,
                        backgroundRepeat: "repeat",
                      }
                    : undefined
                }
              >
                <div>
                  {/* Title */}
                  <h3
                    className={`font-display text-2xl sm:text-3xl font-black uppercase tracking-wider ${
                      isDark ? "text-white" : "text-[#111111]"
                    }`}
                  >
                    {plan.name}
                  </h3>

                  {/* Subtitle */}
                  <p
                    className={`mt-3 text-xs sm:text-[13px] leading-relaxed min-h-[40px] ${
                      isDark ? "text-[#999999]" : "text-[#666666]"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-6 mb-7 flex items-baseline">
                    <span
                      className={`font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-none tracking-tight ${
                        isDark ? "text-white" : "text-[#111111]"
                      }`}
                    >
                      {plan.currencySymbol || "$"}
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={`ml-1 text-xs font-bold ${
                          isDark ? "text-[#888888]" : "text-[#777777]"
                        }`}
                      >
                        /{plan.period}
                      </span>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    type="button"
                    onClick={() => handleSelect(plan)}
                    className={`w-full h-12 flex items-center justify-center font-display text-sm sm:text-base font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      isDark
                        ? "bg-[#DC2626] text-white hover:bg-[#B91C1C] hover:shadow-[0_0_20px_rgba(220,38,38,0.6)]"
                        : "bg-[#111111] text-white hover:bg-[#DC2626] hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                    }`}
                  >
                    <span>{plan.buttonText}</span>
                  </button>

                  {/* Features List */}
                  <ul className="mt-8 sm:mt-10 space-y-3.5 sm:space-y-4">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-3 text-xs sm:text-[13px] leading-snug ${
                          isDark ? "text-[#CCCCCC]" : "text-[#444444]"
                        }`}
                      >
                        {/* Red angular bullet icon matching screenshot: ramp triangle ◢ */}
                        <svg
                          viewBox="0 0 10 10"
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#DC2626] shrink-0 mt-1 fill-current"
                          aria-hidden="true"
                        >
                          <polygon points="0,10 10,10 0,0" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
