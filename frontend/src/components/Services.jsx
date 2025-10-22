import React from 'react';
import { Home, Pencil, Wrench, Trees } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { services } from '../data/mock';

const iconMap = {
  1: Home,
  2: Pencil,
  3: Wrench,
  4: Trees
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Услуги</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
            Полный спектр строительных услуг
          </h2>
          <p className="text-lg text-slate-600 mt-6">
            От идеи до реализации — мы сопровождаем вас на каждом этапе строительства вашего дома
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.id];
            return (
              <Card
                key={service.id}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-slate-200 bg-white"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-slate-100 group-hover:bg-slate-800 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-slate-700 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                  <CardDescription className="text-slate-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
