import { useState } from 'react'
import './Checkout.css'

function Checkout({ setCurrentPage }) {
    const [cart] = useState(() => {
        return JSON.parse(localStorage.getItem('cart')) || []
    })

    const [customer, setCustomer] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        pincode: ''
    })

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity
    }, 0)

    function handleChange(e) {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()

        const currentCart = JSON.parse(localStorage.getItem('cart')) || []

        if (currentCart.length === 0) {
            alert('Your cart is empty!')
            setCurrentPage('cart')
            return
        }

        const orderTotal = currentCart.reduce((sum, item) => {
            return sum + item.price * item.quantity
        }, 0)

        const order = {
            orderId: 'JH' + Date.now(),
            customer: customer,
            items: currentCart,
            total: orderTotal,
            paymentMode: 'Cash on Delivery',
            orderDate: new Date().toLocaleString()
        }

        const orders = JSON.parse(localStorage.getItem('orders')) || []

        orders.push(order)

        localStorage.setItem('orders', JSON.stringify(orders))
        localStorage.setItem('lastOrder', JSON.stringify(order))
        localStorage.removeItem('cart')

        setCurrentPage('order-success')
    }

    return (
        <main className="container checkout-page py-5">

            <div className="checkout-header">
                <h1 className="checkout-heading">Checkout</h1>

                <button
                    className="checkout-back-btn"
                    onClick={() => setCurrentPage('cart')}
                >
                    Back to Cart
                </button>
            </div>

            {cart.length === 0 ? (
                <div className="checkout-empty">
                    <h3>Your cart is empty!</h3>
                    <p>Add some jerseys before checkout.</p>

                    <button
                        className="checkout-btn"
                        onClick={() => setCurrentPage('national-teams')}
                    >
                        Start Shopping
                    </button>
                </div>
            ) : (

                <div className="checkout-layout">

                    <section className="checkout-form-card">

                        <h2 className="checkout-section-title">
                            Delivery Details
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="checkout-field">
                                <label htmlFor="checkout-name">Full Name</label>
                                <input
                                    type="text"
                                    id="checkout-name"
                                    name="name"
                                    value={customer.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="checkout-email">Email Address</label>
                                <input
                                    type="email"
                                    id="checkout-email"
                                    name="email"
                                    value={customer.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="checkout-phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="checkout-phone"
                                    name="phone"
                                    pattern="[0-9]{10}"
                                    maxLength="10"
                                    value={customer.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="checkout-address">Delivery Address</label>
                                <textarea
                                    id="checkout-address"
                                    name="address"
                                    rows="3"
                                    value={customer.address}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="checkout-city">City</label>
                                <input
                                    type="text"
                                    id="checkout-city"
                                    name="city"
                                    value={customer.city}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label htmlFor="checkout-pincode">PIN Code</label>
                                <input
                                    type="text"
                                    id="checkout-pincode"
                                    name="pincode"
                                    pattern="[0-9]{6}"
                                    maxLength="6"
                                    value={customer.pincode}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="checkout-payment-section">

                                <h3>Payment Method</h3>

                                <div className="checkout-payment-option">
                                    <input
                                        type="radio"
                                        id="checkout-cod"
                                        name="payment"
                                        checked
                                        readOnly
                                    />
                                    <label htmlFor="checkout-cod">
                                        Cash on Delivery (COD)
                                    </label>
                                </div>

                            </div>

                            <button type="submit" className="checkout-btn checkout-place-order">
                                Place Order
                            </button>

                        </form>

                    </section>

                    <aside className="checkout-summary-card">

                        <h2 className="checkout-section-title">
                            Order Summary
                        </h2>

                        {cart.map((item, index) => (
                            <div
                                className="checkout-summary-item"
                                key={`${item.name}-${index}`}
                            >

                                <div className="checkout-summary-details">

                                    <h3>{item.name}</h3>

                                    {item.nickname && (
                                        <p className="checkout-summary-nickname">
                                            {item.nickname}
                                        </p>
                                    )}

                                    {item.team && item.season && (
                                        <p className="checkout-summary-team">
                                            {item.team} · {item.season}
                                        </p>
                                    )}

                                    <p className="checkout-summary-quantity">
                                        Quantity: {item.quantity}
                                    </p>

                                </div>

                                <span className="checkout-summary-price">
                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                </span>

                            </div>
                        ))}

                        <div className="checkout-summary-total">
                            <h3>
                                Total:
                                <span>
                                    ₹{total.toLocaleString('en-IN')}
                                </span>
                            </h3>
                        </div>

                        <p className="checkout-summary-payment">
                            Payment: Cash on Delivery
                        </p>

                    </aside>

                </div>
            )}

        </main>
    )
}

export default Checkout
