import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const MainBanner = () => {
  return (
    <div className='relative'>
      <img src={assets.main_banner_bg} alt="banner" className='w-full h-150 hidden md:block'/>
      <img src={assets.main_banner_bg_sm} alt="banner" className='w-full h-150 md:hidden'/>

      <div className='absolute inset-0 flex flex-col items-end justify-end md:justify-center pb-24 md:pb-0 px-4 md:pr-25 lg:pr-45'>
  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-right max-w-72 md:max-w-80 lg:max-w-105 leading-tight lg:leading-15">
    Freshness You Can Trust, Savings You Will Love!
  </h1>

  <div className='flex flex-col md:flex-row items-end md:items-center mt-6 font-medium gap-4'>
    <Link to={"/products"} className='group flex items-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded text-white cursor-pointer'>
      Shop now
      <img className='md:hidden transition group-focus:translate-x-1' src={assets.white_arrow_icon} alt="arrow" />
    </Link>

    <Link to={"/products"} className='group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer'>
      Explore deals
      <img className='transition group-hover:translate-x-1' src={assets.black_arrow_icon} alt="arrow" />
    </Link>
  </div>
</div>

    </div>
  )
}

export default MainBanner
