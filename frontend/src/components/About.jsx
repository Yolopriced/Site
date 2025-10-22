import React from 'react';
import { Award, Target, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">О компании</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
                Титул строй — лидер загородного строительства
              </h2>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed">
              С 2009 года мы создаём загородные дома премиум класса в Московской области. Наша команда профессионалов реализовала более 200 проектов, от современных вилл до уютных семейных домов.
            </p>

            <p className="text-lg text-slate-600 leading-relaxed">
              Мы не просто строим дома — мы воплощаем мечты наших клиентов о комфортной загородной жизни. Используем только проверенные технологии и качественные материалы.
            </p>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 pt-4">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="font-semibold text-slate-900">Качество</h3>
                <p className="text-sm text-slate-600">5 лет гарантии на все работы</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="font-semibold text-slate-900">Точность</h3>
                <p className="text-sm text-slate-600">Соблюдаем все сроки</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="font-semibold text-slate-900">Команда</h3>
                <p className="text-sm text-slate-600">Опытные специалисты</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1760473537243-72168ffd273c"
                alt="О компании Титул строй"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl max-w-xs">
              <div className="text-3xl font-bold text-slate-900">200+</div>
              <div className="text-slate-600 mt-1">Реализованных проектов загородных домов по всей Московской области</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
