import { useCallback, useEffect, useState } from 'react';
import { CustomDayOverrides, DEFAULT_FACULTY_NAMES } from '../data/timetable';

const OVERRIDES_KEY = 'gpw_dme_va_overrides_v1';
const FACULTY_KEY = 'gpw_dme_va_faculty_v1';

const EMPTY_OVERRIDES: CustomDayOverrides = {
  statusOverrides: {},
  notes: {},
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useLocalScheduleState() {
  const [overrides, setOverrides] = useState<CustomDayOverrides>(() =>
    readJson<CustomDayOverrides>(OVERRIDES_KEY, EMPTY_OVERRIDES)
  );

  const [facultyNames, setFacultyNames] = useState<Record<string, string>>(() => ({
    ...DEFAULT_FACULTY_NAMES,
    ...readJson<Record<string, string>>(FACULTY_KEY, {}),
  }));

  useEffect(() => {
    try {
      window.localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
    } catch {
      // Storage full or disabled
    }
  }, [overrides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FACULTY_KEY, JSON.stringify(facultyNames));
    } catch {
      // Storage full or disabled
    }
  }, [facultyNames]);

  const setDayStatusOverride = useCallback(
    (dateStr: string, status: 'holiday' | 'working' | null) => {
      setOverrides((prev) => {
        const next = { ...prev.statusOverrides };
        if (status === null) {
          delete next[dateStr];
        } else {
          next[dateStr] = status;
        }
        return { ...prev, statusOverrides: next };
      });
    },
    []
  );

  const setDayNote = useCallback((dateStr: string, note: string) => {
    setOverrides((prev) => {
      const next = { ...prev.notes };
      if (!note.trim()) {
        delete next[dateStr];
      } else {
        next[dateStr] = note;
      }
      return { ...prev, notes: next };
    });
  }, []);

  const setFacultyName = useCallback((code: string, name: string) => {
    setFacultyNames((prev) => {
      const next = { ...prev };
      const trimmed = name.trim();
      if (!trimmed) {
        if (DEFAULT_FACULTY_NAMES[code]) {
          next[code] = DEFAULT_FACULTY_NAMES[code];
        } else {
          delete next[code];
        }
      } else {
        next[code] = trimmed;
      }
      return next;
    });
  }, []);

  return {
    overrides,
    facultyNames,
    setDayStatusOverride,
    setDayNote,
    setFacultyName,
  };
}
