export type SessionType = 'theory' | 'lab' | 'project';

export interface ClassSession {
  id: string;
  periodsLabel: string;
  periodNumbers: number[]; // 1..7
  startTime: string;
  endTime: string;
  durationMin: number;
  subjectCode: string; // matches PDF text
  subjectKey: SubjectKey;
  subjectName: string;
  facultyCode: string; // empty string if unassigned in PDF (e.g. Project Work)
  type: SessionType;
}

export type SubjectKey =
  | 'IME'
  | 'CADCAM'
  | 'RAC'
  | 'MECH'
  | 'AE'
  | 'FPS'
  | 'PROJECT'
  | 'RAC_LAB'
  | 'AUTO_LAB'
  | 'METRO_LAB';

export interface SubjectInfo {
  key: SubjectKey;
  code: string;
  name: string;
  type: SessionType;
  defaultFacultyCode: string;
  weeklyPeriods: number;
  days: string[];
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface HolidayEntry {
  date: string; // YYYY-MM-DD
  name: string;
  shortLabel: string;
  kind: 'public' | 'optional' | 'observed';
  note?: string;
}

export type DayStatusKind =
  | 'working'
  | 'sunday'
  | 'second_saturday'
  | 'public_holiday'
  | 'optional_holiday'
  | 'observed_holiday'
  | 'custom_holiday'
  | 'custom_working';

export interface DayInfo {
  dateStr: string;
  date: Date;
  dayOfWeek: number; // 0 = Sun, 6 = Sat
  inRange: boolean;
  isSunday: boolean;
  isSecondSaturday: boolean;
  holiday?: HolidayEntry;
  statusKind: DayStatusKind;
  statusLabel: string;
  shortCellLabel: string;
  isOffDay: boolean;
  sessions: ClassSession[];
  totalPeriods: number;
}

export const COLLEGE_INFO = {
  college: 'Government Polytechnic, Warangal',
  pin: '506007',
  department: 'Mechanical Engineering Section',
  semester: 'D.M.E - V (Even) Semester',
  section: 'V-A (Section A)',
  academicYear: '2026–27',
  homeBlock: 'R&AC',
  pdfPath: '/assets/aistudio/shiva_a9594527.pdf',
  classIncharges: [
    { section: 'DME - V SEM (A-SECTION)', name: 'B. Madhavi', isCurrent: true },
    { section: 'DME - V SEM (B-SECTION)', name: 'N. Vijay', isCurrent: false },
    { section: 'DME - VI SEM (C-SECTION)', name: 'Md. Rizwan', isCurrent: false },
  ],
};

// Known full faculty names explicitly listed on the official timetable PDF.
// Other codes remain editable locally by the user so no names are fabricated.
export const DEFAULT_FACULTY_NAMES: Record<string, string> = {
  BM: 'B. Madhavi',
};

export const FACULTY_CODES = ['BM', 'VA', 'NVK', 'VS', 'SS', 'BV', 'BSR', 'MM', 'BS'] as const;

export const PERIOD_SLOTS = [
  { num: 1, roman: 'I', start: '10:00 AM', end: '10:50 AM', short: '10:00–10:50' },
  { num: 2, roman: 'II', start: '10:50 AM', end: '11:40 AM', short: '10:50–11:40' },
  { num: 3, roman: 'III', start: '11:40 AM', end: '12:30 PM', short: '11:40–12:30' },
  { num: 4, roman: 'IV', start: '12:30 PM', end: '1:20 PM', short: '12:30–1:20' },
  { num: 5, roman: 'V', start: '2:00 PM', end: '2:50 PM', short: '2:00–2:50' },
  { num: 6, roman: 'VI', start: '2:50 PM', end: '3:40 PM', short: '2:50–3:40' },
  { num: 7, roman: 'VII', start: '3:40 PM', end: '4:30 PM', short: '3:40–4:30' },
];

export const LUNCH_BREAK = {
  label: 'Lunch Break',
  startTime: '1:20 PM',
  endTime: '2:00 PM',
  durationMin: 40,
};

export const RANGE_START = '2026-12-01';
export const RANGE_END = '2027-05-01';

export const CALENDAR_MONTHS = [
  { year: 2026, month: 11, label: 'Dec 2026', fullLabel: 'December 2026', short: 'Dec' },
  { year: 2027, month: 0, label: 'Jan 2027', fullLabel: 'January 2027', short: 'Jan' },
  { year: 2027, month: 1, label: 'Feb 2027', fullLabel: 'February 2027', short: 'Feb' },
  { year: 2027, month: 2, label: 'Mar 2027', fullLabel: 'March 2027', short: 'Mar' },
  { year: 2027, month: 3, label: 'Apr 2027', fullLabel: 'April 2027', short: 'Apr' },
  { year: 2027, month: 4, label: 'May 2027', fullLabel: 'May 2027', short: 'May' },
];

export const SUBJECTS: Record<SubjectKey, SubjectInfo> = {
  IME: {
    key: 'IME',
    code: 'IME',
    name: 'Industrial Management & Entrepreneurship',
    type: 'theory',
    defaultFacultyCode: 'VA',
    weeklyPeriods: 5,
    days: ['Mon', 'Wed', 'Fri'],
    accentBg: 'bg-slate-50',
    accentText: 'text-slate-900',
    accentBorder: 'border-slate-200',
  },
  CADCAM: {
    key: 'CADCAM',
    code: 'CAD/CAM',
    name: 'Computer-Aided Design & Manufacturing',
    type: 'theory',
    defaultFacultyCode: 'NVK',
    weeklyPeriods: 5,
    days: ['Mon', 'Thu', 'Sat'],
    accentBg: 'bg-blue-50/70',
    accentText: 'text-blue-950',
    accentBorder: 'border-blue-200/80',
  },
  RAC: {
    key: 'RAC',
    code: 'R & A.C',
    name: 'Refrigeration & Air Conditioning',
    type: 'theory',
    defaultFacultyCode: 'BM',
    weeklyPeriods: 5,
    days: ['Mon', 'Thu', 'Sat'],
    accentBg: 'bg-sky-50/80',
    accentText: 'text-sky-950',
    accentBorder: 'border-sky-200/80',
  },
  MECH: {
    key: 'MECH',
    code: 'MECHATRONICS',
    name: 'Mechatronics',
    type: 'theory',
    defaultFacultyCode: 'VS',
    weeklyPeriods: 5,
    days: ['Mon', 'Wed', 'Fri'],
    accentBg: 'bg-indigo-50/70',
    accentText: 'text-indigo-950',
    accentBorder: 'border-indigo-200/80',
  },
  AE: {
    key: 'AE',
    code: 'AE',
    name: 'Automobile Engineering',
    type: 'theory',
    defaultFacultyCode: 'SS',
    weeklyPeriods: 5,
    days: ['Tue', 'Thu', 'Sat'],
    accentBg: 'bg-zinc-100/80',
    accentText: 'text-zinc-900',
    accentBorder: 'border-zinc-200',
  },
  FPS: {
    key: 'FPS',
    code: 'FPS',
    name: 'Fluid Power Systems',
    type: 'theory',
    defaultFacultyCode: 'BV',
    weeklyPeriods: 5,
    days: ['Tue', 'Wed', 'Thu'],
    accentBg: 'bg-teal-50/70',
    accentText: 'text-teal-950',
    accentBorder: 'border-teal-200/80',
  },
  PROJECT: {
    key: 'PROJECT',
    code: 'PROJECT WORK',
    name: 'Project Work',
    type: 'project',
    defaultFacultyCode: '',
    weeklyPeriods: 3,
    days: ['Tue'],
    accentBg: 'bg-amber-50/70',
    accentText: 'text-amber-950',
    accentBorder: 'border-amber-200/80',
  },
  RAC_LAB: {
    key: 'RAC_LAB',
    code: 'R&AC LAB',
    name: 'Refrigeration & Air Conditioning Lab',
    type: 'lab',
    defaultFacultyCode: 'BSR',
    weeklyPeriods: 3,
    days: ['Wed'],
    accentBg: 'bg-cyan-50/80',
    accentText: 'text-cyan-950',
    accentBorder: 'border-cyan-200/80',
  },
  AUTO_LAB: {
    key: 'AUTO_LAB',
    code: 'AUTOMATION LAB',
    name: 'Automation Lab',
    type: 'lab',
    defaultFacultyCode: 'MM',
    weeklyPeriods: 3,
    days: ['Fri'],
    accentBg: 'bg-emerald-50/70',
    accentText: 'text-emerald-950',
    accentBorder: 'border-emerald-200/80',
  },
  METRO_LAB: {
    key: 'METRO_LAB',
    code: 'METROLOGY LAB',
    name: 'Metrology Lab',
    type: 'lab',
    defaultFacultyCode: 'BS',
    weeklyPeriods: 3,
    days: ['Sat'],
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-900',
    accentBorder: 'border-slate-300/80',
  },
};

// Official V-A timetable transcribed from Government Polytechnic Warangal PDF (A.Y. 2026-27)
// Keyed by JS Date.getDay(): 1 = Mon ... 6 = Sat
export const WEEKLY_SCHEDULE_VA: Record<number, ClassSession[]> = {
  1: [
    {
      id: 'mon-1-2',
      periodsLabel: 'I–II',
      periodNumbers: [1, 2],
      startTime: '10:00 AM',
      endTime: '11:40 AM',
      durationMin: 100,
      subjectCode: 'IME',
      subjectKey: 'IME',
      subjectName: SUBJECTS.IME.name,
      facultyCode: 'VA',
      type: 'theory',
    },
    {
      id: 'mon-3-4',
      periodsLabel: 'III–IV',
      periodNumbers: [3, 4],
      startTime: '11:40 AM',
      endTime: '1:20 PM',
      durationMin: 100,
      subjectCode: 'CAD/CAM',
      subjectKey: 'CADCAM',
      subjectName: SUBJECTS.CADCAM.name,
      facultyCode: 'NVK',
      type: 'theory',
    },
    {
      id: 'mon-5',
      periodsLabel: 'V',
      periodNumbers: [5],
      startTime: '2:00 PM',
      endTime: '2:50 PM',
      durationMin: 50,
      subjectCode: 'R & A.C',
      subjectKey: 'RAC',
      subjectName: SUBJECTS.RAC.name,
      facultyCode: 'BM',
      type: 'theory',
    },
    {
      id: 'mon-6-7',
      periodsLabel: 'VI–VII',
      periodNumbers: [6, 7],
      startTime: '2:50 PM',
      endTime: '4:30 PM',
      durationMin: 100,
      subjectCode: 'MECHATRONICS',
      subjectKey: 'MECH',
      subjectName: SUBJECTS.MECH.name,
      facultyCode: 'VS',
      type: 'theory',
    },
  ],
  2: [
    {
      id: 'tue-1-2',
      periodsLabel: 'I–II',
      periodNumbers: [1, 2],
      startTime: '10:00 AM',
      endTime: '11:40 AM',
      durationMin: 100,
      subjectCode: 'A.E',
      subjectKey: 'AE',
      subjectName: SUBJECTS.AE.name,
      facultyCode: 'SS',
      type: 'theory',
    },
    {
      id: 'tue-3-4',
      periodsLabel: 'III–IV',
      periodNumbers: [3, 4],
      startTime: '11:40 AM',
      endTime: '1:20 PM',
      durationMin: 100,
      subjectCode: 'FPS',
      subjectKey: 'FPS',
      subjectName: SUBJECTS.FPS.name,
      facultyCode: 'BV',
      type: 'theory',
    },
    {
      id: 'tue-5-7',
      periodsLabel: 'V–VII',
      periodNumbers: [5, 6, 7],
      startTime: '2:00 PM',
      endTime: '4:30 PM',
      durationMin: 150,
      subjectCode: 'PROJECT WORK',
      subjectKey: 'PROJECT',
      subjectName: SUBJECTS.PROJECT.name,
      facultyCode: '',
      type: 'project',
    },
  ],
  3: [
    {
      id: 'wed-1',
      periodsLabel: 'I',
      periodNumbers: [1],
      startTime: '10:00 AM',
      endTime: '10:50 AM',
      durationMin: 50,
      subjectCode: 'MECHATRONICS',
      subjectKey: 'MECH',
      subjectName: SUBJECTS.MECH.name,
      facultyCode: 'VS',
      type: 'theory',
    },
    {
      id: 'wed-2',
      periodsLabel: 'II',
      periodNumbers: [2],
      startTime: '10:50 AM',
      endTime: '11:40 AM',
      durationMin: 50,
      subjectCode: 'IME',
      subjectKey: 'IME',
      subjectName: SUBJECTS.IME.name,
      facultyCode: 'VA',
      type: 'theory',
    },
    {
      id: 'wed-3-4',
      periodsLabel: 'III–IV',
      periodNumbers: [3, 4],
      startTime: '11:40 AM',
      endTime: '1:20 PM',
      durationMin: 100,
      subjectCode: 'FPS',
      subjectKey: 'FPS',
      subjectName: SUBJECTS.FPS.name,
      facultyCode: 'BV',
      type: 'theory',
    },
    {
      id: 'wed-5-7',
      periodsLabel: 'V–VII',
      periodNumbers: [5, 6, 7],
      startTime: '2:00 PM',
      endTime: '4:30 PM',
      durationMin: 150,
      subjectCode: 'R&AC LAB',
      subjectKey: 'RAC_LAB',
      subjectName: SUBJECTS.RAC_LAB.name,
      facultyCode: 'BSR',
      type: 'lab',
    },
  ],
  4: [
    {
      id: 'thu-1-2',
      periodsLabel: 'I–II',
      periodNumbers: [1, 2],
      startTime: '10:00 AM',
      endTime: '11:40 AM',
      durationMin: 100,
      subjectCode: 'R & A.C',
      subjectKey: 'RAC',
      subjectName: SUBJECTS.RAC.name,
      facultyCode: 'BM',
      type: 'theory',
    },
    {
      id: 'thu-3-4',
      periodsLabel: 'III–IV',
      periodNumbers: [3, 4],
      startTime: '11:40 AM',
      endTime: '1:20 PM',
      durationMin: 100,
      subjectCode: 'CAD/CAM',
      subjectKey: 'CADCAM',
      subjectName: SUBJECTS.CADCAM.name,
      facultyCode: 'NVK',
      type: 'theory',
    },
    {
      id: 'thu-5',
      periodsLabel: 'V',
      periodNumbers: [5],
      startTime: '2:00 PM',
      endTime: '2:50 PM',
      durationMin: 50,
      subjectCode: 'FPS',
      subjectKey: 'FPS',
      subjectName: SUBJECTS.FPS.name,
      facultyCode: 'BV',
      type: 'theory',
    },
    {
      id: 'thu-6-7',
      periodsLabel: 'VI–VII',
      periodNumbers: [6, 7],
      startTime: '2:50 PM',
      endTime: '4:30 PM',
      durationMin: 100,
      subjectCode: 'AE',
      subjectKey: 'AE',
      subjectName: SUBJECTS.AE.name,
      facultyCode: 'SS',
      type: 'theory',
    },
  ],
  5: [
    {
      id: 'fri-1-2',
      periodsLabel: 'I–II',
      periodNumbers: [1, 2],
      startTime: '10:00 AM',
      endTime: '11:40 AM',
      durationMin: 100,
      subjectCode: 'IME',
      subjectKey: 'IME',
      subjectName: SUBJECTS.IME.name,
      facultyCode: 'VA',
      type: 'theory',
    },
    {
      id: 'fri-3-4',
      periodsLabel: 'III–IV',
      periodNumbers: [3, 4],
      startTime: '11:40 AM',
      endTime: '1:20 PM',
      durationMin: 100,
      subjectCode: 'MECHATRONICS',
      subjectKey: 'MECH',
      subjectName: SUBJECTS.MECH.name,
      facultyCode: 'VS',
      type: 'theory',
    },
    {
      id: 'fri-5-7',
      periodsLabel: 'V–VII',
      periodNumbers: [5, 6, 7],
      startTime: '2:00 PM',
      endTime: '4:30 PM',
      durationMin: 150,
      subjectCode: 'AUTOMATION LAB',
      subjectKey: 'AUTO_LAB',
      subjectName: SUBJECTS.AUTO_LAB.name,
      facultyCode: 'MM',
      type: 'lab',
    },
  ],
  6: [
    {
      id: 'sat-1',
      periodsLabel: 'I',
      periodNumbers: [1],
      startTime: '10:00 AM',
      endTime: '10:50 AM',
      durationMin: 50,
      subjectCode: 'CAD/CAM',
      subjectKey: 'CADCAM',
      subjectName: SUBJECTS.CADCAM.name,
      facultyCode: 'NVK',
      type: 'theory',
    },
    {
      id: 'sat-2',
      periodsLabel: 'II',
      periodNumbers: [2],
      startTime: '10:50 AM',
      endTime: '11:40 AM',
      durationMin: 50,
      subjectCode: 'AE',
      subjectKey: 'AE',
      subjectName: SUBJECTS.AE.name,
      facultyCode: 'SS',
      type: 'theory',
    },
    {
      id: 'sat-3-4',
      periodsLabel: 'III–IV',
      periodNumbers: [3, 4],
      startTime: '11:40 AM',
      endTime: '1:20 PM',
      durationMin: 100,
      subjectCode: 'R & A.C',
      subjectKey: 'RAC',
      subjectName: SUBJECTS.RAC.name,
      facultyCode: 'BM',
      type: 'theory',
    },
    {
      id: 'sat-5-7',
      periodsLabel: 'V–VII',
      periodNumbers: [5, 6, 7],
      startTime: '2:00 PM',
      endTime: '4:30 PM',
      durationMin: 150,
      subjectCode: 'METROLOGY LAB',
      subjectKey: 'METRO_LAB',
      subjectName: SUBJECTS.METRO_LAB.name,
      facultyCode: 'BS',
      type: 'lab',
    },
  ],
};

// Telangana Government Public Holidays (Dec 1, 2026 – May 1, 2027)
export const HOLIDAYS: HolidayEntry[] = [
  { date: '2026-12-25', name: 'Christmas Day', shortLabel: 'Xmas', kind: 'public' },
  { date: '2026-12-26', name: 'Following Day of Christmas (Boxing Day)', shortLabel: 'Boxing', kind: 'public' },
  { date: '2027-01-01', name: "New Year's Day", shortLabel: 'New Yr', kind: 'optional', note: 'Optional holiday under Telangana govt. list — confirm with college.' },
  { date: '2027-01-14', name: 'Bhogi', shortLabel: 'Bhogi', kind: 'public' },
  { date: '2027-01-15', name: 'Makar Sankranti / Pongal', shortLabel: 'Sankranti', kind: 'public' },
  { date: '2027-01-26', name: 'Republic Day', shortLabel: 'Rep. Day', kind: 'public', note: 'National holiday.' },
  { date: '2027-03-06', name: 'Maha Shivaratri', shortLabel: 'Shivaratri', kind: 'public' },
  { date: '2027-03-10', name: 'Eid-ul-Fitr (Ramzan)', shortLabel: 'Ramzan', kind: 'public', note: 'Subject to moon sighting.' },
  { date: '2027-03-11', name: 'Following Day of Ramzan', shortLabel: 'Ramzan 2', kind: 'public', note: 'Subject to moon sighting.' },
  { date: '2027-03-23', name: 'Holi', shortLabel: 'Holi', kind: 'public' },
  { date: '2027-03-26', name: 'Good Friday', shortLabel: 'Good Fri', kind: 'public' },
  { date: '2027-04-05', name: "Babu Jagjivan Ram's Birthday", shortLabel: 'Jagjivan', kind: 'public' },
  { date: '2027-04-07', name: 'Ugadi', shortLabel: 'Ugadi', kind: 'public' },
  { date: '2027-04-14', name: "Dr. B. R. Ambedkar's Birthday", shortLabel: 'Ambedkar', kind: 'public' },
  { date: '2027-04-15', name: 'Sri Rama Navami', shortLabel: 'Rama Nav', kind: 'public' },
  { date: '2027-05-01', name: "May Day (International Workers' Day)", shortLabel: 'May Day', kind: 'observed', note: 'Observed/restricted holiday — confirm college status.' },
];

export const HOLIDAY_MAP: Record<string, HolidayEntry> = Object.fromEntries(
  HOLIDAYS.map((h) => [h.date, h])
);

export const WEEKDAY_NAMES_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAY_NAMES_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
export const MONTH_NAMES_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateStr(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function isDateInRange(dateStr: string): boolean {
  return dateStr >= RANGE_START && dateStr <= RANGE_END;
}

export function isSecondSaturdayDate(date: Date): boolean {
  const dayOfWeek = date.getDay();
  const dayOfMonth = date.getDate();
  return dayOfWeek === 6 && dayOfMonth >= 8 && dayOfMonth <= 14;
}

export function formatReadableDate(dateStr: string): string {
  const date = parseDateStr(dateStr);
  return `${WEEKDAY_NAMES_FULL[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES_FULL[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatShortDate(dateStr: string): string {
  const date = parseDateStr(dateStr);
  return `${WEEKDAY_NAMES_SHORT[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES_FULL[date.getMonth()].slice(0, 3)}`;
}

export function shiftDateStr(dateStr: string, deltaDays: number): string {
  const date = parseDateStr(dateStr);
  date.setDate(date.getDate() + deltaDays);
  return formatDateStr(date);
}

export interface CustomDayOverrides {
  // 'holiday' marks a regular working day as closed; 'working' overrides optional/observed holiday
  statusOverrides: Record<string, 'holiday' | 'working'>;
  notes: Record<string, string>;
}

export function getDayInfo(
  dateStr: string,
  overrides?: CustomDayOverrides
): DayInfo {
  const date = parseDateStr(dateStr);
  const dayOfWeek = date.getDay();
  const inRange = isDateInRange(dateStr);
  const isSunday = dayOfWeek === 0;
  const isSecondSaturday = isSecondSaturdayDate(date);
  const holiday = HOLIDAY_MAP[dateStr];
  const customStatus = overrides?.statusOverrides?.[dateStr];

  let statusKind: DayStatusKind = 'working';
  let statusLabel = 'Regular Working Day';
  let shortCellLabel = '';
  let isOffDay = false;

  if (customStatus === 'holiday') {
    statusKind = 'custom_holiday';
    statusLabel = 'Holiday (Marked by you)';
    shortCellLabel = 'Holiday';
    isOffDay = true;
  } else if (customStatus === 'working') {
    statusKind = 'custom_working';
    statusLabel = 'Working Day (Marked by you)';
    shortCellLabel = '';
    isOffDay = false;
  } else if (holiday && holiday.kind === 'public') {
    statusKind = 'public_holiday';
    statusLabel = `Public Holiday · ${holiday.name}`;
    shortCellLabel = holiday.shortLabel;
    isOffDay = true;
  } else if (isSunday) {
    statusKind = 'sunday';
    statusLabel = 'Sunday · Weekly Off';
    shortCellLabel = 'Sun';
    isOffDay = true;
  } else if (isSecondSaturday) {
    statusKind = 'second_saturday';
    statusLabel = 'Second Saturday · College Closed';
    shortCellLabel = '2nd Sat';
    isOffDay = true;
  } else if (holiday && holiday.kind === 'optional') {
    statusKind = 'optional_holiday';
    statusLabel = `Optional Holiday · ${holiday.name}`;
    shortCellLabel = holiday.shortLabel;
    isOffDay = false;
  } else if (holiday && holiday.kind === 'observed') {
    statusKind = 'observed_holiday';
    statusLabel = `Observed Holiday · ${holiday.name}`;
    shortCellLabel = holiday.shortLabel;
    isOffDay = true;
  }

  // If custom marked working on a Sunday, fall back to Monday schedule? No, show empty unless Mon-Sat.
  const baseSessions = dayOfWeek >= 1 && dayOfWeek <= 6 ? WEEKLY_SCHEDULE_VA[dayOfWeek] || [] : [];
  const sessions = isOffDay ? [] : baseSessions;
  const totalPeriods = sessions.reduce((acc, s) => acc + s.periodNumbers.length, 0);

  return {
    dateStr,
    date,
    dayOfWeek,
    inRange,
    isSunday,
    isSecondSaturday,
    holiday,
    statusKind,
    statusLabel,
    shortCellLabel,
    isOffDay,
    sessions,
    totalPeriods,
  };
}

export function findNextWorkingDay(fromDateStr: string, overrides?: CustomDayOverrides): DayInfo | null {
  let cursor = shiftDateStr(fromDateStr, 1);
  let steps = 0;
  while (cursor <= RANGE_END && steps < 30) {
    const info = getDayInfo(cursor, overrides);
    if (!info.isOffDay && info.sessions.length > 0) {
      return info;
    }
    cursor = shiftDateStr(cursor, 1);
    steps += 1;
  }
  return null;
}

export function getRangeDates(): string[] {
  const result: string[] = [];
  let cursor = RANGE_START;
  while (cursor <= RANGE_END) {
    result.push(cursor);
    cursor = shiftDateStr(cursor, 1);
  }
  return result;
}

export interface RangeStats {
  totalDays: number;
  workingDays: number;
  sundays: number;
  secondSaturdays: number;
  publicHolidays: number;
  optionalOrObserved: number;
  customHolidays: number;
}

export function computeStatsForDates(dates: string[], overrides?: CustomDayOverrides): RangeStats {
  const stats: RangeStats = {
    totalDays: dates.length,
    workingDays: 0,
    sundays: 0,
    secondSaturdays: 0,
    publicHolidays: 0,
    optionalOrObserved: 0,
    customHolidays: 0,
  };

  for (const d of dates) {
    const info = getDayInfo(d, overrides);
    if (info.isSunday) stats.sundays += 1;
    if (info.isSecondSaturday) stats.secondSaturdays += 1;
    if (info.holiday?.kind === 'public') stats.publicHolidays += 1;
    if (info.holiday?.kind === 'optional' || info.holiday?.kind === 'observed') stats.optionalOrObserved += 1;
    if (info.statusKind === 'custom_holiday') stats.customHolidays += 1;
    if (!info.isOffDay) stats.workingDays += 1;
  }
  return stats;
}

export function getMonthDatesInRange(year: number, month: number): string[] {
  const dates: string[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = formatDateStr(new Date(year, month, d));
    if (isDateInRange(ds)) {
      dates.push(ds);
    }
  }
  return dates;
}

export function formatFacultyDisplay(code: string, facultyNames: Record<string, string>): string {
  if (!code) return 'Department Faculty';
  const full = facultyNames[code]?.trim();
  if (full) {
    return `${full} (${code})`;
  }
  return `Code: ${code}`;
}

export function getDefaultSelectedDate(): string {
  const now = new Date();
  const todayStr = formatDateStr(now);
  if (isDateInRange(todayStr)) return todayStr;
  return '2026-12-21';
}

export function getMonthIndexForDate(dateStr: string): number {
  const d = parseDateStr(dateStr);
  const idx = CALENDAR_MONTHS.findIndex((m) => m.year === d.getFullYear() && m.month === d.getMonth());
  return idx >= 0 ? idx : 0;
}
