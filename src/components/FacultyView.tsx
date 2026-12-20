import React, { useState } from 'react';
import { Check, Pencil, X } from 'lucide-react';
import {
  COLLEGE_INFO,
  FACULTY_CODES,
  SUBJECTS,
  SubjectKey,
} from '../data/timetable';

interface FacultyViewProps {
  facultyNames: Record<string, string>;
  onUpdateFacultyName: (code: string, name: string) => void;
}

const SUBJECT_ORDER: SubjectKey[] = [
  'IME',
  'CADCAM',
  'RAC',
  'MECH',
  'AE',
  'FPS',
  'RAC_LAB',
  'AUTO_LAB',
  'METRO_LAB',
  'PROJECT',
];

export const FacultyView: React.FC<FacultyViewProps> = ({
  facultyNames,
  onUpdateFacultyName,
}) => {
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');

  const startEdit = (code: string) => {
    setEditingCode(code);
    setDraftName(facultyNames[code] || '');
  };

  const saveEdit = () => {
    if (editingCode) {
      onUpdateFacultyName(editingCode, draftName);
      setEditingCode(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Subjects &amp; Faculty
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          All DME V-A subjects from the official timetable. Tap the edit button beside any code to save a lecturer&apos;s full name on your phone.
        </p>
      </div>

      {/* Subjects & Faculty Grid */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-900">DME V-A Subject List</h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">42 periods / week</span>
        </div>

        <div className="divide-y divide-slate-100">
          {SUBJECT_ORDER.map((key) => {
            const subj = SUBJECTS[key];
            const code = subj.defaultFacultyCode;
            const fullName = code ? facultyNames[code] : '';
            const typeText =
              subj.type === 'lab'
                ? 'Lab'
                : subj.type === 'project'
                  ? 'Project'
                  : 'Theory';

            return (
              <div
                key={key}
                className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700">{typeText}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{subj.weeklyPeriods} periods/wk</span>
                    <span aria-hidden="true">·</span>
                    <span>{subj.days.join(', ')}</span>
                  </div>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    {subj.code}
                  </h3>
                  {subj.name.toLowerCase() !== subj.code.toLowerCase() && (
                    <p className="text-xs text-slate-600">{subj.name}</p>
                  )}
                </div>

                {code ? (
                  <div className="flex items-center gap-2 shrink-0">
                    {editingCode === code ? (
                      <div className="flex items-center gap-1.5 w-full sm:w-auto">
                        <input
                          type="text"
                          value={draftName}
                          onChange={(e) => setDraftName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEdit();
                            if (e.key === 'Escape') setEditingCode(null);
                          }}
                          placeholder={`Full name for ${code}`}
                          autoFocus
                          className="flex-1 sm:w-48 min-h-[38px] rounded-lg border border-blue-400 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        />
                        <button
                          type="button"
                          onClick={saveEdit}
                          aria-label="Save faculty name"
                          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCode(null)}
                          aria-label="Cancel edit"
                          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="sm:text-right">
                          <div className="text-xs font-semibold text-slate-900">
                            {fullName || `Code: ${code}`}
                          </div>
                          {fullName && (
                            <div className="text-[11px] font-mono text-slate-500">
                              Code: {code}
                              {code === 'BM' ? ' · Class In-charge' : ''}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => startEdit(code)}
                          aria-label={`Edit faculty name for ${code}`}
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-blue-700 hover:border-blue-200 transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 shrink-0">
                    Department Faculty
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Class In-charges & Institution Reference */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
          <h2 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
            Class In-charges / Counsellors
          </h2>
          <div className="divide-y divide-slate-100">
            {COLLEGE_INFO.classIncharges.map((row) => (
              <div key={row.section} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                <span className={row.isCurrent ? 'font-semibold text-blue-700' : 'text-slate-600'}>
                  {row.section}
                </span>
                <span className="font-semibold text-slate-900">{row.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
          <h2 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
            College Information
          </h2>
          <dl className="space-y-2 pt-2.5 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Institution</dt>
              <dd className="font-semibold text-slate-900 text-right">
                {COLLEGE_INFO.college} – {COLLEGE_INFO.pin}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Department</dt>
              <dd className="font-medium text-slate-800 text-right">{COLLEGE_INFO.department}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Semester</dt>
              <dd className="font-medium text-slate-800 text-right">{COLLEGE_INFO.semester}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Section</dt>
              <dd className="font-medium text-slate-800 text-right">{COLLEGE_INFO.section}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500">Faculty Codes Listed</dt>
              <dd className="font-mono text-slate-700 text-right">{FACULTY_CODES.join(', ')}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
};
