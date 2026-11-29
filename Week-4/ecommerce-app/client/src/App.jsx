
import React from 'react'
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'

import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Admin from './pages/Admin'

import { CartProvider } from './context/CartContext'
import './App.css'

// Protect the Admin Dashboard
function AdminRoute() {
    const user = JSON.parse(
        localStorage.getItem('mirayaUser') || 'null'
    )

    return user?.role === 'admin'
        ? <Admin />
        : <Navigate to="/login" replace />
}

function Home() {
    return (
        <>
            <Hero />
            <Products />
        </>
    )
}

function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/admin" element={<AdminRoute />} />
                </Routes>

            </BrowserRouter>
        </CartProvider>
    )
}

export default App
