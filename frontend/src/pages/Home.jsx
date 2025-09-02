import React, { useEffect, useState } from 'react'
import { getRandomFact, getRandomIndex } from '../utils/Helper';
import Fact from '../components/FunFact/Fact';

const Home = () => {
  const [fact, setFact] = useState(getRandomFact());
  const [factIndex, setFactIndex] = useState(getRandomIndex());

  // function to handle generating of random facts
  const handleNewFact = () =>{
    setFact(getRandomFact())
    setFactIndex(getRandomIndex())
  }

  return (
    <div className='w-full p-3 pt-5'>
        <p className='text-gray-500 font-f-family-1 pb-3'>Hi there!</p>
        {/* Fact section */}
        <Fact factData={fact} fact_index={factIndex}/>
        {/* Fact section ends */}
    </div>
  )
}

export default Home
