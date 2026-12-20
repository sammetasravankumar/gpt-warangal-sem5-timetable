import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import {
  CALENDAR_MONTHS,
  CustomDayOverrides,
  WEEKDAY_NAMES_SHORT,
  computeStatsForDates,
  formatDateStr,
  getDayInfo,
  getMonthDatesInRange,
  isDateInRange,
} from '../data/timetable';
import { DayDetailPanel } from './DayDetailPanel';

interface CalendarViewProps {
  monthIndex: number;
  selectedDate: string;
  todayStr: string;
  facultyNames: Record<string, string>;
  overrides: CustomDayOverrides;
  sheetOpen: boolean;
  onChangeMonth: (nextIndex: number) => void;
  onSelectDate: (dateStr: string, openMobileSheet?: boolean) => void;
  onCloseSheet: () => void;
  onSetStatusOverride: (dateStr: string, status: 'holiday' | 'working' | null) => void;
  onSetNote: (dateStr: string, note: string) => void;
  onOpenPdf: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  monthIndex,
  selectedDate,
  todayStr,
  facultyNames,
  overrides,
  sheetOpen,
  onChangeMonth,
  onSelectDate,
  onCloseSheet,
  onSetStatusOverride,
  onSetNote,
  onOpenPdf,
}) => {
  const activeMonth = CALENDAR_MONTHS[monthIndex];

  const gridCells = useMemo(() => {
    const firstDay = new Date(activeMonth.year, activeMonth.month, 1);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(activeMonth.year, activeMonth.month + 1, 0).getDate();
    const cells: Array<string | null> = [];

    for (let i = 0; i < startWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(formatDateStr(new Date(activeMonth.year, activeMonth.month, d)));
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [activeMonth.year, activeMonth.month]);

  const monthDates = useMemo(
    () => getMonthDatesInRange(activeMonth.year, activeMonth.month),
    [activeMonth.year, activeMonth.month]
  );

  const monthStats = useMemo(
    () => computeStatsForDates(monthDates, overrides),
    [monthDates, overrides]
  );

  const selectedDayInfo = useMemo(
    () => getDayInfo(selectedDate, overrides),
    [selectedDate, overrides]
  );

  const canPrevMonth = monthIndex > 0;
  const canNextMonth = monthIndex < CALENDAR_MONTHS.length - 1;

  return (
    <div className="space-y-5">
      {/* Compact Month Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {activeMonth.fullLabel}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600 tabular-nums">
            <span>{monthStats.workingDays} working</span>
            <span aria-hidden="true">·</span>
            <span className="text-red-700 font-medium">{monthStats.sundays} Sundays</span>
            <span aria-hidden="true">·</span>
            <span className="text-red-700 font-medium">{monthStats.secondSaturdays} 2nd Sat</span>
            {monthStats.publicHolidays > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-red-700 font-medium">
                  {monthStats.publicHolidays} {monthStats.publicHolidays === 1 ? 'holiday' : 'holidays'}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPdf}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            Original PDF
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => canPrevMonth && onChangeMonth(monthIndex - 1)}
              disabled={!canPrevMonth}
              aria-label="Previous month"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => canNextMonth && onChangeMonth(monthIndex + 1)}
              disabled={!canNextMonth}
              aria-label="Next month"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Month Selector Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto no-scrollbar">
        {CALENDAR_MONTHS.map((m, idx) => {
          const active = idx === monthIndex;
          return (
            <button
              key={m.label}
              type="button"
              onClick={() => onChangeMonth(idx)}
              className={`flex-1 min-w-[68px] min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.short} {String(m.year).slice(2)}
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Split on Desktop: Calendar Grid + Day Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-3 sm:p-5">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEKDAY_NAMES_SHORT.map((name, idx) => (
              <div
                key={name}
                className={`text-center text-[11px] font-semibold py-1 ${
                  idx === 0 ? 'text-red-700' : 'text-slate-500'
                }`}
              >
                {name}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {gridCells.map((dateStr, idx) => {
              if (!dateStr) {
                return <div key={`empty-${idx}`} className="min-h-[54px] sm:min-h-[72px]" aria-hidden="true" />;
              }

              const inRange = isDateInRange(dateStr);
              if (!inRange) {
                const dayNum = Number(dateStr.split('-')[2]);
                return (
                  <div
                    key={dateStr}
                    className="min-h-[54px] sm:min-h-[72px] rounded-xl border border-transparent flex flex-col items-center justify-start pt-2 px-1 opacity-30 select-none"
                  >
                    <span className="text-sm font-medium font-mono tabular-nums text-slate-400">
                      {dayNum}
                    </span>
                    <span className="hidden sm:block mt-1 text-[10px] text-slate-400 truncate max-w-full">
                      Out
                    </span>
                  </div>
                );
              }

              const info = getDayInfo(dateStr, overrides);
              const dayNum = info.date.getDate();
              const isSelected = dateStr === selectedDate;
              const isToday = dateStr === todayStr;
              const hasNote = Boolean(overrides.notes[dateStr]?.trim());

              const isRedDay =
                info.statusKind === 'public_holiday' ||
                info.statusKind === 'sunday' ||
                info.statusKind === 'second_saturday' ||
                info.statusKind === 'observed_holiday' ||
                info.statusKind === 'custom_holiday';

              const isAmberDay = info.statusKind === 'optional_holiday';

              let cellStyle =
                'bg-white border-slate-100 text-slate-900 hover:border-blue-300 hover:bg-blue-50/40';
              if (isSelected) {
                cellStyle = 'bg-blue-700 border-blue-700 text-white shadow-sm';
              } else if (isRedDay) {
                cellStyle = 'bg-red-50/75 border-red-100 text-red-900 hover:border-red-300';
              } else if (isAmberDay) {
                cellStyle = 'bg-amber-50/75 border-amber-200/80 text-amber-950 hover:border-amber-300';
              }

              const todayRing = isToday && !isSelected ? 'ring-2 ring-blue-700/45 ring-inset' : '';

              let subLabel = info.shortCellLabel;
              if (!subLabel && !info.isOffDay) {
                subLabel = `${info.sessions.length} cls`;
              }

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => onSelectDate(dateStr, true)}
                  aria-label={`${info.date.getDate()} ${activeMonth.fullLabel}, ${info.statusLabel}`}
                  aria-pressed={isSelected}
                  className={`relative min-h-[56px] sm:min-h-[76px] rounded-xl border flex flex-col items-center justify-between py-1.5 sm:py-2 px-0.5 sm:px-1.5 text-center transition-colors ${cellStyle} ${todayRing}`}
                >
                  <div className="w-full flex items-center justify-center relative">
                    <span className="text-sm sm:text-[15px] font-semibold font-mono tabular-nums leading-none">
                      {dayNum}
                    </span>
                    {hasNote && (
                      <span
                        title="Has saved note"
                        className={`absolute right-0.5 -top-0.5 text-[10px] font-bold leading-none ${
                          isSelected ? 'text-blue-200' : 'text-blue-700'
                        }`}
                      >
                        *
                      </span>
                    )}
                  </div>

                  <span
                    className={`w-full text-[9px] sm:text-[11px] font-medium leading-tight truncate px-0.5 ${
                      isSelected
                        ? 'text-blue-100'
                        : isRedDay
                          ? 'text-red-700'
                          : isAmberDay
                            ? 'text-amber-800'
                            : 'text-slate-500 font-mono'
                    }`}
                  >
                    {subLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Unboxed Legend */}
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600">
            <span className="text-slate-700 font-medium">Legend:</span>
            <span><strong className="text-red-700 font-semibold">Red cell</strong> · Sun / 2nd Sat / Holiday</span>
            <span><strong className="text-amber-800 font-semibold">Amber</strong> · Optional holiday</span>
            <span><strong className="text-blue-700 font-semibold">Blue outline</strong> · Today</span>
            <span><strong className="text-blue-700 font-semibold">*</strong> · Saved note</span>
          </div>

          <p className="mt-2.5 text-[11px] text-slate-500">
            Semester range: 1 Dec 2026 – 1 May 2027. Tap any date to view all classes, timings, and faculty.
          </p>
        </section>

        {/* Desktop Inline Day Detail Panel */}
        <aside className="hidden lg:block lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sticky top-18">
          <DayDetailPanel
            day={selectedDayInfo}
            facultyNames={facultyNames}
            overrides={overrides}
            onSelectDate={(d) => onSelectDate(d, false)}
            onSetStatusOverride={onSetStatusOverride}
            onSetNote={onSetNote}
          />
        </aside>

        {/* Mobile Inline Selected Day Card (below calendar) */}
        <section className="lg:hidden bg-white border border-slate-200 rounded-2xl p-4">
          <DayDetailPanel
            day={selectedDayInfo}
            facultyNames={facultyNames}
            overrides={overrides}
            onSelectDate={(d) => onSelectDate(d, false)}
            onSetStatusOverride={onSetStatusOverride}
            onSetNote={onSetNote}
          />
        </section>
      </div>

      {/* Mobile Bottom Sheet on Date Tap */}
      {sheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px]"
          onClick={onCloseSheet}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Day schedule details"
            className="animate-sheet-up w-full max-h-[86vh] overflow-y-auto bg-white rounded-t-3xl px-4 pt-2.5 pb-6 pb-safe shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-3" />
            <DayDetailPanel
              day={selectedDayInfo}
              facultyNames={facultyNames}
              overrides={overrides}
              onSelectDate={(d) => onSelectDate(d, true)}
              onSetStatusOverride={onSetStatusOverride}
              onSetNote={onSetNote}
              onClose={onCloseSheet}
              isSheet
            />
          </div>
        </div>
      )}
    </div>
  );
};
