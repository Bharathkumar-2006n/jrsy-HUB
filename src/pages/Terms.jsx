function Terms({ setCurrentPage }) {
    return (
        <main className="terms-container">
            <div className="terms-card">
                <h1>Terms and Conditions</h1>

                <p>
                    Welcome to JRSY-HUB. By creating an account and using this website,
                    you agree to the following terms and conditions.
                </p>

                <h3>1. Accurate Information</h3>
                <p>
                    Customers must provide accurate personal and contact information
                    while creating an account and placing orders.
                </p>

                <h3>2. Account Security</h3>
                <p>
                    Customers are responsible for keeping their account credentials
                    private and secure.
                </p>

                <h3>3. Product Information</h3>
                <p>
                    Product images and descriptions are provided for reference.
                    Jersey colours, appearance and availability may vary, and prices
                    may change.
                </p>

                <h3>4. Orders</h3>
                <p>
                    Orders are confirmed after completing the checkout process.
                    Customers should review their cart and delivery details before
                    placing an order.
                </p>

                <h3>5. Payments</h3>
                <p>
                    JRSY-HUB currently supports Cash on Delivery (COD) for this
                    demonstration project. No real online payments are processed
                    through this website.
                </p>

                <h3>6. Returns and Refunds</h3>
                <p>
                    Customers should contact the store regarding damaged, incorrect
                    or eligible return items. Return and refund arrangements must
                    be confirmed with the store.
                </p>

                <h3>7. Data Storage</h3>
                <p>
                    Account information, cart items and order details may be stored
                    in the browser's Local Storage for this project demonstration.
                </p>

                <h3>8. Website Usage</h3>
                <p>
                    Users must not misuse the website, interfere with its
                    functionality or submit false information.
                </p>

                <h3>9. Changes to Terms</h3>
                <p>
                    JRSY-HUB may update these Terms and Conditions as the website
                    and its features evolve.
                </p>

                <button
                    className="terms-back"
                    onClick={() => setCurrentPage('login')}
                >
                    Back to Sign Up
                </button>
            </div>
        </main>
    )
}

export default Terms
