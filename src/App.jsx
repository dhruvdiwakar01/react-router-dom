import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Men from './pages/Mens'
import ErrorPage from './pages/ErrorPage'

const App = () => {
  return (
    <div>
         <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path='/product/men' element={<Men />} />


        <Route path='/*' element={<ErrorPage />} />
      </Routes>
    </div>
  )
}

export default App