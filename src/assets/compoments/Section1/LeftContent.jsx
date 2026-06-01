import React from 'react'
import 'remixicon/fonts/remixicon.css' 
import LeftText from './LeftText'
import LeftArror from './LeftArror'
const LeftContent = () => {
  return (
    <div className='bg-white h-full w-1/3 flex justify-between flex-col '>
        <LeftText/>
        <LeftArror/>
        
        
    </div>
  )
}

export default LeftContent
