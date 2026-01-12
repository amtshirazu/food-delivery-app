import React from 'react'
import "./AppDownload.css"
import { assets } from '../../assets/frontend_assets/assets'


export const AppDownload = () => {
  return (
    <div className='appDownload' id='mobile-app'>
        <p>For Better Experience Download <br/> Tomato App</p>
        <div className="appDownloadImages">
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />
        </div>
    </div>
  )
}
