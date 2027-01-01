import React from 'react';

/** 「英検®」の近くに置く帰属文 */
export const TRADEMARK_ATTRIBUTION = '英検®は、公益財団法人 日本英語検定協会の登録商標です。';

/** 「英検」の商標の帰属と、協会の非公認であることの表示。文言は協会のガイドライン（https://www.eiken.or.jp/trademark/）の指定どおり */
export const TrademarkNotice: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`text-xs leading-relaxed text-slate-600 ${className}`}>
    <p>{TRADEMARK_ATTRIBUTION}</p>
    <p>このコンテンツは、公益財団法人 日本英語検定協会の承認や推奨、その他の検討を受けたものではありません。</p>
  </div>
);
