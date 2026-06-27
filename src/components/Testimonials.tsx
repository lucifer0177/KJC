import React from "react";
import { AppState } from "../lib/api.js";
import { TestimonialsSection } from "../../components/ui/testimonial-v2.tsx";

interface TestimonialsProps {
  state: AppState;
  activeProductId: string;
  productName: string;
}

export default function Testimonials({ state, activeProductId, productName }: TestimonialsProps) {
  // Renders the premium brand-aligned Infinite Scrolling Grid as the sole active testimonial experience.
  return (
    <div className="select-none relative w-full" id="testimonials-block">
      <TestimonialsSection />
    </div>
  );
}
