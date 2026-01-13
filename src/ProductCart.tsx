import { useContext } from "react";
import { ShopContext, type Product } from "./ShopContext";
import styles from "./Shop.module.css"



export default function ProductCart() {
    const {addtoCart} = useContext(ShopContext);

    console.log("ProductCart is Render!")

    const product : Product = {
        id : 1,
        name : "Clothing"
    }

    return(
        <div className={styles.ProductCart}>
        <h3 className={styles.productTitle}>{product.name}</h3>
        <button className={styles.addButton} onClick = {() => addtoCart(product)}>Add to Cart</button>
        </div>
    )
}