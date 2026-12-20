import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CustomDayOverrides,
  WEEKDAY_NAMES_FULL,
  computeStatsForDates,
  formatShortDate,
  getDayInfo,
  getRangeDates,
} from '../data/timetable';

interface HolidaysViewProps {
  overrides: CustomDayOverrides;
  onSelectDate: (dateStr: string) => void;
}

type HolidayFilter = 'all' | 'public' | 'second_sat' | 'sundays' | 'custom';

interface OffDayRow {
  dateStr: string;
  weekday: string;
  title: string;
  category: string;
  note?: string;
  tone: 'red' | 'amber' | 'slate';
}

export const HolidaysView: React.FC<HolidaysViewProps> = ({
  overrides,
  onSelectDate,
}) => {
  const [filter, setFilter] = useState<HolidayFilter>('all');

  const allDates = useMemo(() => getRangeDates(), []);
  const stats = useMemo(
    () => computeStatsForDates(allDates, overrides),
    [allDates, overrides]
  );

  const rows = useMemo<OffDayRow[]>(() => {
    const result: OffDayRow[] = [];

    for (const dateStr of allDates) {
      const info = getDayInfo(dateStr, overrides);
      const weekday = WEEKDAY_NAMES_FULL[info.dayOfWeek];

      if (filter === 'all') {
        if (info.holiday) {
          result.push({
            dateStr,
            weekday,
            title: info.holiday.name,
            category:
              info.holiday.kind === 'public'
                ? 'Public Holiday'
                : info.holiday.kind === 'optional'
                  ? 'Optional Holiday'
                  : 'Observed Holiday',
            note: info.holiday.note,
            tone: info.holiday.kind === 'optional' ? 'amber' : 'red',
          });
        } else if (info.isSecondSaturday) {
          result.push({
            dateStr,
            weekday,
            title: 'Second Saturday',
            category: 'Monthly Off',
            tone: 'red',
          });
        } else if (info.isSunday) {
          result.push({
            dateStr,
            weekday,
            title: 'Sunday',
            category: 'Weekly Off',
            tone: 'slate',
          });
        } else if (info.statusKind === 'custom_holiday') {
          result.push({
            dateStr,
            weekday,
            title: overrides.notes[dateStr] || 'Marked as Holiday',
            category: 'Custom',
            tone: 'red',
          });
        }
      } else if (filter === 'public') {
        if (info.holiday) {
          result.push({
            dateStr,
            weekday,
            title: info.holiday.name,
            category:
              info.holiday.kind === 'public'
                ? 'Public Holiday'
                : info.holiday.kind === 'optional'
                  ? 'Optional Holiday'
                  : 'Observed Holiday',
            note: info.holiday.note,
            tone: info.holiday.kind === 'optional' ? 'amber' : 'red',
          });
        }
      } else if (filter === 'second_sat') {
        if (info.isSecondSaturday) {
          result.push({
            dateStr,
            weekday,
            title: 'Second Saturday',
            category: 'College Closed',
            tone: 'red',
          });
        }
      } else if (filter === 'sundays') {
        if (info.isSunday) {
          result.push({
            dateStr,
            weekday,
            title: 'Sunday',
            category: 'Weekly Off',
            tone: 'slate',
          });
        }
      } else if (filter === 'custom') {
        if (overrides.statusOverrides[dateStr]) {
          const isHol = overrides.statusOverrides[dateStr] === 'holiday';
          result.push({
            dateStr,
            weekday,
            title:
              overrides.notes[dateStr] ||
              (isHol ? 'Marked as Holiday' : 'Marked as Working Day'),
            category: isHol ? 'Custom Holiday' : 'Custom Working Day',
            tone: isHol ? 'red' : 'amber',
          });
        }
      }
    }

    return result;
  }, [allDates, filter, overrides]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Holidays &amp; Off Days
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Telangana government holidays, all Sundays, and second Saturdays from 1 Dec 2026 to 1 May 2027.
        </p>
      </div>

      {/* Semester Summary Row (Single elevation, clean unboxed numbers) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <SummaryCard label="Working Days" value={stats.workingDays} sub={`of ${stats.totalDays} total days`} tone="text-blue-700" />
        <SummaryCard label="Sundays" value={stats.sundays} sub="Weekly off" tone="text-red-700" />
        <SummaryCard label="2nd Saturdays" value={stats.secondSaturdays} sub="Dec – Apr" tone="text-red-700" />
        <SummaryCard
          label="Public Holidays"
          value={stats.publicHolidays}
          sub={`+ ${stats.optionalOrObserved} optional/obs.`}
          tone="text-red-700"
        />
      </div>

      {/* Segmented Filter Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto">
        {[
          { key: 'all' as HolidayFilter, label: 'All Off Days' },
          { key: 'public' as HolidayFilter, label: 'Festivals & Public' },
          { key: 'second_sat' as HolidayFilter, label: '2nd Saturdays' },
          { key: 'sundays' as HolidayFilter, label: 'Sundays' },
          { key: 'custom' as HolidayFilter, label: 'My Overrides' },
        ].map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Holidays List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {rows.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-slate-900">No entries in this filter</p>
            <p className="mt-1 text-xs text-slate-500">
              {filter === 'custom'
                ? 'You have not marked any custom holidays or working days yet. Open any date in Calendar to customize it.'
                : 'No matching dates found.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {rows.map((row) => {
              const titleColor =
                row.tone === 'red'
                  ? 'text-red-800'
                  : row.tone === 'amber'
                    ? 'text-amber-900'
                    : 'text-slate-800';
              return (
                <button
                  key={`${row.dateStr}-${row.category}`}
                  type="button"
                  onClick={() => onSelectDate(row.dateStr)}
                  className="w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 font-mono tabular-nums">
                      <span className="font-semibold text-slate-700">
                        {formatShortDate(row.dateStr)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{row.category}</span>
                    </div>
                    <div className={`mt-0.5 text-sm font-semibold leading-snug ${titleColor}`}>
                      {row.title}
                    </div>
                    {row.note && (
                      <div className="mt-0.5 text-xs text-slate-500 leading-snug">
                        {row.note}
                      </div>
                    )}
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-[11px] text-slate-500 leading-relaxed">
        Holiday list is based on the Telangana government general holiday calendar for Dec 2026 – May 2027. Islamic festival dates depend on moon sighting. Confirm optional holidays (New Year&apos;s Day, May Day) with college administration.
      </p>
    </div>
  );
};

const SummaryCard: React.FC<{
  label: string;
  value: number;
  sub: string;
  tone: string;
}> = ({ label, value, sub, tone }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-4">
    <div className="text-xs font-medium text-slate-500">{label}</div>
    <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${tone}`}>
      {value}
    </div>
    <div className="mt-0.5 text-[11px] text-slate-500">{sub}</div>
  </div>
);
