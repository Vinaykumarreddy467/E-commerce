import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById } from '../../services/productServices/productService'
import { addToCart } from '../../services/cartServices/cartService'
import styles from './productdetails.module.css'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState()
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id)
        setProduct(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching product details:', error)
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    const result = addToCart(product, quantity)
    if (result.success) {
      setMessage('Product added to cart!')
      setQuantity(1)
      setTimeout(() => {
        setMessage('')
      }, 2000)
    }
  }

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1
    if (value > 0) {
      setQuantity(value)
    }
  }

  if (loading) {
    return <div className={styles.container}><p>Loading...</p></div>
  }

  if (!product) {
    return <div className={styles.container}><p>Product not found</p></div>
  }

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className={styles.productWrapper}>
        <div className={styles.imageSection}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.productImage}
          />
        </div>

        <div className={styles.detailsSection}>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.category}>
            <span className={styles.categoryLabel}>Category:</span>
            <span className={styles.categoryValue}>{product.category}</span>
          </div>

          <div className={styles.ratingSection}>
            <div className={styles.rating}>
              <span className={styles.ratingLabel}>Rating:</span>
              <span className={styles.ratingValue}>
                {product.rating?.rate || 'N/A'} ★
              </span>
            </div>
            <div className={styles.count}>
              <span className={styles.countLabel}>Reviews:</span>
              <span className={styles.countValue}>
                {product.rating?.count || 0}
              </span>
            </div>
          </div>

          <div className={styles.priceSection}>
            <span className={styles.price}>${product.price}</span>
          </div>

          <div className={styles.descriptionSection}>
            <h3 className={styles.descriptionTitle}>Description</h3>
            <p className={styles.description}>{product.description}</p>
          </div>

          <div className={styles.addToCartSection}>
            <div className={styles.quantityControl}>
              <label>Quantity:</label>
              <div className={styles.quantityInput}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input
                  type="number"
                  className='inputColor'
                  value={quantity}
                  onChange={handleQuantityChange}
                  min="1"
                />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              Add to Cart
            </button>

            {message && <p className={styles.successMessage}>{message}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
