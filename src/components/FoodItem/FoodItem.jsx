import React, { useContext} from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import "./FoodItem.css"
import { StoreContext } from '../Context/StoreContext';


export const FoodItem = ({ id, name, image, price, description }) => {

     const {cardItems,addToCard,removeFromCard} = useContext(StoreContext);

    return (
        <div className='food-items'>
            <div className="food-image-container">
                <img src={image} className="food-image" alt="Food-Image" />
                {!cardItems[id]
                    ? <img className='add-icon-white' onClick={()=> addToCard(id)}  src={assets.add_icon_white} alt="add-icon-white" />
                    : <div className='add-delete-icon'>
                        <img onClick={()=> removeFromCard(id)} src={assets.remove_icon_red} alt="remove-icon" />
                        <p>{cardItems[id]}</p>
                        <img onClick={()=> addToCard(id)} src={assets.add_icon_green} alt="add-icon" />
                    </div>
                }
            </div>
            <div className="food-info">
                <div className='name-rating'>
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt="Rating-Stars" />
                </div>
                <p className='description '>{description}</p>
                <p className='price'>${price}</p>
            </div>
        </div>
    )
}
