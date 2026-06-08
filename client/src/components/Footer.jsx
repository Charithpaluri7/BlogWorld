import React from 'react'
import { assets, footer_data } from '../assets/assets'

const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-slate-50/50 border-t border-slate-100'>
      <div className='flex flex-col md:flex-row items-start justify-between gap-10 py-16 border-b border-slate-200 text-slate-500'>
        
        {/* Brand Information Column */}
        <div className='flex flex-col items-start'>
          {/* Logo and Brand Name Container Side-by-Side */}
          <div className='flex items-center gap-2.5 group cursor-pointer'>
            <img src="/fav.svg" alt="logo" className='w-9 h-9 sm:w-10 sm:h-10 transition-transform group-hover:scale-105' />
            <span className='text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent tracking-tight'>
                BlogWorld
            </span>
          </div>
          
          <p className='max-w-[410px] mt-5 text-sm sm:text-base text-slate-400 leading-relaxed'>
            BlogWorld is your go-to platform for sharing stories, insights, and ideas. Discover engaging content, connect with passionate writers, and join a vibrant blogging community.
          </p>
        </div>

        {/* Dynamic Footer Links Sections */}
        <div className='flex flex-wrap justify-between w-full md:w-[50%] gap-8'>
          {footer_data.map((section, index) => (
            <div key={index} className='min-w-[120px]'>
              <h3 className='font-bold text-sm tracking-wide uppercase text-slate-800 md:mb-5 mb-2'>{section.title}</h3>
              <ul className='text-sm space-y-2.5'>
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className='text-slate-500 hover:text-sky-500 transition-colors duration-200'>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright Disclaimer Block */}
      <p className='py-6 text-center text-xs sm:text-sm font-medium text-slate-400'>
        Copyright 2026 © BlogWorld - Made By Charith.
      </p>
    </div>
  )
}

export default Footer
