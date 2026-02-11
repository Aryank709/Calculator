import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './navbar/navbar'
import Counter from './counter/counter'
import Calculator from './Calculator/Calculator'

function App() {

  return (
    <>
      {/* <h1 className='bg-amber-500 text-black p-5 mt-50'>Aryan </h1> */}
      {/* margin,padding,height,width,border,rounded,flex */}

      {/* <div className='w-screen h-screen bg-blue-600 flex justify-center items-center gap-x-5 flex-row flex-wrap'>
        <div className='w-[200px] h-[200px] bg-green-600 flex justify-center items-center order-3 '>

          <div className='w-[20px] h-[20px] bg-purple-600'>

          </div>
        
        </div>
        <div className='w-[200px] h-[200px] bg-amber-600' >
        
        </div> 
        <div className='w-[200px] h-[200px] bg-white' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-gray-600 order-1' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-orange-600' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-amber-600 order-2
        ' >
          
        
     </div>
      <div className='w-[200px] h-[200px] bg-fuchsia-700' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-blue-100' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-amber-400' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-amber-600' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-pink-600' >
        
        </div>
        <div className='w-[200px] h-[200px] bg-yellow-500' >
          
        
     </div>

        
        
        
        </div>  */}
        {/* <div className='bg-amber-200  w-full h-screen'>

        <h1 className='bg-amber-900 w-full'>Hello shristy</h1>   */}


        {/* </div> */}
        
        <Calculator/>
    </>
  )
}

export default App
