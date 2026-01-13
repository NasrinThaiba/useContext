import { useContext } from "react"
import { ShopContext } from "./ShopContext"
import styles from "./Shop.module.css"


export default function Header() {
    const {cartItems} = useContext(ShopContext);

    console.log("Header Renndered!")

    return(
        <header className={styles.header}>
        <h2>My Shop</h2>
        <div className={styles.cartCount}> Number of Item in Cart: {cartItems.length} </div>
        </header>
    )
}