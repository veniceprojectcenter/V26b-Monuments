import React from 'react';
import { getConditionScore, getPreserveniceRecord } from '../data/preservenice';

const heading = 'text-[10px] text-[#76777d] uppercase font-bold block';

export const PreserveniceDetails: React.FC<{ code?: string | null }> = ({ code }) => {
  const record = getPreserveniceRecord(code);
  const score = getConditionScore(code);
  if (!record && !score) return null;

  return (
    <div className="space-y-3 text-xs text-[#191c1e]">
      {score && (
        <div className="p-3 bg-[#eceef0] rounded-xl space-y-1">
          <span className={heading}>Condition (model estimate)</span>
          <p className="font-bold">
            {score.needsRestoration ? 'Needs restoration / preservation' : 'No restoration needed at present'}
            {score.urgentRisk ? ' · urgent' : ''}
          </p>
          <p>
            Overall {score.overallLatest ?? '–'} of 4
            {score.overallBaseline != null ? ` (previously ${score.overallBaseline})` : ''}
            {score.deteriorationScore != null ? ` · deterioration score ${score.deteriorationScore}` : ''}
          </p>
          {Object.entries(score.families).map(([name, grade]) => (
            <div key={name} className="flex justify-between gap-3">
              <span>{name}</span>
              <span className="font-mono font-bold">{grade}</span>
            </div>
          ))}
          {score.summary && <p className="pt-1 text-[#45464d]">{score.summary}</p>}
        </div>
      )}

      {record && record.rows.length > 0 && (
        <div className="p-3 bg-[#eceef0] rounded-xl">
          <span className={heading}>PreserVenice record</span>
          <dl className="mt-1 space-y-1.5">
            {record.rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[7rem_1fr] gap-2">
                <dt className="text-[#76777d]">{row.label}</dt>
                <dd className="font-medium whitespace-pre-line break-words">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {record && record.photos.length > 0 && (
        <div>
          <span className={heading}>PreserVenice photos</span>
          <div className="mt-1 flex gap-2 overflow-x-auto">
            {record.photos.map((photo) => (
              <a key={photo.url} href={photo.url} target="_blank" rel="noreferrer" className="shrink-0">
                <img src={photo.url} alt={`Photo from ${photo.year}`} loading="lazy" className="h-24 rounded-lg" />
                <span className="block text-center text-[#76777d]">{photo.year}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
