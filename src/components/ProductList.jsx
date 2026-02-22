import ProductCard from "./ProductCard";

export default function ProductList({ products, addToCart, category }) {

  // Filter products by category
  const filteredProducts =
    category === "All"
      ? products
      : products.filter(product => product.category === category);

  return (
    <div>
      <h2>Products</h2>

      {filteredProducts.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}

    </div>
  );

}