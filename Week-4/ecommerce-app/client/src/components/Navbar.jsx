
import React, { useContext, useEffect, useState } from 'react'
import {
    FaSearch,
    FaUser,
    FaShoppingCart,
    FaSignOutAlt
} from 'react-icons/fa'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function Navbar() {
    const { cartCount } = useContext(CartContext)
    const [user, setUser] = useState(null)

    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        const savedUser = localStorage.getItem('mirayaUser')

        setUser(savedUser ? JSON.parse(savedUser) : null)
    }, [location.pathname])

    function handleLogout() {
        localStorage.removeItem('mirayaToken')
        localStorage.removeItem('mirayaUser')

        setUser(null)
        navigate('/')
    }

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                MIRAYA<span>.</span>
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/#products">Shop</Link>
                <a href="/#categories">Categories</a>
                <a href="/#about">About</a>

                {user && user.role === 'admin' && (
                    <Link to="/admin">Admin</Link>
                )}
            </div>

            <div className="nav-icons">
                <FaSearch />

                {user ? (
                    <div className="user-menu">
                        <span>Hi, {user.name}</span>

                        <button
                            onClick={handleLogout}
                            title="Logout"
                            className="logout-btn"
                        >
                            <FaSignOutAlt />
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="user-icon">
                        <FaUser />
                    </Link>
                )}

                <Link to="/cart" className="cart-icon">
                    <FaShoppingCart />
                    <span className="cart-count">{cartCount}</span>
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
