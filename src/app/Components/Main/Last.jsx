import Image from 'next/image'
import React from 'react'
import { useTranslations } from 'next-intl'

const Last = () => {
  const t = useTranslations('last')

  return (
    <div className="w-full py-[4rem]">
      <div className="custom-container flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        {/* image */}
        <Image
          src="/End.png"
          width={600}
          height={600}
          alt="End Image"
          className="w-full max-w-md lg:max-w-lg h-auto"
        />

        {/* text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-[28px] md:text-3xl text-[#262626] mb-6 font-bold">{t('h1')}</h2>
          <p className="text-p text-[#262626]">{t('p')}</p>
        </div>
      </div>
    </div>
  )
}

export default Last
