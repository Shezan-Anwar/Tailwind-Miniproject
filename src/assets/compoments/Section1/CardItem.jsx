import React from 'react'

const CardItem = (props) => {
  return (
    <div>
     <div className = ' h-full w-full absolute top-0 left-0 flex flex-col justify-between p-6'>
            <h1 className='text-2xl font-bold bg-white h-10 w-10 rounded-full flex items-center justify-center'>{props.id + 1}</h1>
            <div >
            <p className='text-xl leading-normal font- text-white pb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
            <div className='flex justify-between  '>
                <button style={{ backgroundColor: props.color }} className='text-white px-7 py-3 rounded-full text-lg font-medium'>{props.tag}</button>
                <button style={{ backgroundColor: props.color }} className=' text-white p-2 rounded-full px-4 py-3 flex items-center justify-center'><i class="ri-arrow-right-line"></i></button>
            </div>
            </div>
      </div>
    </div>
  )
}

export default CardItem
