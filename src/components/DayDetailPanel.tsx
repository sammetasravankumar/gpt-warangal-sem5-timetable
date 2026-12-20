import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  NotebookPen,
  RotateCcw,
  UserRound,
  X,
} from 'lucide-react';
import {
  COLLEGE_INFO,
  CustomDayOverrides,
  DayInfo,
  LUNCH_BREAK,
  RANGE_END,
  RANGE_START,
  findNextWorkingDay,
  formatFacultyDisplay,
  formatReadableDate,
  formatShortDate,
  shiftDateStr,
} from '../data/timetable';

interface DayDetailPanelProps {
  day: DayInfo;
  facultyNames: Record<string, string>;
  overrides: CustomDayOverrides;
  onSelectDate: (dateStr: string) => void;
  onSetStatusOverride: (dateStr: string, status: 'holiday' | 'working' | null) => void;
  onSetNote: (dateStr: string, note: string) => void;
  onClose?: () => void;
  isSheet?: boolean;
}

export const DayDetailPanel: React.FC<DayDetailPanelProps> = ({
  day,
  facultyNames,
  overrides,
  onSelectDate,
  onSetStatusOverride,
  onSetNote,
  onClose,
  isSheet = false,
}) => {
  const savedNote = overrides.notes[day.dateStr] || '';
  const customOverride = overrides.statusOverrides[day.dateStr] || null;
  const [noteDraft, setNoteDraft] = useState(savedNote);
  const [showNoteEditor, setShowNoteEditor] = useState(false);

  useEffect(() => {
    setNoteDraft(savedNote);
    setShowNoteEditor(false);
  }, [day.dateStr, savedNote]);

  const prevDate = shiftDateStr(day.dateStr, -1);
  const nextDate = shiftDateStr(day.dateStr, 1);
  const canGoPrev = prevDate >= RANGE_START;
  const canGoNext = nextDate <= RANGE_END;

  const morningSessions = day.sessions.filter((s) => s.periodNumbers[0] <= 4);
  const afternoonSessions = day.sessions.filter((s) => s.periodNumbers[0] >= 5);
  const nextWorkingDay = day.isOffDay ? findNextWorkingDay(day.dateStr, overrides) : null;

  const isHolidayTone =
    day.statusKind === 'public_holiday' ||
    day.statusKind === 'sunday' ||
    day.statusKind === 'second_saturday' ||
    day.statusKind === 'observed_holiday' ||
    day.statusKind === 'custom_holiday';

  const isOptionalTone = day.statusKind === 'optional_holiday';

  const handleSaveNote = () => {
    onSetNote(day.dateStr, noteDraft);
    setShowNoteEditor(false);
  };

  const statusTextColor = isHolidayTone
    ? 'text-red-700'
    : isOptionalTone
      ? 'text-amber-700'
      : 'text-blue-700';

  const statusSurfaceClass = isHolidayTone
    ? 'bg-red-50/70 border-red-200/80'
    : isOptionalTone
      ? 'bg-amber-50/70 border-amber-200/80'
      : 'bg-blue-50/50 border-blue-200/70';

  const totalMinutes = day.sessions.reduce((sum, s) => sum + s.durationMin, 0);
  const totalHoursText = `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60 > 0 ? `${totalMinutes % 60}m` : ''}`.trim();

  return (
    <div className="flex flex-col h-full">
      {/* Header row with Prev / Next Day navigation */}
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>{COLLEGE_INFO.section}</span>
            <span aria-hidden="true">·</span>
            <span>Block {COLLEGE_INFO.homeBlock}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-snug">
            {formatReadableDate(day.dateStr)}
          </h2>
          <p className={`mt-1 text-sm font-medium ${statusTextColor}`}>
            {day.statusLabel}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => canGoPrev && onSelectDate(prevDate)}
            disabled={!canGoPrev}
            aria-label="Previous day"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => canGoNext && onSelectDate(nextDate)}
            disabled={!canGoNext}
            aria-label="Next day"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {isSheet && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close day details"
              className="min-h-[40px] min-w-[40px] ml-1 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable schedule content */}
      <div className="flex-1 pt-4 space-y-5">
        {day.holiday?.note && (
          <div className={`rounded-xl border p-3 text-xs leading-relaxed text-slate-700 ${statusSurfaceClass}`}>
            {day.holiday.note}
          </div>
        )}

        {day.isOffDay ? (
          <div className={`rounded-2xl border p-5 ${statusSurfaceClass}`}>
            <p className="text-sm font-semibold text-slate-900">
              No scheduled classes on this date
            </p>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {day.statusKind === 'sunday' && 'Every Sunday is a weekly holiday for Government Polytechnic, Warangal.'}
              {day.statusKind === 'second_saturday' && 'Second Saturday of each month is a college holiday in Telangana.'}
              {day.statusKind === 'public_holiday' && `Official Telangana government public holiday for ${day.holiday?.name}.`}
              {day.statusKind === 'observed_holiday' && `${day.holiday?.name} is observed as a holiday. Check college notices if any special class is scheduled.`}
              {day.statusKind === 'custom_holiday' && 'You marked this day as a holiday on your device.'}
            </p>

            {nextWorkingDay && (
              <button
                type="button"
                onClick={() => onSelectDate(nextWorkingDay.dateStr)}
                className="mt-4 w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-900 hover:border-blue-300 hover:text-blue-700 transition-colors"
              >
                <span>
                  Next classes: {formatShortDate(nextWorkingDay.dateStr)} ({nextWorkingDay.sessions.length} sessions)
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        ) : day.sessions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-900">No timetable defined for Sunday</p>
            <p className="mt-1 text-sm text-slate-600">
              Sunday has no regular periods in the V-A timetable. Add a note below for any special class timing.
            </p>
          </div>
        ) : (
          <div>
            {/* Compact unboxed day metrics */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 pb-3 font-mono tabular-nums">
              <span>{day.sessions.length} sessions</span>
              <span aria-hidden="true">·</span>
              <span>{day.totalPeriods} periods</span>
              <span aria-hidden="true">·</span>
              <span>10:00 AM – 4:30 PM</span>
              <span aria-hidden="true">·</span>
              <span>{totalHoursText} class time</span>
            </div>

            {/* Morning sessions */}
            <div className="space-y-2.5">
              {morningSessions.map((session) => (
                <SessionRow key={session.id} session={session} facultyNames={facultyNames} />
              ))}
            </div>

            {/* Lunch Break Divider */}
            <div className="my-3.5 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-100/80 border border-slate-200/80">
              <Coffee className="w-4 h-4 text-slate-500 shrink-0" />
              <div className="flex items-center justify-between w-full gap-2 text-xs">
                <span className="font-semibold text-slate-700">{LUNCH_BREAK.label}</span>
                <span className="font-mono tabular-nums text-slate-500 whitespace-nowrap">
                  {LUNCH_BREAK.startTime} – {LUNCH_BREAK.endTime} · {LUNCH_BREAK.durationMin}m
                </span>
              </div>
            </div>

            {/* Afternoon sessions */}
            <div className="space-y-2.5">
              {afternoonSessions.map((session) => (
                <SessionRow key={session.id} session={session} facultyNames={facultyNames} />
              ))}
            </div>
          </div>
        )}

        {/* Day Note & Local Override Controls */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          {savedNote && !showNoteEditor && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-slate-700">Your note for this day</span>
                <button
                  type="button"
                  onClick={() => setShowNoteEditor(true)}
                  className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap"
                >
                  Edit
                </button>
              </div>
              <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{savedNote}</p>
            </div>
          )}

          {showNoteEditor && (
            <div className="space-y-2">
              <label htmlFor={`note-${day.dateStr}`} className="block text-xs font-semibold text-slate-700">
                Note for {formatShortDate(day.dateStr)}
              </label>
              <textarea
                id={`note-${day.dateStr}`}
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="e.g. Bring R&AC record book, Mid-1 exam, seminar..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap"
                >
                  Save note
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNoteDraft(savedNote);
                    setShowNoteEditor(false);
                  }}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {!showNoteEditor && (
              <button
                type="button"
                onClick={() => setShowNoteEditor(true)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <NotebookPen className="w-3.5 h-3.5" />
                {savedNote ? 'Edit note' : 'Add day note'}
              </button>
            )}

            {customOverride === null && !day.isOffDay && (
              <button
                type="button"
                onClick={() => onSetStatusOverride(day.dateStr, 'holiday')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-red-200 hover:text-red-700 hover:bg-red-50/40 transition-colors whitespace-nowrap"
              >
                Mark as holiday
              </button>
            )}

            {customOverride === null && day.isOffDay && !day.isSunday && (
              <button
                type="button"
                onClick={() => onSetStatusOverride(day.dateStr, 'working')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-blue-200 hover:text-blue-700 hover:bg-blue-50/40 transition-colors whitespace-nowrap"
              >
                Mark as working day
              </button>
            )}

            {customOverride !== null && (
              <button
                type="button"
                onClick={() => onSetStatusOverride(day.dateStr, null)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset day status
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface SessionRowProps {
  session: DayInfo['sessions'][number];
  facultyNames: Record<string, string>;
}

const SessionRow: React.FC<SessionRowProps> = ({ session, facultyNames }) => {
  const facultyLabel = formatFacultyDisplay(session.facultyCode, facultyNames);
  const typeLabel =
    session.type === 'lab'
      ? 'Lab'
      : session.type === 'project'
        ? 'Project'
        : 'Theory';

  const rowClass =
    session.type === 'lab'
      ? 'bg-sky-50/55 border-sky-200/80'
      : session.type === 'project'
        ? 'bg-amber-50/55 border-amber-200/80'
        : 'bg-white border-slate-200';

  return (
    <div className={`rounded-xl border p-3.5 ${rowClass}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
            <span className="font-semibold text-slate-700">Period {session.periodsLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{typeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{session.durationMin}m</span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-slate-900 leading-snug">
            {session.subjectCode}
          </h3>
          {session.subjectName.toLowerCase() !== session.subjectCode.toLowerCase() && (
            <p className="text-xs text-slate-600 mt-0.5 leading-snug">
              {session.subjectName}
            </p>
          )}
        </div>

        <div className="text-right shrink-0">
          <div className="inline-flex items-center gap-1 text-xs font-mono font-medium tabular-nums text-slate-800 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            {session.startTime}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-500 mt-0.5 whitespace-nowrap">
            to {session.endTime}
          </div>
        </div>
      </div>

      <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 flex items-center gap-1.5 text-xs text-slate-700">
        <UserRound className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="font-medium">{facultyLabel}</span>
        {session.facultyCode === 'BM' && (
          <>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">Class In-charge</span>
          </>
        )}
      </div>
    </div>
  );
};
