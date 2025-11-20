import React from 'react';

export enum SectionType {
  ENROLLMENT = 'enrollment',
  SEMESTER = 'semester',
  ADMISSIONS = 'admissions',
  THESIS = 'thesis',
  STATE_EXAMS = 'state_exams',
}

export interface ScheduleEvent {
  program: string;
  date: string;
  time?: string;
  note?: string;
}

export interface SemesterPeriod {
  name: string;
  dateRange: string;
  details?: string[];
}

export interface ContactInfo {
  department: string;
  email: string;
  name?: string;
}

export interface NavItem {
  id: SectionType;
  label: string;
  icon: React.ReactNode;
}