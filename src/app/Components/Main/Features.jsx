import React from 'react'
import { FaCheck } from "react-icons/fa";
import { useTranslations } from 'next-intl';

const FeatureItem = ({ text }) => (
  <div className="flex items-center gap-2">
    {/* icon */}
    <div className="w-8 h-8 flex items-center justify-center bg-praimary rounded-full">
      <FaCheck className="w-4 h-4 text-text-basic fill-text-basic" />
    </div>
    {/* text */}
    <h3 className="text-[18px] md:text-[20px] text-[#262626]">{text}</h3>
  </div>
);

const Features = () => {
  const t = useTranslations('list');

  // 5 عناصر للعمود الأول
  const col1 = [1, 2, 3, 4, 5];
  // 5 عناصر للعمود الثاني
  const col2 = [6, 7, 8, 9, 10];

  return (
    <div className="w-full min-h-screen bg-slate-200 py-[4rem]">
      <div className="custom-container grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* col 1 */}
        <div className="flex flex-col gap-y-6">
          {col1.map((i) => (
            <FeatureItem key={i} text={t(String(i))} />
          ))}
        </div>

        {/* col 2 */}
        <div className="flex flex-col gap-y-6">
          {col2.map((i) => (
            <FeatureItem key={i} text={t(String(i))} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features
