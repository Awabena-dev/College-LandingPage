import React from 'react'
import { useTranslations } from 'next-intl';
// icon
import { FaFacebookF } from "react-icons/fa6";
import { FaGitlab } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaFigma } from "react-icons/fa6";

const Footer = () => {
  const b = useTranslations('footer')

  const t = useTranslations('navbar')
  const Navlinks = [
    {
      id: "1",
      label: t("link1")
    },
    {
      id: "2",
      label: t("link2")
    },
    {
      id: "3",
      label: t("link3")
    },
    {
      id: "4",
      label: t("link4")
    },
    {
      id: "5",
      label: t("link5")
    },
    {
      id: "6",
      label: t("link6")
    },
    {
      id: "7",
      label: t("link7")
    },
  ]
  return (
    <div className=' bg-[#262626] py-[4rem]'>
      <div className="custom-container flex flex-col items-center justify-center gap-y-8">
        {/* shocail media */}
        <div className='flex items-center gap-4 '>
          <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center'><FaFacebookF className='w-4 h-4 text-black fill-black' /></div>
          <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center'><FaGitlab className='w-4 h-4 text-black fill-black' /></div>
          <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center'><FaGithub className='w-4 h-4 text-black fill-black' /></div>
          <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center'><FaTelegramPlane className='w-4 h-4 text-black fill-black' /></div>
          <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center'><IoLogoInstagram className='w-4 h-4 text-black fill-black' /></div>
          <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center'><FaFigma className='w-4 h-4 text-black fill-black' /></div>
        </div>
        {/* links */}
        <ul className='flex items-center justify-center gap-6 flex-wrap'>
          {Navlinks.map((link) => {
            return(
              <li className='text-navlink text-text-basic font-medium' key={link.id}><a href="#">{link.label}</a></li>
            )
          })}
        </ul>
        {/* button */}
        <button className=' py-[10px] px-[15px] bg-white text-2xl rounded-full text-[#262626]'>{b('btn')}</button>
        {/* line */}
        <hr className='w-full rounded-2xl bg-white h-1'/>
        {/* right revers */}
        <p className='text-text-basic text-[14px] font-medium'>{b('rights')}</p>
      </div>
    </div>
  )
}

export default Footer