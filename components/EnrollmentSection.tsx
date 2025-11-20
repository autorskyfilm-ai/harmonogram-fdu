import React from 'react';
import { ENROLLMENT_DATA, START_INFO } from '../constants';
import { Card } from './Card';
import { Calendar, Clock, Info } from 'lucide-react';

export const EnrollmentSection: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ENROLLMENT_DATA.map((group, index) => (
          <Card key={index} title={group.category} accentColor="blue" className={index === 2 ? "lg:col-span-2" : ""}>
            <div className="space-y-3">
              {group.events.map((evt, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-zinc-800/40 hover:bg-zinc-800/60 transition-colors border border-zinc-800">
                  <div className="font-medium text-zinc-100 mb-2 sm:mb-0">{evt.program}</div>
                  <div className="flex items-center gap-4 text-sm font-mono text-blue-300">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{evt.date}</span>
                    </div>
                    {evt.time && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{evt.time}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card title="Dôležité informácie k začiatku roka" accentColor="purple">
        <ul className="space-y-4">
          {START_INFO.map((info, i) => (
            <li key={i} className="flex gap-3 items-start">
              <Info className="w-5 h-5 text-purple-400 shrink-0 mt-1" />
              <span className="text-zinc-300 leading-relaxed">{info}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};