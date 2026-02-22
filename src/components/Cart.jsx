export default function Cart({ cart }) {

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <p key={index}>
            {item.name} is in your cart.
          </p>
        ))
      )}

    </div>
  );

}