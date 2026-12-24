import React from 'react';
import { Button } from './ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  tier: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

const PricingCard = ({ tier, price, period, features, isPopular }: PricingCardProps) => {
  return (
    <div
      className={cn(
        'border rounded-lg p-6 flex flex-col',
        isPopular ? 'bg-blue-to-purple border-purple-500 shadow-lg backdrop-blur-sm text-white' : 'bg-card border text-card-foreground'
      )}
    >
      {isPopular && (
        <div className="bg-white text-purple-600 font-bold text-sm px-3 py-1 rounded-full self-start mb-4">
          Popular
        </div>
      )}
      <h3 className="text-2xl font-bold">{tier}</h3>
      <p className="text-4xl font-bold mt-4">
        ${price}
        <span className="text-lg font-normal text-muted-foreground">/{period}</span>
      </p>
      <p className="text-muted-foreground mt-2">Billed annually.</p>
      <ul className="flex-grow mt-8 space-y-4">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <Check className="h-5 w-5 text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button className="mt-8 w-full" variant={isPopular ? 'secondary' : 'default'}>
        Get Started
      </Button>
    </div>
  );
};

export default PricingCard;
