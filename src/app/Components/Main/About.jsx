import React from 'react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

const Card = ({ image, title, text, linkText, bg = "image", span = 1 }) => {
  return (
    <div
      className={`relative h-full py-6 px-6 ${span > 1 ? `col-span-${span}` : ""} ${
        bg === "primary" ? "bg-praimary" : "bg-center bg-cover"
      }`}
      style={bg === "image" ? { backgroundImage: `url(${image})` } : {}}
    >
      <div className="relative z-10 max-w-md">
        {title && <h2 className="text-text-basic text-2xl md:text-3xl lg:text-4xl">{title}</h2>}
        {text && <p className="text-text-basic text-sm md:text-base my-6">{text}</p>}
        {linkText && (
          <Link href="#" className="text-text-basic underline">
            {linkText}
          </Link>
        )}
      </div>
      {bg === "image" && <div className="absolute inset-0 bg-black/30"></div>}
    </div>
  )
}

const About = () => {
  const t = useTranslations('about')

  return (
    <div className="w-full py-[6rem]">
      <div className="custom-container space-y-8">
        
        {/* card 1 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 min-h-[450px]">
          <Card image="/about/1.png" title={t('h1')} text={t('p1')} linkText={t('readmore')} span={2} />
          <Card bg="primary" title={t('h2')} text={t('p2')} linkText={t('readmore')} />
        </div>

        {/* card 2 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 min-h-[450px]">
          <Card image="/about/2.png" title={t('h3')} text={t('p3')} linkText={t('readmore')} />
          <Card bg="primary" title={t('h4')} text={t('p4')} linkText={t('readmore')} />
          <Card image="/about/3.png" />
        </div>

        {/* card 3 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 min-h-[450px]">
          <Card bg="primary" title={t('h5')} text={t('p5')} linkText={t('readmore')} />
          <Card image="/about/4.png" span={2} />
        </div>

      </div>
    </div>
  )
}

export default About
