import React from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { Button } from './ui/button';

const Hero = ({ onContactClick }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAzNmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIGZpbGw9IiMwMDAiIG9wYWNpdHk9Ii4wMiIvPjwvZz48L3N2Zz4=')] opacity-40"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200 shadow-sm">
              <Home className="w-4 h-4 mr-2 text-slate-700" />
              <span className="text-sm font-medium text-slate-700">Премиальное загородное строительство</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
              Дома вашей мечты в Подмосковье
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed">
              Создаём загородные дома премиум класса с 2009 года. Полный цикл строительства от проектирования до сдачи под ключ.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onContactClick}
                size="lg"
                className="bg-slate-800 hover:bg-slate-700 text-lg px-8 py-6 transition-all hover:shadow-lg"
              >
                Получить консультацию
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-slate-300 hover:bg-slate-50 transition-all"
              >
                Наши услуги
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-4xl font-bold text-slate-900">200+</div>
                <div className="text-sm text-slate-600 mt-1">Построенных домов</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-slate-900">15</div>
                <div className="text-sm text-slate-600 mt-1">Лет на рынке</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-slate-900">5 лет</div>
                <div className="text-sm text-slate-600 mt-1">Гарантия качества</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1605018075968-b014b8d2e487"
                    alt="Загородный дом"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1587913560680-7f8187bf9634"
                    alt="Современная архитектура"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1523217582562-09d0def993a6"
                    alt="Современный дом"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1760104176110-abfb35d749df"
                    alt="Загородное строительство"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
