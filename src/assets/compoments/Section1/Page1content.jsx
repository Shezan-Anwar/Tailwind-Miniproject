import { Leaf } from 'lucide-react'
import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = () => {
  return (
    <div className='  h-[90vh] py-10 flex items-center gap-10 px-6'>
      <LeftContent/>
      <RightContent/>  
    </div>
  )
}

export default Page1content
