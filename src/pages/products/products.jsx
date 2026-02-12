import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMethod } from '../../services/productServices/productService';
import { API_URL } from '../../services/apiurls';
import styles from './products.module.css';

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const data = await getMethod(API_URL);
      console.log('Products fetched:', data);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className={styles.productsContainer}>
      {products.map((product) => (
        <div
          key={product.id}
          className={styles.productCard}
          onClick={() => handleProductClick(product.id)}
          style={{ cursor: 'pointer' }}
        >
          <div className={styles['product-images']}>
            <img src={product.image} alt={product.title} />
          </div>
          <div style={{ padding: '8px 12px', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <h5 className={styles['product-title']}>{product.title}</h5>
            <p className={styles['product-price']}>${product.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products