import React from 'react'
import { useTranslations } from 'next-intl'

const Header = () => {
  const t = useTranslations("header");

  return (
    <div 
      className="w-full min-h-screen flex items-center bg-center bg-cover" 
      style={{ backgroundImage: "url('/Baner.png')" }}
    >
      <div className="custom-container pt-12 w-full">
        {/* content */}
        <div className="max-w-[600px]">
          <h1 className="text-text-basic text-3xl md:text-5xl font-medium leading-tight">
            {t('heading')}
          </h1>
          <p className="text-text-basic py-6 text-base md:text-lg opacity-70">
            {t('subheading')}
          </p>
          <button className="py-2 px-4 bg-praimary text-text-basic text-btn rounded-md transition-all duration-300 hover:bg-opacity-80">
            {t('btn')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header
