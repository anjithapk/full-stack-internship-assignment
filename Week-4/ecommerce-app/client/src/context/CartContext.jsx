
import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('mirayaCart')
        return savedCart ? JSON.parse(savedCart) : []
    })

    useEffect(() => {
        localStorage.setItem('mirayaCart', JSON.stringify(cart))
    }, [cart])

    function addToCart(product) {
        setCart(prevCart => {
            const existingProduct = prevCart.find(
                item => item.id === product.id
            )

            if (existingProduct) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }

            return [...prevCart, { ...product, quantity: 1 }]
        })
    }

    function removeFromCart(id) {
        setCart(prevCart =>
            prevCart.filter(item => item.id !== id)
        )
    }
    function clearCart() {
        setCart([])
    }

    function updateQuantity(id, change) {
        setCart(prevCart =>
            prevCart
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + change }
                        : item
                )
                .filter(item => item.quantity > 0)
        )
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    )

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    )

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    )
}
