import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
    return (
        <div className='Footer' id='Footer'>
            <div className="Footer-content">
                <div className="Footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates accusantium est deserunt facere expedita explicabo, officiis recusandae iusto vel assumenda! Distinctio obcaecati deserunt, magnam blanditiis eum molestias iure quia nobis.</p>
                    <div className='Footer-social-icon'>
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                    </div>
                </div>
                <div className="Footer-content-center">
                     <h2>COMPANY</h2>
                     <ul>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Contact us</li>
                     </ul>
                </div>
                <div className="Footer-content-right">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+1-212-122-467</li>
                        <li>contact@tomato.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="Footer-copyright">Copyright 2024 Tomato.com All Right Reserved.</p>
        </div>
    )
}
export default Footer
