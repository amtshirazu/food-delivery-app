import { useState } from 'react'
import { menu_list } from '../../assets/frontend_assets/assets'
import "./ExploreMenu.css"



export const ExploreMenu = ({category, setCategory}) => {

  return (
    <div className='menu-list' id='explore-menu'>
        <h1>Explore our Menu</h1>
        <p>
            Choose from a diverse menu featuring a delectable array
            of dishes crafted with the finest ingredients and culinary expertise.
            Our mission is to satisfy your craving and elevate your dining experience,
            one meal at a time.
        </p>
        <div className='menu-objects'>
            {menu_list.map((item,index)=> {
                return (
                    <div onClick={()=> setCategory(prev=>prev===item.menu_name ? "All" : item.menu_name)}  key={index} className='menu-items'>
                        <img src={item.menu_image} className = {category === item.menu_name ? "active" : ""} alt="menu-image" />
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr />
    </div>
  )
}
