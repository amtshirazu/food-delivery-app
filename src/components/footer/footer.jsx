import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import "./footer.css"


export const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className='footer-start'>
                <div className="footer-right">
                    <img src={assets.logo} alt="" />
                    <p>
                        Would you like me to draw a visual diagram of how the object
                        changes after each addToCard call (step-by-step with values)?
                        It helps a lot when you’re learning this concept.
                    </p>
                    <div className="footer-right-images">
                        <img src={assets.facebook_icon} alt="facebook" />
                        <img src={assets.twitter_icon} alt="twitter" />
                        <img src={assets.linkedin_icon} alt="linkedin" />
                    </div>
                </div>
                <div className="footer-center">
                    <h2>CAMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className="footer-left">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+233 597 242 275</li>
                        <li>abdulmuhsintiyumbashirazu@gmail.com</li>
                    </ul>
                </div>
            </div>

            <hr />
            <p className='copyright'>Copyright 2025  Abdulmuhsin Tiyumba Shirazu - All Right Reserved</p>
        </div>
    )
}
