import React from 'react';
import { Check } from 'lucide-react';
import { advantages } from '../data/mock';

const Advantages = () => {
  return (
    <section id="advantages" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523217582562-09d0def993a6"
                alt="Преимущества Титул строй"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Преимущества</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
                Что делает нас лучшими
              </h2>
            </div>

            <div className="space-y-4">
              {advantages.map((advantage, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-4 p-4 rounded-xl bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg text-slate-700 pt-1">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantages;
