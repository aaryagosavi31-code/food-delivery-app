import React, { useState } from 'react'
import './Loginpop.css'
import { assets } from '../../assets/assets'
    const Loginpop = ({setshowlogin}) => {


    const [currstate,setcurrstate]=useState("Login")

  return (
    <div className='Loginpopup'>
      <form action="" className="Loginpopup-container">
        <div className="Loginpop-title">
            <h2>{currstate}</h2>
            <img onClick={()=>setshowlogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="loginup-inputs">
            {currstate==="Login"?<></>:<input type="text" placeholder='Your name' required />}
            <input type="email" placeholder='Your email' required />
            <input type= "password" placeholder='Password' />
        </div>
        <button>{currstate==="Signup"?"create account":"Login"}</button>
        <div className="login-popup-condition">
            <input type="checkbox" required/>
            <p>By Continuing, I Agree to the terms of use & privacy policy</p>
        </div>
        {currstate==="Login"? 
        <p>Create a new account ?<span onClick={()=>setcurrstate("Signup")}>Click here</span></p>
        :<p>Aleardy have an account ? <span onClick={()=>setcurrstate("Login")}>login here</span></p>
        }
      </form>
    </div>
  )
}


export default Loginpop
