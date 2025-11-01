'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/app/lib/constants';

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section id="testimonials" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600">
            Real experiences from real people
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="flex mb-4">
              {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-orange-500 text-orange-500" />
              ))}
            </div>
            <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
              {TESTIMONIALS[activeTestimonial].content}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-lg text-gray-900">
                  {TESTIMONIALS[activeTestimonial].name}
                </div>
                <div className="text-gray-600">
                  {TESTIMONIALS[activeTestimonial].role}
                </div>
              </div>
              <div className="flex space-x-2">
                {TESTIMONIALS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition ${
                      index === activeTestimonial ? 'bg-orange-500 w-8' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
