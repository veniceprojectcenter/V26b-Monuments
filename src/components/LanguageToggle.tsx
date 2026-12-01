import React from 'react';
import type { Language } from '../i18n';

interface LanguageToggleProps {
  language: Language;
  onChange: (language: Language) => void;
}

const OPTIONS: { value: Language; label: string; name: string }[] = [
  { value: 'en', label: 'EN', name: 'English' },
  { value: 'it', label: 'IT', name: 'Italiano' },
];

/** Fixed EN / IT switch in the top-right corner. Never translated itself. */
export const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, onChange }) => (
  <div
    data-no-translate
    role="group"
    aria-label="Language / Lingua"
    className="fixed z-[45] flex items-center rounded-full border border-[#e5e7eb] bg-white/95 p-0.5 shadow-sm backdrop-blur-md"
    style={{
      top: 'calc(env(safe-area-inset-top, 0px) + 0.75rem)',
      right: 'calc(env(safe-area-inset-right, 0px) + 0.75rem)',
    }}
  >
    {OPTIONS.map((option) => {
      const active = option.value === language;
      return (
        <button
          key={option.value}
          type="button"
          lang={option.value}
          aria-pressed={active}
          title={option.name}
          onClick={() => onChange(option.value)}
          className={`min-w-[40px] min-h-[32px] rounded-full px-2.5 text-xs font-bold tracking-wide transition cursor-pointer ${
            active ? 'bg-[#b91c1c] text-white shadow-xs' : 'text-[#374151] hover:bg-[#f3f4f6]'
          }`}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);
