import { Search, CreditCard, MessageCircle, Star } from 'lucide-react';
import { FEATURE_DATA } from '@/app/lib/constants';

const ICON_MAP = {
  Search,
  CreditCard,
  MessageCircle,
  Star
};

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need in One App
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            GigHub brings together all the tools you need to find, hire, and pay service providers effortlessly
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURE_DATA.map((feature, index) => {
            const IconComponent = ICON_MAP[feature.iconName as keyof typeof ICON_MAP];
            return (
              <div 
                key={index}
                className="group p-8 rounded-2xl border-2 border-gray-100 hover:border-orange-500 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
