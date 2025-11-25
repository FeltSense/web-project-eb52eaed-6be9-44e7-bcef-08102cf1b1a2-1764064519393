'use client';

import React from 'react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-gradient-to-br from-slate-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
            Special Pre-Order Pricing
          </h2>
          <p className="text-xl leading-relaxed text-gray-600 max-w-3xl mx-auto font-normal">
            Lock in exclusive early-bird pricing and be among the first to experience premium quality.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="rounded-2xl bg-white shadow-lg border border-gray-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            {/* Badge */}
            <div className="inline-block bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Limited Time Offer
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-6xl font-bold tracking-tight text-gray-900">$29</span>
                <span className="text-xl text-gray-500 line-through">$99</span>
              </div>
              <p className="text-lg text-gray-600 font-normal">One-time pre-order price</p>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {[
                'Lifetime access to all features',
                'Priority customer support',
                'Early access to new updates',
                'Exclusive community membership',
                'No recurring fees',
                '30-day money-back guarantee'
              ].map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-600 font-normal leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Pre-Order Now - $29
            </button>

            {/* Trust Badge */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 font-normal">
                🔒 Secure payment powered by Stripe
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 font-normal leading-relaxed">
              <span className="font-semibold text-gray-900">Limited spots available.</span> Price increases to $99 after pre-order period ends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
