import { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css"

function App() {

  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  const products = [
    { id: 1, name: "Milk", category: "Dairy" },
    { id: 2, name: "Bread", category: "Bakery" },
    { id: 3, name: "Cheese", category: "Dairy" },
    { id: 4, name: "Apple", category: "Fruits" },
    { id: 5, name: "Banana", category: "Fruits" }
  ];

  function addToCart(product) {
    setCart([...cart, product]);
  }

  function handleCategoryChange(e) {
    setCategory(e.target.value);
  }

  return (
    <div>

      <h1>Shopping App</h1>

      <select onChange={handleCategoryChange} value={category}>
        <option value="All">All</option>
        <option value="Dairy">Dairy</option>
        <option value="Bakery">Bakery</option>
        <option value="Fruits">Fruits</option>
      </select>

      <ProductList
        products={products}
        addToCart={addToCart}
        category={category}
      />

      <Cart cart={cart} />

    </div>
  );
}

export default App;