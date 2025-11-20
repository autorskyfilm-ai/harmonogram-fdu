import React from 'react';
import { WINTER_SEMESTER, SUMMER_SEMESTER } from '../constants';
import { Card } from './Card';
import { Snowflake, Sun } from 'lucide-react';

const TimelineItem: React.FC<{ name: string, dateRange: string, details?: string[] }> = ({ name, dateRange, details }) => (
  <div className="relative pl-6 pb-6 last:pb-0 border-l border-zinc-800 last:border-l-0">
    <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-zinc-600 ring-4 ring-zinc-950"></div>
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
      <span className="text-zinc-100 font-semibold">{name}</span>
      <span className="text-sm font-mono text-zinc-400">{dateRange}</span>
    </div>
    {details && (
      <div className="flex flex-wrap gap-2 mt-1">
        {details.map((d, i) => (
          <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700">
            {d}
          </span>
        ))}
      </div>
    )}
  </div>
);

export const SemesterSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Snowflake className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Zimný Semester</h2>
        </div>
        <Card accentColor="blue" className="h-full">
          <div className="pt-2">
            {WINTER_SEMESTER.map((item, i) => (
              <TimelineItem key={i} {...item} />
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
            <Sun className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Letný Semester</h2>
        </div>
        <Card accentColor="pink" className="h-full">
          <div className="pt-2">
            {SUMMER_SEMESTER.map((item, i) => (
              <TimelineItem key={i} {...item} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};