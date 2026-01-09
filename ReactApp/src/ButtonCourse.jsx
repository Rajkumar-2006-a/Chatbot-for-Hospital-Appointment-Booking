import { useState } from "react";

export default function useBuy() {
  const [quantity, setQuantity] = useState(5);
  const [inStock, setInStock] = useState(true); // Boolean state

  const cal = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    } else {
      setQuantity(0);
      setInStock(false); // Update boolean dynamically
    }
  };

  // Return the data and function to be used in Main UI
  return { quantity, inStock, cal };
}