import { Header } from "../../Components/Header.jsx";
import "./orders.css";
import axios from "axios";
import { useState, useEffect, Fragment } from "react";
import { OrdersGrid } from "./OrdersGrid.jsx";
export function OrdersPage({ Cart ,loadCart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const fetchOrdersData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    fetchOrdersData();
  }, []);

  return (
    <>
      <title>Orders</title>
      <Header Cart={Cart} />
      <link rel="icon" type="image/svg+xml" href="/orders-favicon.png" />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart={loadCart} />
      </div>
    </>
  );
}
