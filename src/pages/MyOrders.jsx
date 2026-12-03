import './MyOrders.css'
function MyOrders({ setCurrentPage }) {
    const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')

    const userOrders = orders.filter(order =>
        order.customer?.email?.toLowerCase() === user?.email?.toLowerCase()
    ).reverse()

    return (
        <main className="my-orders-page">
            <div className="my-orders-container">
                <h1>My Orders</h1>

                {userOrders.length === 0 ? (
                    <div className="no-orders">
                        <h2>No Orders Yet!</h2>
                        <p>You haven't placed any orders yet.</p>

                        <button onClick={() => setCurrentPage('home')}>
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    userOrders.map((order, index) => (
                        <div className="my-order-card" key={order.orderId || index}>
                            <div className="my-order-header">
                                <h2>Order #{order.orderId}</h2>
                                <p>{order.orderDate}</p>
                            </div>

                            <p className="my-order-status">Order Placed</p>

                            <div className="my-order-items">
                                {order.items.map((item, itemIndex) => (
                                    <div className="my-order-item" key={itemIndex}>
                                        <div>
                                            <h3>{item.name} × {item.quantity}</h3>

                                            {item.nickname && (
                                                <p>{item.nickname}</p>
                                            )}

                                            {item.team && item.season && (
                                                <p>{item.team} · {item.season}</p>
                                            )}
                                        </div>

                                        <span>
                                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="my-order-total">
                                <h3>Total: ₹{Number(order.total).toLocaleString('en-IN')}</h3>
                                <p>Payment: {order.paymentMode}</p>
                            </div>

                            <div className="my-order-address">
                                <h3>Delivery Address</h3>
                                <p>{order.customer.name}</p>
                                <p>{order.customer.address}</p>
                                <p>{order.customer.city} - {order.customer.pincode}</p>
                                <p>Phone: {order.customer.phone}</p>
                            </div>
                        </div>
                    ))
                )}

                <button
                    className="my-orders-back-btn"
                    onClick={() => setCurrentPage('home')}
                >
                    Continue Shopping
                </button>
            </div>
        </main>
    )
}

export default MyOrders
