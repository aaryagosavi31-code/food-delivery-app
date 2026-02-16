import React, { useContext } from 'react'
import './Placeorder.css'
import { StoreContext } from '../../Context/StoreContext'
const Placeorder = () => {


  const {getTotalCartAmount}=useContext(StoreContext)

  return (
    <form className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multiple-fields">
          <input type="text" placeholder='First name' />
          <input type="text" placeholder='Second name'/>
        </div>
        <input type="email" placeholder='Email addresss' />
        <input type="text" placeholder='street'/>
         <div className="multiple-fields">
          <input type="text" placeholder='City' />
          <input type="text" placeholder='State'/>
        </div>
        <div className="multiple-fields">
          <input type="text" placeholder='Zip code' />
          <input type="text" placeholder='Country'/>
        </div>
        <input type="text" placeholder='Phone'/>
      </div>
       <div className="place-order-right">
 <div className="cart-total">
          <h2>Cart Totals</h2>
           <div className="cart-total-details">
              <p>Delivery food</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
        </div>
        <hr />
        <div className="cart-total-details">
              <p>Total</p>
              <p>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</p>
        </div>

        <button >PROCEED TO PAY</button>
        </div>
       </div>
    </form>
  )
}
export default Placeorder

