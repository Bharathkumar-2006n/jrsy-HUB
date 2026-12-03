import { useState } from 'react'
import { getImageUrl } from '../utils/imageUrl'
import './Cart.css'

function Cart({ setCurrentPage }) {
    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem('cart')) || []
    })

    function updateCart(updatedCart) {
        localStorage.setItem('cart', JSON.stringify(updatedCart))
        setCart(updatedCart)
    }

    function updateQuantity(index, change) {
        const updatedCart = [...cart]
        updatedCart[index].quantity += change

        if (updatedCart[index].quantity <= 0) {
            updatedCart.splice(index, 1)
        }

        updateCart(updatedCart)
    }

    function removeItem(index) {
        const updatedCart = cart.filter((_, i) => i !== index)
        updateCart(updatedCart)
    }

    function proceedToCheckout() {
        const loggedInUser = localStorage.getItem('loggedInUser')

        if (loggedInUser) {
            setCurrentPage('checkout')
        } else {
            localStorage.setItem('redirectAfterLogin', 'checkout')
            setCurrentPage('login')
        }
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )

    return (
        <main className="cart-page">
            <div className="cart-heading">
                <h1>Your Shopping Cart</h1>
                <button className="continue-shopping" onClick={() => setCurrentPage('home')}>
                    Continue Shopping
                </button>
            </div>

            {cart.length === 0 ? (
                <div className="cart-empty">
                    <h2>Your cart is empty!</h2>
                    <p>Explore our jerseys and find your favourite.</p>
                    <button className="checkout-btn" onClick={() => setCurrentPage('home')}>
                        Start Shopping
                    </button>
                </div>
            ) : (
                <>
                    <p className="cart-items-count">
                        You have {cart.reduce((sum, item) => sum + item.quantity, 0)} items in your cart.
                    </p>

                    {cart.map((item, index) => (
                        <div className="cart-item-card" key={`${item.name}-${index}`}>
                            <div className="cart-item-image">
                                <img
                                    src={getImageUrl(item.image)}
                                    alt={item.name}
                                    onError={(e) => {
                                        e.target.onerror = null
                                        e.target.src = 'https://placehold.co/300x350/171c24/ffffff?text=Jersey'
                                    }}
                                />
                            </div>

                            <div className="cart-item-details">
                                <h3>{item.name}</h3>

                                {item.nickname && (
                                    <p className="cart-item-nickname">{item.nickname}</p>
                                )}

                                {item.team && item.season && (
                                    <p className="cart-item-team">
                                        {item.team} · {item.season}
                                    </p>
                                )}
                            </div>

                            <div className="cart-quantity">
                                <button onClick={() => updateQuantity(index, -1)}>−</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(index, 1)}>+</button>
                            </div>

                            <div className="cart-item-total">
                                <h3>₹{(item.price * item.quantity).toLocaleString('en-IN')}</h3>
                                <button className="remove-item" onClick={() => removeItem(index)}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="cart-summary">
                        <h2>
                            Total: <span>₹{total.toLocaleString('en-IN')}</span>
                        </h2>
                        <button className="checkout-btn" onClick={proceedToCheckout}>
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </main>
    )
}

export default Cart
