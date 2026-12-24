import React from 'react';
import FeatureCard from './FeatureCard';
import { Zap, Shield, Users, GitBranch } from 'lucide-react';

const features = [
  {
    icon: <Zap className="h-6 w-6 text-white" />,
    title: 'Real-time Collaboration',
    description: 'Work together on documents, code, and designs in real-time with multiplayer cursors and presence.',
    imageSrc: '/file.svg',
  },
  {
    icon: <Shield className="h-6 w-6 text-white" />,
    title: 'Enterprise-grade Security',
    description: 'Your data is safe with us. We offer end-to-end encryption, SSO, and granular access controls.',
    imageSrc: '/globe.svg',
  },
  {
    icon: <Users className="h-6 w-6 text-white" />,
    title: 'Team Management',
    description: 'Organize your teams, assign roles, and manage permissions with ease. Keep your projects on track.',
    imageSrc: '/next.svg',
  },
  {
    icon: <GitBranch className="h-6 w-6 text-white" />,
    title: 'Version Control',
    description: 'Never lose your work. QuadraLoom automatically saves your changes and allows you to go back in time.',
    imageSrc: '/vercel.svg',
  },
];

const Features = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Powerful Features to Boost Your Productivity</h2>
          <p className="text-white/80 mt-2">
            QuadraLoom is packed with features to help you and your team do your best work.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              imageSrc={feature.imageSrc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
