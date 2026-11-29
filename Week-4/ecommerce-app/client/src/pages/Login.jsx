
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Login() {
    const [isSignup, setIsSignup] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })

    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            const endpoint = isSignup
                ? '/auth/signup'
                : '/auth/login'

            const response = await API.post(endpoint, formData)

            localStorage.setItem('mirayaToken', response.data.token)
            localStorage.setItem(
                'mirayaUser',
                JSON.stringify(response.data.user)
            )

            setMessage(response.data.message)

            navigate('/')
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Something went wrong. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="login-page">
            <div className="login-container">
                <h1>MIRAYA<span>.</span></h1>

                <p className="login-subtitle">
                    Discover. Love. Wear.
                </p>

                <h2>
                    {isSignup ? 'Create Your Account' : 'Welcome Back'}
                </h2>

                <p>
                    {isSignup
                        ? 'Join our little fashion world.'
                        : 'Sign in to continue shopping.'}
                </p>

                <form onSubmit={handleSubmit}>
                    {isSignup && (
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    )}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        minLength="6"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading
                            ? 'Please wait...'
                            : isSignup
                                ? 'Create Account'
                                : 'Login'}
                    </button>
                </form>

                {message && <p className="login-message">{message}</p>}

                <p className="login-switch">
                    {isSignup
                        ? 'Already have an account? '
                        : "Don't have an account? "}

                    <button
                        type="button"
                        onClick={() => {
                            setIsSignup(!isSignup)
                            setMessage('')
                        }}
                    >
                        {isSignup ? 'Login' : 'Sign Up'}
                    </button>
                </p>

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>
            </div>
        </section>
    )
}

export default Login
