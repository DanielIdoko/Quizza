import React, { useState } from 'react'
import { getRandomFact } from '../../utils/Helper';
import { bulb_image } from '../../assets'


const Fact = ({ factData, fact_index }) => {
  return (
    <div className='w-full md:w-[320px] p-2 h-40 rounded-xl bg-secondary border-1 border-secondary relative overflow-hidden'>
      <div className='w-full h-fit flex justify-start items-center'>
        <img src={bulb_image} alt="Bulb image" className='w-10 h-10' />
        <p className='text-gray-100 font-f-family-2 text-x-small-size absolute right-3'>-{factData.title}</p>
      </div>
        <div className="w-full">
        <p className='p-3 text-white font-f-family-2 text-small-size md:text-[14px]'>{factData.facts[fact_index]}</p>
      </div>
      <span className='text-x-small-size font-f-family-1 text-white absolute bottom-3 right-4'>Fun Fact</span>
    </div>
  )
}

export default Fact
