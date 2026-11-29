
import React, { useContext } from 'react'
import { FaShoppingBag } from 'react-icons/fa'
import { CartContext } from '../context/CartContext'

function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext)

    const isOutOfStock = product.stock <= 0

    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} />

                <span className="product-category">
                    {product.category}
                </span>
            </div>

            <div className="product-info">
                <h3>{product.name}</h3>

                <p className="product-description">
                    {product.description}
                </p>

                <p className="product-price">
                    ₹{product.price.toLocaleString('en-IN')}
                </p>

                <p className={isOutOfStock ? 'out-of-stock' : 'in-stock'}>
                    {isOutOfStock
                        ? 'Out of Stock'
                        : product.stock <= 5
                            ? `Only ${product.stock} left!`
                            : 'In Stock'}
                </p>

                <button
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
                    disabled={isOutOfStock}
                >
                    <FaShoppingBag />
                    {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
                </button>
            </div>
        </div>
    )
}

export default ProductCard
