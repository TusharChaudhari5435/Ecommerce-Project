import dayjs from 'dayjs';
import {FormatMoney} from "../../utils/money.js"
import {DeliveryOptions} from "./DeliveryOptions.jsx"
import { CartItemDetailsGrid } from './CartItemDetailsGrid.jsx';

export function OrderSummary({deliveryOptions,Cart,loadCart}){
    return(
         <div className="order-summary">
          {deliveryOptions.length > 0 && Cart.map((CartItem)=>{
               
               const selectedDeliveryOption=deliveryOptions
               .find((deliveryOption)=>{
                return deliveryOption.id === CartItem.deliveryOptionId;
               });

            

            return(
               <div key={CartItem.productId} className="cart-item-container">
            <div className="delivery-date">
              Delivery date: {dayjs(selectedDeliveryOption.
              estimatedDeliveryTimeMs).format('dddd,MMMM D')
              }
            </div>
           
          <CartItemDetailsGrid deliveryOptions={deliveryOptions} CartItem={CartItem} loadCart={loadCart} />
          </div>


            );
          })}
        </div>

    );
}