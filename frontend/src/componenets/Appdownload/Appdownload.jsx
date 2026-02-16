import React from 'react'
import './Appdownload.css'
import { assets } from '../../assets/assets'
const Appdownload = () => {
  return (
    <div className='Appdownload' id='Appdownload'>
      <p>For beter experience Download <br />Tomato app</p>
      <div className="Appdownload-platform">
        <img src={assets.play_store} alt="" />
        <img src={assets.app_store} alt="" />
      </div>
    </div>
  )
}
export default Appdownload
