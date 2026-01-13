import { createContext } from "react";

export type Product = {
    id : number;
    name : string;
}

export type ShopContextType = {
    cartItems : Product[];
    addtoCart : (product : Product) => void
}

export const ShopContext = createContext<ShopContextType>({
    cartItems : [],
    addtoCart : () => {},
}
)