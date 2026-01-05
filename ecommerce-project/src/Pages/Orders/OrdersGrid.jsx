import { OrdersHeaderGrid } from "./OrdersHeaderGrid.jsx";
import { OrdersDetailsGrid } from "./OrdersDetailsGrid.jsx";
export function OrdersGrid({ orders ,loadCart}) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">
            <OrdersHeaderGrid order={order} />

            <OrdersDetailsGrid order={order} loadCart={loadCart}/>
          </div>
        );
      })}
    </div>
  );
}
