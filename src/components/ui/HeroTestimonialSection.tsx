import { TestimonialCard } from "@/components/ui/TestimonialCard";

export default function HeroTestimonialSection() {
  const testimonial = {
    author: {
      name: "John Doe",
      handle: "@john.doe",
      avatar: "/avatars/01.svg",
    },
    text: "This is a great product! I would recommend it to anyone.",
  };

  return <TestimonialCard author={testimonial.author} text={testimonial.text} />;
}