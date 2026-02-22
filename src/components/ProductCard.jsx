export default function ProductCard({ product, addToCart }) {

  return (
    <div className="product-card">

      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  );

}