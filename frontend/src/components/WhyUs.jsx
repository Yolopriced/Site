import React from 'react';
import { Clock, Shield, Factory, DollarSign } from 'lucide-react';
import { whyUs } from '../data/mock';

const iconMap = {
  1: Clock,
  2: Shield,
  3: Factory,
  4: DollarSign
};

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Почему мы</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
            Почему выбирают именно нас
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUs.map((item) => {
            const Icon = iconMap[item.id];
            return (
              <div
                key={item.id}
                className="group relative p-8 bg-slate-50 hover:bg-white rounded-2xl transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-white group-hover:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-md transition-colors duration-300">
                  <Icon className="w-8 h-8 text-slate-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
