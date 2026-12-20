import React from 'react';
import { Download, X } from 'lucide-react';
import { COLLEGE_INFO } from '../data/timetable';

interface PdfModalProps {
  open: boolean;
  onClose: () => void;
}

export const PdfModal: React.FC<PdfModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Original timetable PDF"
        className="w-full max-w-4xl h-[85vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-slate-900 truncate">
              Original Timetable PDF
            </h2>
            <p className="text-xs text-slate-500 truncate">
              {COLLEGE_INFO.college} · {COLLEGE_INFO.semester}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={COLLEGE_INFO.pdfPath}
              download="GPW_DME_V_Timetable_2026_27.pdf"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 overflow-hidden">
          <iframe
            src={COLLEGE_INFO.pdfPath}
            title="Government Polytechnic Warangal DME V Timetable PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
