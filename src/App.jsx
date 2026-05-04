import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import User from './Login'


function App() {
  const [count, setCount] = useState(0)

  const obj=[{
    name:'krushna',
    age:20,
    email:'krushna@text.com'
  },
  {
    name:'krushna',
    age:20,
    email:'krushna@text.com'
  },
  {
    name:'krushna',
    age:20,
    email:'krushna@text.com'
  }

]


  return (
    <>
     {
      obj.map((user)=>(
        <div>
         <User user={user}/>
        </div>
      ))
     }
    </>
  )
}

export default App
