import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { useLanguage } from './LanguageProvider'

const Navbar = ({isDarkMode, setIsDarkMode}) => {

    const [isScroll, setIsScroll] = useState(false)
    const sideMenuRef = useRef();
    const { lang, setLang, t } = useLanguage();

    const openMenu = ()=>{
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }
    const closeMenu = ()=>{
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

    const cycleLang = () => {
      const next = lang === 'en' ? 'ar' : lang === 'ar' ? 'hi' : 'en';
      setLang(next);
    }

    useEffect(()=>{
        window.addEventListener('scroll', ()=>{
            if(scrollY > 50){
                setIsScroll(true)
            }else{
                setIsScroll(false)
            }
        })
    },[])

  return (
    <>
    <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden'>
       <Image src={assets.header_bg_color} alt='' className='w-full' />
    </div>

      <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${isScroll ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20" : ""}`}>
        <a href="#top">
            <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt='' className='w-28 alt="" cursor-pointer mr-14'/>
        </a>

        <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${isScroll ? "" : "bg-white shadow-sm bg-opacity-50 dark:border dark:border-white/50 dark:bg-transparent"} `}>
            <li><a className='font-Ovo' href="#top">{t('Home')}</a></li>
            <li><a className='font-Ovo' href="#about">{t('AboutMe')}</a></li>
            <li><a className='font-Ovo' href="#services">{t('Services')}</a></li>
            <li><a className='font-Ovo' href="#work">{t('MyWork')}</a></li>
            <li><a className='font-Ovo' href="#contact">{t('ContactMe')}</a></li>
        </ul>

        <div className='flex items-center gap-4'>

            <button onClick={()=> setIsDarkMode(prev => !prev)}>
                <Image src={isDarkMode ? assets.sun_icon : assets.moon_icon} alt='' className='w-6' />
            </button>

            <button onClick={cycleLang} className='hidden md:flex items-center px-3 py-1.5 border border-gray-500 rounded-full ml-1 text-sm font-medium dark:border-white/50'>
              {lang === 'en' ? 'EN' : lang === 'ar' ? 'AR' : 'HI'}
            </button>

            <a href="#contact" className='hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo dark:border-white/50'>{t('Contact')} 
            <Image src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon} alt="" className='w-3'/></a>

            <button className='block md:hidden ml-3' onClick={openMenu}>
            <Image src={isDarkMode ? assets.menu_white : assets.menu_black} alt='' className='w-6' />
            </button>
        </div>

        {/* -- ----- mobile menu ------  -- */}

        <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 dark:bg-darkHover dark:text-white'>

            <div className='absolute right-6 top-6' onClick={closeMenu}>
                <Image src={isDarkMode ? assets.close_white : assets.close_black} alt='' className='w-5 cursor-pointer' />
            </div>

            <li><a className='font-Ovo' onClick={closeMenu} href="#top">{t('Home')}</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#about">{t('AboutMe')}</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#services">{t('Services')}</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#work">{t('MyWork')}</a></li>
            <li><a className='font-Ovo' onClick={closeMenu} href="#contact">{t('ContactMe')}</a></li>

            <button onClick={cycleLang} className='mt-4 self-start px-3 py-1.5 border border-gray-500 rounded-full text-sm font-medium dark:border-white/50'>
              {lang === 'en' ? 'EN' : lang === 'ar' ? 'AR' : 'HI'}
            </button>
        </ul>


      </nav>
    </>
  )
}

export default Navbar
