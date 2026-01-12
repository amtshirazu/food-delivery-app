import React, { useContext } from 'react'
import "./FoodDisplay.css"
import { StoreContext } from '../Context/StoreContext';
import { FoodItem } from '../FoodItem/FoodItem';


export const FoodDisplay = ({category}) => {

  const {food_list} = useContext(StoreContext);
  const filteredFoodList = category === "All" ? food_list : food_list.filter((item) => item.category === category);

  return (
    <div className='food-delivery'>
        <h2>Top dishes near you</h2>
        <div className="food-list">
            {filteredFoodList.map((item,index)=>{
                return <FoodItem key ={index} id={item._id} name={item.name} image={item.image} price={item.price} description={item.description}/>
            })}
        </div>
    </div>
  )
}
