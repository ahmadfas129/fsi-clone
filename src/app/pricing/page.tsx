'use client';

import { useState } from 'react';
import { Check, Zap, Star, Crown } from 'lucide-react';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleCheckout = async (priceId: string, planName: string) => {
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId, plan: planName }),
      });

      const data = await response.json();
      
      if (response.ok && data.url) {
        window.location.href = data.url;
      } else {
        console.error('Checkout error:', data.error);
        alert(data.error || 'Failed to initiate checkout. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to initiate checkout. Please try again.');
    }
  };

  const plans = [
    {
      name: 'Free',
      icon: Star,
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for researchers and students',
      features: [
        'Access to public FSI data',
        'View country rankings',
        'Download CSV exports',
        'Community support',
        'Monthly data updates',
      ],
      cta: 'Get Started',
      popular: false,
      priceId: null,
      color: 'bg-gray-50 border-gray-200',
      buttonColor: 'bg-gray-600 hover:bg-gray-700'
    },
    {
      name: 'Professional',
      icon: Zap,
      price: { monthly: 49, yearly: 470 },
      description: 'For journalists and policy analysts',
      features: [
        'Everything in Free',
        'API access (10,000 requests/month)',
        'Historical data (10 years)',
        'Priority email support',
        'Weekly data updates',
        'Custom data exports',
        'Indicator-level data access',
      ],
      cta: 'Start Free Trial',
      popular: true,
      priceId: {
        monthly: 'price_professional_monthly',
        yearly: 'price_professional_yearly'
      },
      color: 'bg-blue-50 border-blue-500',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: { monthly: 199, yearly: 1910 },
      description: 'For organizations and institutions',
      features: [
        'Everything in Professional',
        'Unlimited API requests',
        'Full historical archive',
        'Dedicated account manager',
        'Real-time data updates',
        'White-label options',
        'Custom integrations',
        'SLA guarantee',
        'Training sessions',
      ],
      cta: 'Contact Sales',
      popular: false,
      priceId: {
        monthly: 'price_enterprise_monthly',
        yearly: 'price_enterprise_yearly'
      },
      color: 'bg-purple-50 border-purple-500',
      buttonColor: 'bg-purple-600 hover:bg-purple-700'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Access comprehensive financial secrecy data with plans designed for every need
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-md">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const price = billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly;
            const period = billingCycle === 'monthly' ? 'month' : 'year';

            return (
              <div
                key={index}
                className={`relative ${plan.color} border-2 rounded-2xl p-8 ${
                  plan.popular ? 'shadow-2xl scale-105' : 'shadow-lg'
                } transition-transform hover:scale-105`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center h-16 w-16 bg-white rounded-full mb-4 shadow-md">
                    <Icon className={`h-8 w-8 ${plan.popular ? 'text-blue-600' : 'text-gray-700'}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {plan.description}
                  </p>
                  <div className="mb-4">
                    <span className="text-5xl font-extrabold text-gray-900">
                      ${price}
                    </span>
                    {price > 0 && (
                      <span className="text-gray-600 ml-2">
                        / {period}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    if (plan.priceId) {
                      const priceId = billingCycle === 'monthly' 
                        ? plan.priceId.monthly 
                        : plan.priceId.yearly;
                      handleCheckout(priceId, plan.name);
                    } else if (plan.name === 'Free') {
                      window.location.href = '/signup';
                    }
                  }}
                  className={`w-full ${plan.buttonColor} text-white py-3 px-6 rounded-lg font-semibold transition-colors`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Features Comparison */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Feature Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Feature</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Free</th>
                  <th className="text-center py-3 px-4 font-semibold text-blue-600">Professional</th>
                  <th className="text-center py-3 px-4 font-semibold text-purple-600">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  ['Country Rankings', true, true, true],
                  ['CSV Exports', true, true, true],
                  ['API Access', false, '10k/month', 'Unlimited'],
                  ['Historical Data', false, '10 years', 'Full archive'],
                  ['Support', 'Community', 'Email', 'Dedicated'],
                  ['Data Updates', 'Monthly', 'Weekly', 'Real-time'],
                  ['Custom Integrations', false, false, true],
                  ['SLA Guarantee', false, false, true],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700">{row[0]}</td>
                    {row.slice(1).map((cell, j) => (
                      <td key={j} className="text-center py-3 px-4">
                        {typeof cell === 'boolean' ? (
                          cell ? (
                            <Check className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <span className="text-gray-400">—</span>
                          )
                        ) : (
                          <span className="text-gray-700 text-sm">{cell}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h3>
          <p className="text-gray-600 mb-6">
            Have questions? Check our{' '}
            <a href="/faq" className="text-blue-600 font-semibold hover:underline">
              FAQ page
            </a>{' '}
            or{' '}
            <a href="mailto:sales@finsecrecyinx.com" className="text-blue-600 font-semibold hover:underline">
              contact our sales team
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
