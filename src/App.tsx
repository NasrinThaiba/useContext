import Header from "./Header";
import ProductCart from "./ProductCart";
import { ShopContext, type Product } from "./ShopContext";
import { useState } from "react";

export default function App() {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const addtoCart = (product : Product) => {
    setCartItems((prev)=> [...prev, product])
  }

  return(
    <>
    <ShopContext value={{cartItems, addtoCart}} >
      <Header/>
      <ProductCart />
    </ShopContext>
    </>
  )
}