import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Topsales from './components/Topsales'
import HotPicks from './components/HotPicks'
import HolidayOffers from './components/HolidayOffers'
import Deals from './components/Deals'
import LatestProducts from './components/LatestProducts'
import Footer from './components/Footer'


import NewPost from './components/NewPost'


const App = () => {
  return (
    <BrowserRouter>
      <div className='bg-yellow-200 min-h-screen'>

        <Navbar />

        <Routes>

          {/* Home Page */}
          <Route path='/' element={
            <>
              <Hero />
              <Topsales />
              <HotPicks />
              <HolidayOffers />
              <Deals />
             
              <LatestProducts />
             
             
            </>
          } />

          {/* All Products Page */}
          <Route path='/posts' element={<NewPost />} />

          {/* Add New Product Page */}
          <Route path='/new-post' element={<NewPost />} />

        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  )
}

export default App