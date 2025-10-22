import React from 'react';
import { Card, CardContent } from './ui/card';
import { team } from '../data/mock';

const Team = () => {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Наша команда</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
            Профессионалы своего дела
          </h2>
          <p className="text-lg text-slate-600 mt-6">
            Команда опытных специалистов, которые воплощают ваши мечты в реальность
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <Card key={member.id} className="group overflow-hidden border-slate-200 hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-slate-600 font-medium mb-2">{member.position}</p>
                <p className="text-sm text-slate-500">{member.experience}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
