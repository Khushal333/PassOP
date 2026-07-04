import { useState } from 'react'
import './App.css'
import Navbar from './Componen/Navbar'
import Manager from './Componen/Manager'
import Footer from './Componen/Footer'

function App() {

  return (
    <>
      <Navbar />
      <div className='min-h-screen'>
        <Manager />

      </div>
      <Footer />
    </>
  )
}

export default App
