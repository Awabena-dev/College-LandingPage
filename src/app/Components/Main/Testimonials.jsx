"use client"
import React from 'react'
import { useTranslations } from 'next-intl'
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import Image from 'next/image'

const Testimonials = () => {
  const t = useTranslations("Testimonials");

  const Testimonials = [
    {
      id: 1,
      name: t("name1"),
      say: t("say1"),
      url: "/1.jpg"
    },
    {
      id: 2,
      name: t("name2"),
      say: t("say2"),
      url: "/3.jpg",
    },
    {
      id: 3,
      name: t("name3"),
      say: t("say3"),
      url: "/2.jpg",
    },
    {
      id: 4,
      name: t("name4"),
      say: t("say4"),
      url: "/3.jpg",
    },
  ]

  return (
    <div className="w-full py-[6rem] bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* title */}
        <h2 className="text-3xl font-bold text-[#262626] text-center mb-12">
          {t("h1")}
        </h2>

        {/* slider */}
        <Swiper
          className="pb-12 h-auto cursor-pointer"
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          pagination={{ clickable: true }}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            0: { slidesPerView: 1 },     // mobile
            640: { slidesPerView: 1 },   //  min tablet
            768: { slidesPerView: 2 },   // tablet
            1024: { slidesPerView: 2 },  // pc
          }}
        >
          {Testimonials.map((test) => (
            <SwiperSlide key={test.id} className="w-full h-auto">
              <div className="flex flex-col sm:flex-row gap-4 shadow-2xl rounded-lg overflow-hidden bg-white">
                
                {/* image */}
                <div className="w-full sm:w-[200px] h-[200px] sm:h-[300px] flex-shrink-0">
                  <Image
                    src={test.url}
                    alt={`${test.name} image`}
                    width={400}
                    height={300}
                    className="object-cover object-center w-full h-full"
                  />
                </div>

                {/* text */}
                <div className="w-full h-auto sm:h-[300px] p-6 flex flex-col justify-center">
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4">{test.name}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{test.say}</p>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default Testimonials
