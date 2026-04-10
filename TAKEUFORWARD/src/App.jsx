import React from 'react'
import './index.css'
import Navbar from './Navbar'
import Component1 from './Component1'
import Component2 from './Component2'
import Component3 from './Component3'
import Component4 from './Component4'
import Component5 from './Component5'
import Component6 from './Component6'
import Component7 from './Component7'
import Navbar1 from './Navbar1'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Navbar1 />   {/* Static — scroll hone par upar chala jaayega */}
      <Navbar />    {/* Scroll ke baad top pe fix ho jaayega */}
      <div className="flex flex-col">
        <Component1 />
        <Component2 />
        <Component3 />
        <Component4 />
        <Component5 />
        <Component6 />
        <Component7 />
      </div>
    </div>
  )
}

export default App