import React, { useContext } from 'react'
import './Foodisplay.css'
import { StoreContext } from '../../Context/StoreContext'
import Fooditem from '../Fooditem/Fooditem'
const Foodisplay = ({category}) => {

const {food_list} =useContext(StoreContext)
  return (
    <div className='Food-Display' id='Food-Display'>
      <h2>Top dishes near you</h2>
      <div className="Foodisplay_list">
        {food_list.map((item,index)=>{
            if (category==="All"|| category===item.category) {
          return <Fooditem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
            }
        })}
      </div>
    </div>
  )
}

export default Foodisplay
