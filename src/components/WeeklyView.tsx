import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  COLLEGE_INFO,
  LUNCH_BREAK,
  PERIOD_SLOTS,
  SUBJECTS,
  SubjectKey,
  WEEKDAY_NAMES_SHORT,
  WEEKLY_SCHEDULE_VA,
  formatFacultyDisplay,
} from '../data/timetable';

interface WeeklyViewProps {
  facultyNames: Record<string, string>;
  onOpenPdf: () => void;
  onJumpToWeekday?: (weekday: number) => void;
}

type FilterMode = 'ALL' | 'THEORY' | 'LAB' | SubjectKey;

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  facultyNames,
  onOpenPdf,
  onJumpToWeekday,
}) => {
  const [filter, setFilter] = useState<FilterMode>('ALL');
  const days = [1, 2, 3, 4, 5, 6]; // Mon–Sat

  const morningPeriods = PERIOD_SLOTS.slice(0, 4);
  const afternoonPeriods = PERIOD_SLOTS.slice(4, 7);

  const matchesFilter = (subjectKey: SubjectKey, type: 'theory' | 'lab' | 'project') => {
    if (filter === 'ALL') return true;
    if (filter === 'THEORY') return type === 'theory';
    if (filter === 'LAB') return type === 'lab' || type === 'project';
    return filter === subjectKey;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Weekly Timetable
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            {COLLEGE_INFO.semester} · {COLLEGE_INFO.section} · A.Y. {COLLEGE_INFO.academicYear}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPdf}
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <FileText className="w-3.5 h-3.5" />
          View Original PDF
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { key: 'ALL' as FilterMode, label: 'All' },
          { key: 'THEORY' as FilterMode, label: 'Theory' },
          { key: 'LAB' as FilterMode, label: 'Labs & Project' },
          { key: 'IME' as FilterMode, label: 'IME' },
          { key: 'CADCAM' as FilterMode, label: 'CAD/CAM' },
          { key: 'RAC' as FilterMode, label: 'R & A.C' },
          { key: 'MECH' as FilterMode, label: 'Mechatronics' },
          { key: 'AE' as FilterMode, label: 'AE' },
          { key: 'FPS' as FilterMode, label: 'FPS' },
        ].map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                active
                  ? 'bg-blue-700 border-blue-700 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Desktop / Horizontal-Scroll Table Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-3 px-3 text-xs font-semibold text-slate-600 w-24 border-r border-slate-200">
                  Day
                </th>
                {morningPeriods.map((p) => (
                  <th
                    key={p.num}
                    className="py-2.5 px-2 text-center border-r border-slate-200 w-[12%]"
                  >
                    <div className="text-xs font-bold text-slate-800">{p.roman}</div>
                    <div className="text-[10px] font-mono tabular-nums text-slate-500 mt-0.5 whitespace-nowrap">
                      {p.short}
                    </div>
                  </th>
                ))}
                <th className="py-2.5 px-1.5 text-center border-r border-slate-200 w-12 bg-slate-100/80">
                  <div className="text-[10px] font-semibold text-slate-600 leading-tight">
                    Lunch
                  </div>
                  <div className="text-[9px] font-mono tabular-nums text-slate-500 mt-0.5 whitespace-nowrap">
                    1:20–2
                  </div>
                </th>
                {afternoonPeriods.map((p) => (
                  <th
                    key={p.num}
                    className="py-2.5 px-2 text-center border-r last:border-r-0 border-slate-200 w-[12%]"
                  >
                    <div className="text-xs font-bold text-slate-800">{p.roman}</div>
                    <div className="text-[10px] font-mono tabular-nums text-slate-500 mt-0.5 whitespace-nowrap">
                      {p.short}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((dayNum, rowIdx) => {
                const sessions = WEEKLY_SCHEDULE_VA[dayNum] || [];
                const morning = sessions.filter((s) => s.periodNumbers[0] <= 4);
                const afternoon = sessions.filter((s) => s.periodNumbers[0] >= 5);

                return (
                  <tr
                    key={dayNum}
                    className="border-b last:border-b-0 border-slate-200"
                  >
                    <td className="py-3 px-3 border-r border-slate-200 bg-slate-50/60 align-middle">
                      {onJumpToWeekday ? (
                        <button
                          type="button"
                          onClick={() => onJumpToWeekday(dayNum)}
                          className="text-left group"
                        >
                          <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                            {WEEKDAY_NAMES_SHORT[dayNum]}
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono">V-A</div>
                        </button>
                      ) : (
                        <div>
                          <div className="text-sm font-bold text-slate-900">
                            {WEEKDAY_NAMES_SHORT[dayNum]}
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono">V-A</div>
                        </div>
                      )}
                    </td>

                    {morning.map((s) => {
                      const active = matchesFilter(s.subjectKey, s.type);
                      const subj = SUBJECTS[s.subjectKey];
                      return (
                        <td
                          key={s.id}
                          colSpan={s.periodNumbers.length}
                          className={`p-2.5 border-r border-slate-200 text-center align-middle transition-opacity ${
                            active ? subj.accentBg : 'bg-white opacity-25'
                          }`}
                        >
                          <div className={`text-xs font-bold leading-snug ${subj.accentText}`}>
                            {s.subjectCode}
                          </div>
                          <div className="mt-1 text-[11px] font-mono text-slate-600">
                            {s.facultyCode ? facultyNames[s.facultyCode] || s.facultyCode : '—'}
                          </div>
                        </td>
                      );
                    })}

                    {rowIdx === 0 && (
                      <td
                        rowSpan={days.length}
                        className="bg-slate-100/80 border-r border-slate-200 text-center align-middle px-1"
                      >
                        <div className="flex flex-col items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-500 tracking-widest select-none">
                          {'LUNCH'.split('').map((ch) => (
                            <span key={ch}>{ch}</span>
                          ))}
                        </div>
                        <div className="mt-3 text-[9px] font-mono tabular-nums text-slate-400">
                          {LUNCH_BREAK.durationMin}m
                        </div>
                      </td>
                    )}

                    {afternoon.map((s) => {
                      const active = matchesFilter(s.subjectKey, s.type);
                      const subj = SUBJECTS[s.subjectKey];
                      return (
                        <td
                          key={s.id}
                          colSpan={s.periodNumbers.length}
                          className={`p-2.5 border-r last:border-r-0 border-slate-200 text-center align-middle transition-opacity ${
                            active ? subj.accentBg : 'bg-white opacity-25'
                          }`}
                        >
                          <div className={`text-xs font-bold leading-snug ${subj.accentText}`}>
                            {s.subjectCode}
                          </div>
                          <div className="mt-1 text-[11px] font-mono text-slate-600">
                            {s.facultyCode
                              ? formatFacultyDisplay(s.facultyCode, facultyNames).replace('Code: ', '')
                              : 'Faculty TBD'}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Compact Day Cards (easy thumb reading without sideways scroll) */}
      <div className="md:hidden space-y-3">
        <p className="text-xs font-medium text-slate-500">
          Day-by-day summary (tap a card to jump to the next date)
        </p>
        {days.map((dayNum) => {
          const sessions = (WEEKLY_SCHEDULE_VA[dayNum] || []).filter((s) =>
            matchesFilter(s.subjectKey, s.type)
          );
          if (sessions.length === 0) return null;
          return (
            <button
              key={`mob-${dayNum}`}
              type="button"
              onClick={() => onJumpToWeekday?.(dayNum)}
              className="w-full text-left bg-white border border-slate-200 rounded-2xl p-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-900">
                  {WEEKDAY_NAMES_SHORT[dayNum]}
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {sessions.length} {sessions.length === 1 ? 'session' : 'sessions'}
                </span>
              </div>
              <div className="space-y-2">
                {sessions.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-900">{s.subjectCode}</span>
                      <span className="text-slate-400 mx-1.5" aria-hidden="true">·</span>
                      <span className="text-slate-600 font-mono">
                        {s.facultyCode ? facultyNames[s.facultyCode] || s.facultyCode : 'Dept.'}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-slate-500 shrink-0 whitespace-nowrap">
                      {s.periodsLabel}
                    </span>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-500">
        All sessions run from 10:00 AM to 4:30 PM with Lunch Break from 1:20 PM to 2:00 PM. Second Saturdays and Sundays are holidays.
      </p>
    </div>
  );
};
