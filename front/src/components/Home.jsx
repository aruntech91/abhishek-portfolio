import React from 'react'
import About from './About'

function Home() {
  return (
      
  <div className='grid grid-cols-1 md:grid-cols-2'>
      

    <div className='md:p-10 p-4 mt-17 md:ml-12 ml-0'>
     <h1 className='text-green-500 font-bold text-3xl'>Hey I'm Abhishek</h1>
     <br />
     <div className='text-2xl'>Motivated and detail-oriented B.Sc. (Hons) Chemistry graduate with a strong foundation in analytical techniques, laboratory practices, and chemical research. Eager to apply academic knowledge in a practical environment and contribute to innovative solutions in the chemical or related industries.</div>
     
     
    </div>
      <div className='md:p-10 p-4 flex items-center'>
         <About/>
      </div>
   
  </div>
  )
}

export default Home
