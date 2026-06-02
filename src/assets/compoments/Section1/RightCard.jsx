import React from 'react'
import CardItem from './CardItem'

const RightCard = (props) => {
  return (
    <div className = 'bg-amber-900 h-full w-80 rounded-4xl overflow-hidden relative shrink-0 '>
      <img src={props.img} alt="" className='h-full w-full object-cover '/>
      <CardItem color={props.color} id={props.id} tag={props.tag} />
    </div>
  )
}

export default RightCard
