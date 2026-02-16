import React, { useState } from 'react'
import Navbar from './componenets/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Placeorder from './pages/Place-order/Placeorder'
import Footer from './componenets/Footer/Footer'
import Loginpop from './componenets/Loginpop/Loginpop'



const App = () => {

  const [showlogin,setshowlogin]=useState(false)

  return (
    <>
    {showlogin?<Loginpop setshowlogin={setshowlogin} />:<></>}
      <div className='app'>
        <Navbar setshowlogin={setshowlogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Cart' element={<Cart />} />
          <Route path='/Order' element={<Placeorder />} />
        </Routes>
      </div>
      <Footer/>    
    </>

  )
}

export default App
