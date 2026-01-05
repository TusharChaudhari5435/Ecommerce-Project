import axios from "axios";
import { FormatMoney } from "../../utils/money.js";
import { DeliveryOptions } from "./DeliveryOptions.jsx";
import { useState } from "react";

export function CartItemDetailsGrid({ deliveryOptions, CartItem, loadCart }) {
  const [isUpdatingQuantity, setUpdatingQuantity] = useState(false);
  const [quantity, setQuantity] = useState(CartItem.quantity);

  const onQuantityChange = (event) => {
    setQuantity(event.target.value);
  };

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${CartItem.productId}`);
    loadCart();
  };

  const updateQuantity = async () => {
    if (isUpdatingQuantity === true) {
      await axios.put(`/api/cart-items/${CartItem.productId}`, {
        quantity: Number(quantity),
      });
      await loadCart();
      setUpdatingQuantity(false);
    } else {
      setUpdatingQuantity(true);
    }
  };

  const updateKeyDown = (event) => {
    if (event.key === "Enter") {
      updateQuantity();
    } else if (event.key === "Escape") {
      setUpdatingQuantity(false);
      setQuantity(CartItem.quantity);
    }
  };

  return (
    <div className="cart-item-details-grid">
      <img className="product-image" src={CartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{CartItem.product.name}</div>
        <div className="product-price">
          {FormatMoney(CartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {isUpdatingQuantity ? (
              <input
                type="text"
                className="Quantiy-textBox"
                value={quantity}
                onChange={onQuantityChange}
                onKeyDown={updateKeyDown}
              />
            ) : (
              <span className="quantity-label">{CartItem.quantity}</span>
            )}
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantity}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>

      <DeliveryOptions
        deliveryOptions={deliveryOptions}
        CartItem={CartItem}
        loadCart={loadCart}
      />
    </div>
  );
}
