import { assets } from '../../assets/admin_assets/assets'
import './Navbar.css'
import searchIcon from '../../assets/frontend_assets/search_icon.png';
import basketIcon from '../../assets/frontend_assets/basket_icon.png';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export const Navbar = () => {

  const [menu,setMenu] = useState("home");

  return (
    <div className='navbar'>
        <img src={assets.logo} alt="Logo Image" className='logo'/>
        <ul className='nav-menu'>
          <Link to="/" onClick={() => setMenu("home")}  className= {menu ==='home'? "active":""}>Home</Link>
          <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu ==='menu'? "active":""}>Menu</a>
          <a href='#mobile-app' onClick={() => setMenu("mobile-app")} className={menu ==='mobile-app'? "active":""}>Mobile App</a> 
          <a href='#footer' onClick={() => setMenu("contact-us")} className={menu ==='contact-us'? "active":""}>Contact Us</a>
        </ul>
        <div className='nav-right'>
          <img src={searchIcon} alt="Search-Icon" />
          <div className='sepeti'> 
             <img src={basketIcon} alt="Basket" />
             <div className="dot"></div>
          </div>  
          <button className='nav-button'>Sign In</button>
        </div>

    </div>
  )
}

