import { useState, useEffect } from "react";
import axios from "axios";
import { HomePage } from "./Pages/home/HomePage.jsx";
import { Routes, Route } from "react-router";
import { CheckoutPage } from "./Pages/Checkout/CheckoutPage.jsx";
import { OrdersPage } from "./Pages/Orders/OrdersPage.jsx";
import { TrackingPage } from "./Pages/trackingPage.jsx";
import { NotFoundPage } from "./Pages/NotFoundPage.jsx";

import "./App.css";

function App() {
  const [Cart, setCart] = useState([]);
  const loadCart = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  };
  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage Cart={Cart} loadCart={loadCart} />} />
      <Route
        path="checkout"
        element={<CheckoutPage Cart={Cart} loadCart={loadCart} />}
      />
      <Route
        path="orders"
        element={<OrdersPage Cart={Cart} loadCart={loadCart} />}
      />
      <Route
        path="tracking/:orderId/:productId"
        element={<TrackingPage Cart={Cart} />}
      />
      <Route path="*" element={<NotFoundPage Cart={Cart} />} />
    </Routes>
  );
}

export default App;
