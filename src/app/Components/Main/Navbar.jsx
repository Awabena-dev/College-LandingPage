"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { TiThMenu } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";
import { usePathname } from 'next/navigation';
import Link from 'next/link';


const MobileNav = ({Navlinks , toggle , isopen}) => {
    

    return(
        <>
            {/* overlay */}
            <div className={`bg-gray-600 opacity-50 fixed top-0 right-0 w-full h-screen transition-all duration-300  z-50 ${isopen ? 'translate-x-0' : 'translate-x-full'}`}></div>

            {/* navlink */}
            <div className={`fixed top-0 right-0 w-[60%] h-screen bg-slate-900 py-12 px-4 transition-all duration-300 delay-300 z-[999] ${isopen ? 'translate-x-0' : 'translate-x-full'}`}>
                <ul>
                    {Navlinks.map((link) => {
                        return(
                            <li className=' navlink text-text-basic text-navlinkmo opacity-50 hover:opacity-100 transition-all duration-300' key={link.id}><a href="#">{link.label}</a></li>
                        )
                    })}
                    <li><IoMdClose className='text-text-basic fill-text-basic w-8 h-8 absolute top-4 right-4' onClick={toggle}/></li>
                    <li className='mt-6'><Langswith /></li>
                </ul>
            </div>
        </>
    )
}


// toggle link ar en
const Langswith = () =>{
    const pathname = usePathname()
    const currentpath = pathname.split('/')[1] || "en";
    const nextlocale = currentpath === "en" ? "ar" : "en";
    const newpath = '/' + nextlocale + pathname.replace(`/${currentpath}` , "")
    return(
        <Link
            href={newpath}
            className='py-[5px] px-[10px] bg-white text-black text-[16px] rounded-2xl'
        >
        {currentpath === "en" ? "عربي" : "English"}
        </Link>
    )
}


const Navbar = () => {

    const t = useTranslations("navbar");
    const [isopen , setisope] = useState(false);
    const toggle = () => {setisope(!isopen)}

    const Navlinks = [
        {
            id:"1",
            label: t("link1")
        },
        {
            id:"2",
            label: t("link2")
        },
        {
            id:"3",
            label: t("link3")
        },
        {
            id:"4",
            label: t("link4")
        },
        {
            id:"5",
            label: t("link5")
        },
        {
            id:"6",
            label: t("link6")
        },
        {
            id:"7",
            label: t("link7")
        },
    ]

    const [scrolled , setscrolled] = useState(false);

    useEffect(() => {
        const scrollhandled = () => {
            if(window.scrollY >= 50){
                setscrolled(true)
            }else{
                setscrolled(false)
            }
        }

        window.addEventListener('scroll' , scrollhandled);

        return() => {
            window.removeEventListener('scroll' , scrollhandled)
        }
    } , [])

  return (
    <div className={`w-full py-[10px] fixed top-0 left-0 transition-all z-[9999]  duration-300 ${scrolled ? "bg-gray-400" : "bg-transparent"}`}>
        <nav className="custom-container w-full h-full flex items-center justify-between">
            {/* logo */}
            <Image src={"/Logo.png"} width={110} height={126} alt='logo'/>


            {/* navlink */}
            <ul className=' hidden md:flex gap-6 items-center'>
                {Navlinks.map((link) => {
                    return(
                        <li className=' navlink text-text-basic text-navlink opacity-50 hover:opacity-100 transition-all duration-300' key={link.id}><a href="#">{link.label}</a></li>
                    )
                })}
                <li><Langswith /></li>
            </ul>

            {/* toggle */}
            <TiThMenu onClick={toggle} className=' w-8 h-8 text-text-basic fill-text-basic block md:hidden'/>
            
            {/* mobile nav */}
            <MobileNav Navlinks={Navlinks} toggle={toggle} isopen={isopen} />
        </nav>
    </div>
  )
}

export default Navbar