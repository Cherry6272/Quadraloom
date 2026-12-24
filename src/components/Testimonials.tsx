import React from 'react';
import { TestimonialsSection } from './ui/testimonials-with-marquee';

const testimonials = [
  {
    author: {
      avatar: '/avatars/01.svg',
      name: 'John Doe',
      handle: '@johndoe',
    },
    text: '“QuadraLoom has transformed how our team collaborates. The real-time features are a game-changer, and the platform is incredibly intuitive to use.”',
  },
  {
    author: {
      avatar: '/avatars/02.svg',
      name: 'Jane Smith',
      handle: '@janesmith',
    },
    text: '“The design collaboration tools are top-notch. We can iterate on designs faster than ever before, and the feedback process is seamless.”',
  },
  {
    author: {
      avatar: '/avatars/03.svg',
      name: 'Sam Wilson',
      handle: '@samwilson',
    },
    text: '“Managing complex projects has never been easier. QuadraLoom helps us stay organized and on track, even with remote teams.”',
  },
];

const Testimonials = () => {
  return (
    <TestimonialsSection
      title="What Our Customers Are Saying"
      description="We are trusted by the world's leading companies."
      testimonials={testimonials}
    />
  );
};

export default Testimonials;
