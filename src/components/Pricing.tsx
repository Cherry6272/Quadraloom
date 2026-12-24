import React from 'react';
import PricingCard from './PricingCard';

const pricingTiers = [
  {
    tier: 'Starter',
    price: '19',
    period: 'month',
    features: [
      '5 Projects',
      '10 GB Storage',
      'Real-time Collaboration',
      'Basic Support',
    ],
  },
  {
    tier: 'Pro',
    price: '49',
    period: 'month',
    features: [
      'Unlimited Projects',
      '100 GB Storage',
      'Real-time Collaboration',
      'Priority Support',
      'Advanced Analytics',
    ],
    isPopular: true,
  },
  {
    tier: 'Enterprise',
    price: 'Contact Us',
    period: '',
    features: [
      'Unlimited Projects',
      'Unlimited Storage',
      'Real-time Collaboration',
      '24/7 Dedicated Support',
      'SSO & Custom Integrations',
    ],
  },
];

const Pricing = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Choose the plan that&apos;s right for you</h2>
          <p className="text-white/80 mt-2">
            Simple, transparent pricing. No hidden fees.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <PricingCard
              key={index}
              tier={tier.tier}
              price={tier.price}
              period={tier.period}
              features={tier.features}
              isPopular={tier.isPopular}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
