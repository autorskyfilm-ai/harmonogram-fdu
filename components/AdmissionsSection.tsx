import React from 'react';
import { ADMISSIONS_2026 } from '../constants';
import { Card } from './Card';
import { CalendarCheck, Mail, ExternalLink, AlertTriangle } from 'lucide-react';

export const AdmissionsSection: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card title="Prihlášky" accentColor="green">
            <div className="flex flex-col h-full justify-center space-y-4">
              <div className="flex items-center gap-3">
                <CalendarCheck className="w-6 h-6 text-green-400" />
                <div>
                  <div className="text-sm text-zinc-400">Termín podania (elektronicky)</div>
                  <div className="text-xl font-bold text-white">{ADMISSIONS_2026.applicationDeadline}</div>
                </div>
              </div>
              <a href="https://e-prihlaska.aku.sk" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-medium transition-colors">
                e-prihlaska.aku.sk <ExternalLink className="w-4 h-4" />
              </a>
            </div>
         </Card>
         
         <Card title="Konzultácie (Jar 2026)" accentColor="purple">
            <div className="space-y-3">
              {ADMISSIONS_2026.consultations.map((c, i) => (
                <div key={i} className="text-sm border-b border-zinc-800 last:border-0 pb-2 last:pb-0">
                  <div className="font-semibold text-purple-300">{c.program}</div>
                  <div className="text-zinc-400">{c.note}</div>
                  <div className="flex items-center gap-1 text-zinc-500 mt-1">
                    <Mail className="w-3 h-3" /> {c.contact}
                  </div>
                </div>
              ))}
            </div>
         </Card>
      </div>

      {/* Table for Exams */}
      <Card title="Termíny talentových skúšok" accentColor="pink">
         <div className="overflow-x-auto">
           <table className="w-full text-left text-sm text-zinc-400">
             <thead className="bg-zinc-800/50 text-zinc-200 uppercase font-mono">
               <tr>
                 <th className="px-4 py-3 rounded-tl-lg">Študijný program</th>
                 <th className="px-4 py-3">Podanie prihlášky do</th>
                 <th className="px-4 py-3 rounded-tr-lg">Dátum skúšky</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-zinc-800">
               {ADMISSIONS_2026.talentExams.map((exam, i) => (
                 <tr key={i} className="hover:bg-zinc-800/30 transition-colors">
                   <td className="px-4 py-3 text-zinc-200 font-medium">{exam.program}</td>
                   <td className="px-4 py-3 text-red-300 font-mono">{exam.appDeadline}</td>
                   <td className="px-4 py-3 text-white font-mono">{exam.examDates}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
         <div className="mt-4 flex gap-2 p-3 rounded-lg bg-yellow-900/20 border border-yellow-900/50 text-yellow-200 text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p>Poplatok za prijímacie konanie musí byť uhradený najneskôr 3 dni pred konaním skúšky.</p>
         </div>
      </Card>
    </div>
  );
};