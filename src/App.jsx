import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from './Componets/Hero'
import About from './Componets/About'
import Unit from './Componets/Unit'
import Update from './Componets/Update'
import Projects from './Componets/Projects'
import Followus from './Componets/Followus'
import Footer from './Componets/Footer'

function App() {

  return (
    <>
      <Hero/>
      <About/>
      <Unit/>
      <Update/>
      <Projects/>
      <Followus/>
      <Footer/>
    </>
  )
}

export default App
