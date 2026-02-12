import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCategories, fetchProductsByCategory } from '../../services/productServices/productService';
import styles from './homepage.module.css';

function Homepage() {
    const [categories, setCategories] = useState([]);
    const [categoryImages, setCategoryImages] = useState({});
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const init = async () => {
            try {
                const category = await getCategories();
                setCategories(category || []);

                const entries = await Promise.all(
                    (category || []).map(async (category) => {
                        try {
                            const products = await fetchProductsByCategory(category);
                            const imgs = (products || [])
                                .slice(0, 4)
                                .map((p) => {
                                    if (p.images && Array.isArray(p.images) && p.images.length) return p.images[0];
                                    if (p.image) return p.image;
                                    if (p.images) return p.images;
                                    return null;
                                })
                                .filter(Boolean);
                            return [category, imgs];
                        } catch (e) {
                            return [category, []];
                        }
                    })
                );

                setCategoryImages(Object.fromEntries(entries));
            } catch (error) {
                console.error('Error initializing homepage:', error);
            }
        };

        init();
    }, []);

    const handleCategoryClick = async (category) => {
        try {
            const products = await fetchProductsByCategory(category);
            setProducts(products || []);
        } catch (error) {
            console.error('Error fetching products for category:', error);
        }
    };

    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
    };

        return (
        <div className={styles.pageContainer}>

            <div className={styles.caregoryContainer}>
                {categories.map((cat) => (
                    <div className={styles.categoryCard} key={cat} onClick={() => handleCategoryClick(cat)}>
                        <div className={styles.categoryImages}>
                            {(categoryImages[cat] || []).slice(0, 4).map((src, i) => (
                                <img key={i} src={src} alt={`${cat}-${i}`} />
                            ))}
                        </div>
                        <h6 className={styles.categoryTitle}>{cat}</h6>
                    </div>
                ))}
            </div>

            <section className={styles.productsContainer}>
                {products.map((product) => (
                    <div
                        className={styles.productCard}
                        key={product.id}
                        onClick={() => handleProductClick(product.id)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className={styles['product-images']} style={{height:180, overflow:'hidden'}}>
                            <img src={product.image || (product.images && product.images[0])} alt={product.title} style={{maxHeight:'100%', objectFit:'contain'}} />
                        </div>
                        <div>
                            <h5 className={styles['product-title']}>{product.title}</h5>
                            <p className={styles['product-price']}>${product.price}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}

export default Homepage
