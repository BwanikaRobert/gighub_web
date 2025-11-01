import { Check } from 'lucide-react';
import { BENEFIT_DATA, PROVIDER_BENEFITS } from '@/app/lib/constants';

export default function Benefits() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose GigHub?
            </h2>
            <div className="space-y-6">
              {BENEFIT_DATA.map((benefit, index) => (
                <div key={index} className="flex space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500 flex-shrink-0">
                    {benefit.iconName}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-6">For Service Providers</h3>
            <ul className="space-y-4">
              {PROVIDER_BENEFITS.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-8 bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition w-full">
              Join as Provider
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
