import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"
import { useLanguage } from './LanguageProvider'

const Services = () => {
  const { t } = useLanguage();
  return (
    <motion.div 
    initial={{ opacity: 0 }} 
    whileInView={{ opacity: 1 }} 
    transition={{ duration: 1 }}
    id="services" className='w-full px-[12%] py-10 scroll-mt-20'>

       <motion.h4 
       initial={{ y: -20, opacity: 0 }} 
       whileInView={{ y: 0, opacity: 1 }} 
       transition={{ delay: 0.3, duration: 0.5 }}
       className='text-center mb-2 text-lg font-Ovo'>
       {t('Services.Subtitle')}</motion.h4>

      <motion.h2 
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className='text-center text-5xl font-Ovo'>
      {t('Services.Title')}</motion.h2>

      <motion.p 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.7, duration: 0.5 }}
      className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        {t('Services.Description')}</motion.p>

        <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className='grid grid-cols-auto gap-6 my-10'>
            {serviceData.map(({icon, title, description, link}, index)=>(
                <motion.div 
                whileHover={{scale: 1.05}}
                key={index}
                className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white'>
                    <Image src={icon} alt='' className='w-10'/>
                    <h3 className='text-lg my-4 text-gray-700 dark:text-white'>{
                      index === 0 ? t('Service.WebDesign.Title') : index === 1 ? t('Service.MobileApp.Title') : index === 2 ? t('Service.UIUX.Title') : t('Service.Graphics.Title')
                    }</h3>
                    <p className='text-sm text-gray-600 leading-5 dark:text-white/80'>
                        {
                          index === 0 ? t('Service.WebDesign.Desc') : index === 1 ? t('Service.MobileApp.Desc') : index === 2 ? t('Service.UIUX.Desc') : t('Service.Graphics.Desc')
                        }
                    </p>
                    <a href={link} className='flex items-center gap-2 text-sm mt-5'>
                        {t('Services.ReadMore')} <Image alt='' src={assets.right_arrow} className='w-4'/>
                    </a>
                </motion.div>
            ))}
        </motion.div>

    </motion.div>
  )
}

export default Services
