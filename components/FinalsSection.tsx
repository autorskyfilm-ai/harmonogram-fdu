import React from 'react';
import { THESIS_DEADLINES, STATE_EXAMS } from '../constants';
import { Card } from './Card';
import { FileText, GraduationCap } from 'lucide-react';

export const FinalsSection: React.FC = () => {
  return (
    <div className="space-y-8">
      <Card title="Záverečné práce (2026)" accentColor="blue">
        <div className="mb-6 p-4 rounded-lg bg-blue-900/20 border border-blue-800/50 flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-blue-200">Odovzdanie zadania (protokolu)</h4>
            <p className="text-blue-300/80 text-sm">Do {THESIS_DEADLINES.protocolSubmission} na študijnom oddelení.</p>
          </div>
        </div>
        
        <h4 className="text-lg font-bold text-white mb-4">Termíny odovzdania prác (AiS2)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {THESIS_DEADLINES.submission.map((item, i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-zinc-800/40 rounded-lg border border-zinc-800">
              <span className="text-sm text-zinc-300">{item.program}</span>
              <span className="font-mono text-blue-400 font-bold">{item.date}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Štátne skúšky" accentColor="purple">
        <div className="grid grid-cols-1 gap-3">
           {STATE_EXAMS.map((exam, i) => (
             <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-zinc-800/40 rounded-lg border border-zinc-800 hover:border-purple-500/30 transition-all group">
               <div className="flex items-center gap-3">
                 <div className="p-2 rounded-full bg-zinc-900 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                   <GraduationCap className="w-5 h-5" />
                 </div>
                 <span className="font-medium text-zinc-200">{exam.program}</span>
               </div>
               <span className="font-mono text-purple-300 font-bold mt-2 sm:mt-0 pl-12 sm:pl-0">{exam.date}</span>
             </div>
           ))}
        </div>
      </Card>
    </div>
  );
};