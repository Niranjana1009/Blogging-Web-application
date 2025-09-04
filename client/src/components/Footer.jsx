import React from 'react'
import { assets, footer_data } from '../assets/assets'
import logo from '../assets/logo.png'


const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/3'>
      <div className='flex flex-col md:flex-row items-start justify-between gap-10
      py-10 border-b border-gray-500/30 text-gray-500'>
        <div>
            <img src={logo} alt="Logo" className='w-32 mb-4' />
            <p className='max-w-[410px] mt-6'>Unleash your thoughts with ThinkOutLoud.
            ThinkOutLoud is a platform for sharing ideas and collaborating with others.</p>
        </div>
        <div className='flex flex-wrap justify-between w-full md:w-[54%] gap-5'>
          {footer_data.map((section,index)=>(
            <div key={index}>
              <h3 className='font-semibold text-base test-gray-900 md:mb-5 mb-2'>{section.title}</h3>
              <ul className='text-sm space-y-1'>
                {section.links.map((link,i)=> (
                  <li key={i}><a href="#" className='hover:underline transition'>{link}</a></li>
                ))}
              </ul>
              </div>
          ))}

        </div>

      </div>
      <p className='py-4 text-center text-sm md:text-base text-gray-500/80'>Copyright 2025 © ThinkOutLoud - All rights reserved.</p>
    </div>
  )
}

export default Footer
