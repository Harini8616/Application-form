import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {

  const nav = useNavigate()

  return (

    <div className=' flex items-center justify-center h-screen bg-blue-200'>
      <div>
        <h1 className='text-red-500 font-bold text-6xl p-6'>Create a New Application form </h1> <br></br>
        <button className='rounded-md bg-white font-bold text-green-900 text-4xl w-80 p-6' onClick={() => nav('/application')}> Register Now</button>

      </div>

    </div>
  )
}
