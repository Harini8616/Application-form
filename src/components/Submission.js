import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Submission() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    // CLEANUP
    return () => {
      clearInterval(interval);
      console.log("Timer cleared");
    };
  }, []); // run only once



  return (
    <div className='py-[25%] items-center h-screen bg-green-100'>
      <div className=' bg-green-700 text-white p-10 rounded-lg text-center mx-auto w-fit'>
        <h1 className='text-2xl font-bold mb-2'>Form Submitted Successfully!</h1>
        <h1 className='text-lg'>Registration Done!!!</h1>
      </div>
      <div className='p-16'>
        <p className='underline cursor-pointer' onClick={() => navigate('/')}>Go Back to Home</p>
      </div>

      <div>
        <h1>Count: {count}</h1>
      </div>
    </div>
  )
}


