import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCart, removeFromCart, updateCartQuantity, clearCart } from '../../services/cartServices/cartService'
import styles from './cart.module.css'
import { Link } from 'react-router-dom'

function Cart() {
  const [cart, setCart] = useState({ items: [] })
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const cartData = getCart()
    setCart(cartData)
    setLoading(false)
  }, [])

  const handleRemove = (productId) => {
    const result = removeFromCart(productId)
    if (result.success) {
      setCart(result.cart)
    }
  }

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return
    const result = updateCartQuantity(productId, newQuantity)
    if (result.success) {
      setCart(result.cart)
    }
  }

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      const result = clearCart()
      if (result.success) {
        setCart(result.cart)
      }
    }
  }

  const handleImageClick = (productId) => {
    navigate(`/product/${productId}`)
  }

  const calculateTotal = () => {
    return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
  }

  if (loading) {
    return <div className={styles.container}><p>Loading...</p></div>
  }

  if (cart.items.length === 0) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping Cart</h1>
        <div className={styles.emptyCart}>
          <p>Your cart is empty</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Shopping Cart</h1>

      <div className={styles.cartWrapper}>
        <div className={styles.itemsList}>
          {cart.items.map((item) => (
            <div className={styles.cartItem} key={item.id}>
              <div className={styles.itemImage} onClick={() => handleImageClick(item.id)} style={{ cursor: 'pointer' }}>
                <img src={item.image} alt={item.title} />
              </div>

              <div className={styles.itemDetails}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemCategory}>{item.category}</p>
                <p className={styles.itemPrice}>${item.price}</p>
              </div>

              <div className={styles.quantityControl}>
                <label>Quantity:</label>
                <div className={styles.quantityInput}>
                  <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>−</button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                    min="1"
                  />
                  <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              <div className={styles.itemTotal}>
                <p className={styles.totalPrice}>${(item.price * item.quantity).toFixed(2)}</p>
                <button
                  className={styles.removeBtn}
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cartSummary}>
          <h2>Order Summary</h2>
          <div className={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>${calculateTotal()}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Tax:</span>
            <span>${(calculateTotal() * 0.1).toFixed(2)}</span>
          </div>
          <div className={styles.totalRow}>
            <span>Total:</span>
            <span>${(parseFloat(calculateTotal()) + parseFloat(calculateTotal()) * 0.1).toFixed(2)}</span>
          </div>

          <button className={styles.checkoutBtn}>Proceed to Checkout</button>
          <button className={styles.continueShopping}><Link to="/">Continue Shopping</Link></button>
          <button className={styles.clearBtn} onClick={handleClearCart}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart