import React, { useMemo, useState } from 'react';
import { CalendarDays, CalendarOff, Table2, Users } from 'lucide-react';
import {
  COLLEGE_INFO,
  RANGE_END,
  RANGE_START,
  findNextWorkingDay,
  formatDateStr,
  getDefaultSelectedDate,
  getMonthIndexForDate,
  isDateInRange,
  shiftDateStr,
} from './data/timetable';
import { useLocalScheduleState } from './hooks/useLocalOverrides';
import { usePWAInstall } from './hooks/usePWAInstall';
import { CalendarView } from './components/CalendarView';
import { WeeklyView } from './components/WeeklyView';
import { HolidaysView } from './components/HolidaysView';
import { FacultyView } from './components/FacultyView';
import { PdfModal } from './components/PdfModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

type TabKey = 'calendar' | 'weekly' | 'holidays' | 'faculty';

const NAV_ITEMS: Array<{ key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { key: 'calendar', label: 'Calendar', icon: CalendarDays },
  { key: 'weekly', label: 'Weekly', icon: Table2 },
  { key: 'holidays', label: 'Holidays', icon: CalendarOff },
  { key: 'faculty', label: 'Faculty', icon: Users },
];

export default function App() {
  const todayStr = useMemo(() => formatDateStr(new Date()), []);
  const initialDate = useMemo(() => getDefaultSelectedDate(), []);

  const [activeTab, setActiveTab] = useState<TabKey>('calendar');
  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [monthIndex, setMonthIndex] = useState<number>(() => getMonthIndexForDate(initialDate));
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);
  const [pdfOpen, setPdfOpen] = useState<boolean>(false);

  const {
    overrides,
    facultyNames,
    setDayStatusOverride,
    setDayNote,
    setFacultyName,
  } = useLocalScheduleState();

  const { isInstalled } = usePWAInstall();

  const handleSelectDate = (dateStr: string, openMobileSheet = false) => {
    if (!isDateInRange(dateStr)) return;
    setSelectedDate(dateStr);
    setMonthIndex(getMonthIndexForDate(dateStr));
    if (openMobileSheet && window.innerWidth < 1024) {
      setSheetOpen(true);
    }
  };

  const handleJumpToday = () => {
    const target = isDateInRange(todayStr) ? todayStr : '2026-12-21';
    setActiveTab('calendar');
    setSelectedDate(target);
    setMonthIndex(getMonthIndexForDate(target));
    setSheetOpen(false);
  };

  const handleJumpFromHolidayList = (dateStr: string) => {
    setActiveTab('calendar');
    setSelectedDate(dateStr);
    setMonthIndex(getMonthIndexForDate(dateStr));
    setSheetOpen(false);
  };

  const handleJumpToWeekday = (targetWeekday: number) => {
    let cursor = selectedDate;
    if (cursor < RANGE_START) cursor = RANGE_START;
    for (let i = 0; i < 14; i++) {
      const [y, m, d] = cursor.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      if (dt.getDay() === targetWeekday && isDateInRange(cursor)) {
        setActiveTab('calendar');
        setSelectedDate(cursor);
        setMonthIndex(getMonthIndexForDate(cursor));
        return;
      }
      cursor = shiftDateStr(cursor, 1);
      if (cursor > RANGE_END) break;
    }
    const nextWork = findNextWorkingDay(RANGE_START, overrides);
    if (nextWork) {
      setActiveTab('calendar');
      setSelectedDate(nextWork.dateStr);
      setMonthIndex(getMonthIndexForDate(nextWork.dateStr));
    }
  };

  const todayButton = (
    <button
      type="button"
      onClick={handleJumpToday}
      className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
    >
      Today
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-slate-900">
      {/* Compact Sticky Top Bar — Strict 3-Zone Contract (h-12 = 48px on mobile) */}
      <header className="sticky top-0 z-30 h-12 md:h-14 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('calendar')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            DME V-A
          </button>

          {/* Zone 2: Desktop single-line nav links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-blue-700 text-blue-700 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <PWAInstallButton fallback={todayButton} />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-10">
        {/* Quiet Institutional Context Line */}
        <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{COLLEGE_INFO.college}</span>
          <span aria-hidden="true">·</span>
          <span>{COLLEGE_INFO.semester}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">A.Y. {COLLEGE_INFO.academicYear}</span>
        </div>

        {activeTab === 'calendar' && (
          <CalendarView
            monthIndex={monthIndex}
            selectedDate={selectedDate}
            todayStr={todayStr}
            facultyNames={facultyNames}
            overrides={overrides}
            sheetOpen={sheetOpen}
            onChangeMonth={setMonthIndex}
            onSelectDate={handleSelectDate}
            onCloseSheet={() => setSheetOpen(false)}
            onSetStatusOverride={setDayStatusOverride}
            onSetNote={setDayNote}
            onOpenPdf={() => setPdfOpen(true)}
          />
        )}

        {activeTab === 'weekly' && (
          <WeeklyView
            facultyNames={facultyNames}
            onOpenPdf={() => setPdfOpen(true)}
            onJumpToWeekday={handleJumpToWeekday}
          />
        )}

        {activeTab === 'holidays' && (
          <HolidaysView
            overrides={overrides}
            onSelectDate={handleJumpFromHolidayList}
          />
        )}

        {activeTab === 'faculty' && (
          <FacultyView
            facultyNames={facultyNames}
            onUpdateFacultyName={setFacultyName}
          />
        )}

        {/* Quiet Footer */}
        <footer className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <div>
            DME V-A Schedule · 1 Dec 2026 – 1 May 2027 · Class In-charge: B. Madhavi
          </div>
          <div className="flex items-center gap-3">
            {!isInstalled && (
              <span>Tip: Use browser menu &rarr; Add to Home screen to install offline.</span>
            )}
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Tab Navigation (Thumb Zone, h-14 = 56px; top+bottom = 104px < 15% cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-4 h-14 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? 'text-blue-700' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium leading-none tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <PdfModal open={pdfOpen} onClose={() => setPdfOpen(false)} />
      <OfflineIndicator />
    </div>
  );
}
