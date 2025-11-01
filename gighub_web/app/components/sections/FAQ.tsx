import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/app/lib/constants';

export default function FAQ() {
  return (
    <section id="faq" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <details key={index} className="group bg-gray-50 rounded-xl p-6 cursor-pointer hover:bg-gray-100 transition">
              <summary className="flex justify-between items-center font-semibold text-lg text-gray-900">
                {faq.question}
                <ChevronDown className="w-5 h-5 group-open:rotate-180 transition" />
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
