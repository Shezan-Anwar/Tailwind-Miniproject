import React from 'react'
import Section1 from './assets/compoments/Section1/Section1'
const users = [
  {
    img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Satisfied',
    color:'lightseaGreen'

  },{
     img:'https://plus.unsplash.com/premium_photo-1773833961204-e6534b9913e3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Underserved',
    color:'lightcoral'
  },{
     img:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Confident',
    color:'royalblue'
  },{
      img:'https://images.pexels.com/photos/7652510/pexels-photo-7652510.jpeg', 
    intro:'',
    tag:'Learning',
    color:'mediumslateblue'
  }
]
const App = () => {
  return (
    <div>
      <Section1 users={users} />
    </div>
  )
}

export default App
