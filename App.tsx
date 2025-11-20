import React, { useState } from 'react';
import { ACADEMY_INFO } from './constants';
import { SectionType, NavItem } from './types';
import { Background } from './components/Background';
import { EnrollmentSection } from './components/EnrollmentSection';
import { SemesterSection } from './components/SemesterSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { FinalsSection } from './components/FinalsSection';
import { BookOpen, Calendar, UserPlus, GraduationCap, Menu, X } from 'lucide-react';

const NAV_ITEMS: NavItem[] = [
  { id: SectionType.ENROLLMENT, label: 'Zápisy', icon: <BookOpen className="w-5 h-5" /> },
  { id: SectionType.SEMESTER, label: 'Semester', icon: <Calendar className="w-5 h-5" /> },
  { id: SectionType.ADMISSIONS, label: 'Prijímačky', icon: <UserPlus className="w-5 h-5" /> },
  { id: SectionType.STATE_EXAMS, label: 'Štátnice', icon: <GraduationCap className="w-5 h-5" /> },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionType>(SectionType.ENROLLMENT);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case SectionType.ENROLLMENT: return <EnrollmentSection />;
      case SectionType.SEMESTER: return <SemesterSection />;
      case SectionType.ADMISSIONS: return <AdmissionsSection />;
      case SectionType.STATE_EXAMS: return <FinalsSection />;
      default: return <EnrollmentSection />;
    }
  };

  const NavButton: React.FC<{ item: NavItem, isMobile?: boolean }> = ({ item, isMobile = false }) => (
    <button
      onClick={() => {
        setActiveSection(item.id);
        if (isMobile) setIsMobileMenuOpen(false);
      }}
      className={`
        flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-300 font-medium
        ${activeSection === item.id 
          ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105' 
          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}
        ${isMobile ? 'w-full justify-start text-lg' : ''}
      `}
    >
      {item.icon}
      <span>{item.label}</span>
    </button>
  );

  return (
    <div className="min-h-screen text-zinc-200 selection:bg-purple-500/30 selection:text-purple-200">
      <Background />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase">
              FDU<span className="text-purple-500">.</span>Harmonogram
            </h1>
            <span className="text-xs md:text-sm text-zinc-500 font-mono">{ACADEMY_INFO.year}</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-2">
            {NAV_ITEMS.map(item => <NavButton key={item.id} item={item} />)}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-zinc-950 pt-24 px-6 md:hidden animate-in slide-in-from-top-10">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map(item => <NavButton key={item.id} item={item} isMobile />)}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-32 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 text-center space-y-4">
             <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-500 tracking-tight uppercase">
               {NAV_ITEMS.find(n => n.id === activeSection)?.label}
             </h2>
             <p className="text-zinc-400 max-w-2xl mx-auto">
               Oficiálny harmonogram pre {ACADEMY_INFO.faculty}. <br className="hidden sm:block"/>
               <span className="text-xs opacity-50 font-mono">{ACADEMY_INFO.address_faculty}</span>
             </p>
          </div>

          <div className="animate-in fade-in zoom-in-95 duration-500">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12">
        <div className="container mx-auto px-4 text-center text-zinc-600 text-sm">
          <p className="mb-2">{ACADEMY_INFO.name}</p>
          <p>{ACADEMY_INFO.address_rect}</p>
          <p className="mt-8 font-mono text-xs opacity-50">Vytvorené na základe dokumentu z {ACADEMY_INFO.date_issued}</p>
        </div>
      </footer>
    </div>
  );
}