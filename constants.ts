import { ScheduleEvent, SemesterPeriod, ContactInfo } from './types';

export const ACADEMY_INFO = {
  name: "Akadémia umení v Banskej Bystrici",
  faculty: "Fakulta dramatických umení",
  address_rect: "Kollárova 22, 974 01 Banská Bystrica",
  address_faculty: "Horná 95, 974 01 Banská Bystrica",
  year: "2025/2026",
  date_issued: "31. 07. 2025"
};

export const ENROLLMENT_DATA: { category: string; events: ScheduleEvent[] }[] = [
  {
    category: "I. stupeň (Bakalárske štúdium)",
    events: [
      { program: "Filmová dokumentárna tvorba – 1. ročník", date: "02. 09. 2025", time: "10:00" },
      { program: "Filmová dramaturgia a scenáristika – 1. ročník", date: "02. 09. 2025", time: "10:00" },
      { program: "Herectvo – 1. ročník", date: "02. 09. 2025", time: "13:00" },
      { program: "Divadelná dramaturgia a réžia – 1. ročník", date: "02. 09. 2025", time: "13:00" },
      { program: "Filmová dokumentárna tvorba – 2. ročník", date: "03. 09. 2025", time: "10:00" },
      { program: "Filmová dramaturgia a scenáristika – 2. ročník", date: "03. 09. 2025", time: "10:00" },
      { program: "Herectvo – 2. ročník", date: "03. 09. 2025", time: "13:00" },
      { program: "Divadelná dramaturgia a réžia – 2. ročník", date: "03. 09. 2025", time: "13:00" },
      { program: "Filmová dokumentárna tvorba – 3. ročník", date: "04. 09. 2025", time: "10:00" },
      { program: "Filmová dramaturgia a scenáristika – 3. ročník", date: "04. 09. 2025", time: "10:00" },
      { program: "Herectvo – 3. ročník", date: "04. 09. 2025", time: "13:00" },
      { program: "Divadelná dramaturgia a réžia – 3. ročník", date: "04. 09. 2025", time: "13:00" },
    ]
  },
  {
    category: "II. stupeň (Magisterské štúdium)",
    events: [
      { program: "Filmová dokumentárna tvorba – 1. a 2. ročník", date: "05. 09. 2025", time: "10:00" },
      { program: "Filmová dramaturgia a scenáristika – 1. a 2. ročník", date: "05. 09. 2025", time: "10:00" },
      { program: "Herectvo – 1. a 2. ročník", date: "05. 09. 2025", time: "13:00" },
      { program: "Divadelná dramaturgia a réžia – 1. a 2. ročník", date: "05. 09. 2025", time: "13:00" },
    ]
  },
  {
    category: "III. stupeň (Doktorandské štúdium)",
    events: [
      { program: "Divadelné umenie (všetky ročníky)", date: "26. 09. 2025", time: "09:00" },
      { program: "Filmová a televízna réžia a scenáristika (všetky ročníky)", date: "26. 09. 2025", time: "11:00" },
    ]
  }
];

export const START_INFO = [
  "Študenti 1. ročníka bakalárskeho štúdia (Filmová a televízna réžia a scenáristika): Výučba začína 22. 09. 2025 (workshop Kremnica).",
  "Ostatní študenti: Zahájenie akademického roka a výučba 29. 09. 2025.",
  "Zverejnenie rozvrhov: najneskôr 25. 09. 2025 na www.fdu.aku.sk."
];

export const WINTER_SEMESTER: SemesterPeriod[] = [
  { name: "Výučba", dateRange: "29. 09. 2025 – 19. 12. 2025", details: ["prednášky", "semináre", "cvičenia"] },
  { name: "Skúškové obdobie", dateRange: "22. 12. 2025 – 06. 02. 2026", details: ["vrátane opravných termínov"] },
  { name: "Imatrikulácie", dateRange: "november – december 2025" },
  { name: "Deň otvorených dverí", dateRange: "nov/dec 2025 a feb/mar 2026" },
  { name: "Doktorandské kolokvium", dateRange: "30. 01. 2026", details: ["Ukončenie ZS"] },
];

export const SUMMER_SEMESTER: SemesterPeriod[] = [
  { name: "Výučba (1. a 2. roč. Bc, 1. roč. Mgr)", dateRange: "09. 02. 2026 – 15. 05. 2026" },
  { name: "Výučba (končiace ročníky)", dateRange: "09. 02. 2026 – 17. 04. 2026", details: ["Skrátená výučba"] },
  { name: "Skúškové (končiace ročníky)", dateRange: "20. 04. 2026 – 22. 05. 2026" },
  { name: "Skúškové (ostatní)", dateRange: "18. 05. 2026 – 30. 06. 2026" },
  { name: "Doktorandské kolokvium", dateRange: "12. 06. 2026", details: ["Ukončenie LS"] },
  { name: "Opravné termíny štátnic", dateRange: "do 21. 08. 2026" },
];

export const ADMISSIONS_2026 = {
  applicationDeadline: "15. 12. 2025 (elektronicky)",
  consultations: [
    { program: "Divadelná dramaturgia a réžia", note: "marec, máj 2026 (individuálne)", contact: "katarina.burdova@aku.sk" },
    { program: "Herectvo", note: "05. 03. 2026 (skupinová, reg. do 03.03.)", contact: "richard.sanitra@aku.sk" },
    { program: "Filmová dokumentárna tvorba", note: "individuálne na požiadanie", contact: "lubomir.viluda@aku.sk" },
    { program: "Filmová dramaturgia a scenáristika", note: "individuálne na požiadanie", contact: "marek.janicik@aku.sk" },
  ],
  talentExams: [
    { program: "Herectvo (Bc.)", appDeadline: "13. 03. 2026", examDates: "14. 04. – 16. 04. 2026" },
    { program: "Filmová dram. a scen. (Bc.)", appDeadline: "27. 03. 2026", examDates: "23. 04. – 24. 04. 2026" },
    { program: "Filmová doku. tvorba (Bc.)", appDeadline: "01. 04. 2026", examDates: "23. 04. 2026" },
    { program: "Divadelná dram. a réžia (Bc.)", appDeadline: "06. 05. 2026", examDates: "21. 05. 2026" },
    // Mgr exams
    { program: "Divadelná dram. a réžia (Mgr.)", appDeadline: "06. 05. 2026", examDates: "21. 05. 2026" },
    { program: "Filmová doku. tvorba (Mgr.)", appDeadline: "22. 05. 2026", examDates: "10. 06. 2026" },
    { program: "Filmová dram. a scen. (Mgr.)", appDeadline: "25. 05. 2026", examDates: "04. 06. 2026" },
    { program: "Herectvo (Mgr.)", appDeadline: "28. 05. 2026", examDates: "11. 06. 2026" },
     // Doc exams
    { program: "Divadelné umenie (ArtD.)", appDeadline: "30. 04. 2026", examDates: "22. 05. 2026" },
    { program: "Filmová a tv réžia (ArtD.)", appDeadline: "22. 05. 2026", examDates: "11. 06. 2026" },
  ]
};

export const THESIS_DEADLINES = {
  protocolSubmission: "16. 12. 2025",
  submission: [
    { program: "Divadelná dramaturgia a réžia (Bc/Mgr)", date: "04. 04. 2026" },
    { program: "Filmová dokumentárna tvorba (Bc)", date: "04. 05. 2026" },
    { program: "Herectvo (Bc)", date: "06. 05. 2026" },
    { program: "Herectvo (Mgr)", date: "07. 05. 2026" },
    { program: "Filmová dram. a scenáristika (Bc/Mgr)", date: "11. 05. 2026" },
    { program: "Filmová dokumentárna tvorba (Mgr)", date: "14. 05. 2026" },
    { program: "Divadelné umenie (ArtD.)", date: "05. 05. 2026" },
    { program: "Filmová a tv réžia (ArtD.)", date: "12. 05. 2026" },
  ]
};

export const STATE_EXAMS = [
  { program: "Filmová doku. / Filmová dram. (Bc)", date: "03. 06. a 04. 06. 2026" },
  { program: "Divadelná dram. a réžia (Bc/Mgr)", date: "04. 06. 2026" },
  { program: "Herectvo (Bc)", date: "09. 06. 2026" },
  { program: "Filmová dokumentárna tvorba (Mgr)", date: "10. 06. 2026" },
  { program: "Filmová dram. a scenáristika (Mgr)", date: "10. 06. a 11. 06. 2026" },
  { program: "Herectvo (Mgr)", date: "10. 06. 2026" },
  { program: "Divadelné umenie (ArtD.)", date: "05. 06. 2026" },
  { program: "Filmová a tv réžia (ArtD.)", date: "11. 06. 2026" },
];