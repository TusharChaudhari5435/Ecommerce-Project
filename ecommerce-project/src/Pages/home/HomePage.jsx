import "./HomePage.css";
import { Header } from "../../Components/Header.jsx";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { ProductGrid } from "./ProductsGrid.jsx";
import { useSearchParams } from "react-router";
export function HomePage({ Cart ,loadCart}) {
  const [products, setProducts] = useState([]);
  const [searchParams]=useSearchParams();
  const search=searchParams.get("search");

  useEffect(() => {
    const getHomeData = async () => {
      const urlPath = search ? `/api/products?search=${search}` : '/api/products';
      const response = await axios.get(urlPath);

      setProducts(response.data);
    };
    getHomeData();
  }, [search]);

  return (
    <>
      <title>Ecommerce Project</title>
      <Header Cart={Cart} />
      <link rel="icon" type="image/svg+xml" href="/home-favicon.png" />

      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
