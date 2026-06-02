import React from 'react'
import CardItem from './CardItem'

const RightCard = () => {
  return (
    <div className = 'bg-amber-900 h-full w-80 rounded-4xl overflow-hidden relative'>
      <img src="https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className='h-full w-full object-cover '/>
      <CardItem/>
    </div>
  )
}

export default RightCard
