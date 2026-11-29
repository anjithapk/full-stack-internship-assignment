
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import API from '../services/api'

function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get('/products')

                const formattedProducts = response.data.map(product => ({
                    ...product,
                    id: product._id
                }))

                setProducts(formattedProducts)
            } catch (error) {
                setError('Unable to load products. Please try again.')
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const categories = [
        'All',
        ...new Set(products.map(product => product.category))
    ]

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === 'All' ||
            product.category === selectedCategory

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())

        return matchesCategory && matchesSearch
    })

    return (
        <section className="products-section" id="products">

            <h2>Our Collection</h2>

            <p className="section-subtitle">
                Curated with love, styled for you.
            </p>

            {loading && <p>Loading products...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && (
                <>
                    <div className="product-search">
                        <input
                            type="text"
                            placeholder="Search dresses, handbags, jewellery..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="category-filters">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={
                                    selectedCategory === category
                                        ? 'filter-btn active'
                                        : 'filter-btn'
                                }
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <p>No matching products found.</p>
                    )}
                </>
            )}

        </section>
    )
}

export default Products
