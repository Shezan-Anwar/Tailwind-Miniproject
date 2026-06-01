import React from 'react'
import { CornerDownRight } from 'lucide-react'
const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-6 py-10' >
      
      <h4 className='text-white bg-black px-6 py-2 rounded-full uppercase tracking-wide '>Target Audience</h4>
      <button className='text-black px-6 py-2 bg-gray-200 rounded-full items-center flex gap-2 tracking-wide'> <CornerDownRight />DIGITAL BANKING SYSTEM</button>
      
    </div>
  )
}

export default Navbar
