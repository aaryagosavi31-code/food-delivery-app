import React, { useState } from 'react'
import './Home.css'
import Header from '../../componenets/Header/Header'
import Exploremenu from '../../componenets/Exploremenu/Exploremenu'
import Foodisplay from '../../componenets/Foodisplay/Foodisplay'
import Appdownload from '../../componenets/Appdownload/Appdownload'
const Home = () => {

  const[category,setcategory]=useState("All");


  return (
    <div>
      <Header/>
      <Exploremenu category={category} setcategory={setcategory}/>
      <Foodisplay category={category}/>
      <Appdownload/>
    </div>
  )
}

export default Home
