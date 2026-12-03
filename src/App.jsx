import { useState, useEffect } from 'react'
import './App.css'
import NationalTeams from './pages/NationalTeams'
import Cart from './pages/Cart'
import Clubs from './pages/Clubs'
import EliteJerseys from './pages/EliteJerseys'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Terms from './pages/Terms'
import MyProfile from './pages/MyProfile'
import MyOrders from './pages/MyOrders'

const carouselImages = [
    'https://www.footballdive.com/wp-content/uploads/2025/10/cristiano-ronaldo-free-kick-wallpaper-desktop-1-e1760372454407.jpg',
    'https://images.openai.com/static-rsc-4/d_1UJhpav1HMgFDS9MRjYdRf9WItehUt9M2EB-hqEeMNvbirJ6tk9jhwlRYJ13Z1rpqvpD5cnKPScBBzsdZYtdQqE2-oDRgV1dWJ-ETVQNSBCDJy_aujl3KXTO08e79eUg6149RsvFcxEsAMJe-kzbtVqHL9P-IP2tZT0cdMk1-NXWPjtpdgTSSP2C0DTjOP?purpose=fullsize',
    'https://i.pinimg.com/1200x/3d/77/ab/3d77ab562e77bd3b855d793ecca4fae6.jpg',
    'https://images.openai.com/static-rsc-4/z9PMeFRHOhd8jU2lCcaI2muTzdj-iKNmOUjptE2jZQJr9ZGoRHW6zznYnewZ-AvYtbshcz4v0Ox9nRrGyZpX6FZymLuIX9ovtCGT2fPzmCdOmiPPhCk7-3zs8-cNm11HYMcDv7sRyCLOG4sSZfwWAfKdz-8fHpgtKuvO6N6UDY0M5Ceboaao8kUHF5IJS-GM?purpose=fullsize'
]

function Navbar({ setCurrentPage, handleLogout }) {
    const [showUserMenu, setShowUserMenu] = useState(false)

    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

    function handleUserIcon(e) {
        e.preventDefault()

        if (!loggedInUser) {
            setShowUserMenu(false)
            setCurrentPage('login')
        } else {
            setShowUserMenu(previous => !previous)
        }
    }

    return (
        <header className="site-header">
            <nav className="navbar">
                <a
                    href="#home"
                    className="logo"
                    onClick={() => {
                        setShowUserMenu(false)
                        setCurrentPage('home')
                    }}
                >
                    JRSY-HUB
                </a>

                <div className="nav-links">
                    <a href="#national-teams" onClick={(e) => {
                        e.preventDefault()
                        setShowUserMenu(false)
                        setCurrentPage('national-teams')
                    }}>National Teams</a>

                    <a href="#clubs" onClick={(e) => {
                        e.preventDefault()
                        setShowUserMenu(false)
                        setCurrentPage('clubs')
                    }}>Clubs</a>

                    <a href="#elite" onClick={(e) => {
                        e.preventDefault()
                        setShowUserMenu(false)
                        setCurrentPage('elite')
                    }}>Elite Jerseys</a>

                    <a href="#about" onClick={() => {
                        setShowUserMenu(false)
                        setCurrentPage('home')
                    }}>About Us</a>

                    <a href="#jersey-guide" onClick={() => {
                        setShowUserMenu(false)
                        setCurrentPage('home')
                    }}>Jersey Guide</a>

                    <a href="#help" onClick={() => {
                        setShowUserMenu(false)
                        setCurrentPage('home')
                    }}>Help & Support</a>
                </div>

                <div className="nav-icons" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '22px',
                    marginLeft: 'auto'
                }}>
                    <div style={{ position: 'relative' }}>
                        <a
                            href="#account"
                            title="Account"
                            onClick={handleUserIcon}
                            style={{
                                color: '#FF6A00',
                                display: 'flex',
                                alignItems: 'center'
                            }}
                        >
                            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                            </svg>
                        </a>

                        {showUserMenu && loggedInUser && (
                            <div className="user-dropdown">
                                <p className="user-dropdown-greeting">
                                    Hello, {loggedInUser.username}
                                </p>

                                <button onClick={() => {
                                    setShowUserMenu(false)
                                    setCurrentPage('profile')
                                }}>
                                    My Profile
                                </button>

                                <button onClick={() => {
                                    setShowUserMenu(false)
                                    setCurrentPage('orders')
                                }}>
                                    My Orders
                                </button>

                                <button
                                    className="user-dropdown-logout"
                                    onClick={() => {
                                        setShowUserMenu(false)
                                        handleLogout()
                                    }}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>

                    <a
                        href="#cart"
                        title="Cart"
                        onClick={(e) => {
                            e.preventDefault()
                            setShowUserMenu(false)
                            setCurrentPage('cart')
                        }}
                        style={{
                            color: '#FF6A00',
                            display: 'flex',
                            alignItems: 'center',
                            flexShrink: 0
                        }}
                    >
                        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#FF6A00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h9.6a2 2  0 0 0 1.9-1.4L22 7H6" />
                            <circle cx="10" cy="20" r="1" />
                            <circle cx="18" cy="20" r="1" />
                        </svg>
                    </a>
                </div>
            </nav>
        </header>
    )
}

function Hero({ setCurrentPage }) {
    const [currentSlide, setCurrentSlide] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide(previous => (previous + 1) % carouselImages.length)
        }, 5000)

        return () => clearInterval(timer)
    }, [])

    function previousSlide() {
        setCurrentSlide(previous => (previous - 1 + carouselImages.length) % carouselImages.length)
    }

    function nextSlide() {
        setCurrentSlide(previous => (previous + 1) % carouselImages.length)
    }

    return (
        <section className="hero-section" id="home">
            <div className="hero-content">
                <h6>YOUR GAME. YOUR JERSEYS.</h6>
                <h1>Wear Your Passion.</h1>
                <p>Discover iconic football jerseys from the world's greatest clubs and national teams.</p>
                <a
                    href="#national-teams"
                    className="shop-btn"
                    onClick={(e) => {
                        e.preventDefault()
                        setCurrentPage('national-teams')
                    }}
                >Shop Now</a>
            </div>

            <div className="hero-carousel">
                <img src={carouselImages[currentSlide]} alt="Football jersey" key={currentSlide} />

                <button className="carousel-arrow prev" onClick={previousSlide}>&#10094;</button>
                <button className="carousel-arrow next" onClick={nextSlide}>&#10095;</button>

                <div className="carousel-dots">
                    {carouselImages.map((image, index) => (
                        <button
                            key={index}
                            className={currentSlide === index ? 'active' : ''}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

function AboutUs() {
    return (
        <section id="about" className="about-section">
            <h2>About JRSY-HUB</h2>
            <p className="about-tagline">Celebrating Football. One Jersey at a Time.</p>
            <p>Welcome to JRSY-HUB, a place created for football fans who love the game and its history. We bring together iconic jerseys from legendary national teams and world-famous football clubs.</p>
            <p>From unforgettable World Cup moments to historic club victories, every jersey represents a story, a memory and a passion for football.</p>
            <p>Explore our collections, discover legendary kits and celebrate the beautiful game with JRSY-HUB.</p>
        </section>
    )
}

function JerseyGuide() {
    const guides = [
        { number: '01', title: 'Fan vs Player Edition', text: 'Fan jerseys are designed for everyday comfort. Player editions are made with a closer fit and performance-focused features.' },
        { number: '02', title: 'Find Your Fit', text: 'Check the size chart before ordering. If you prefer a relaxed fit, consider choosing a size up.' },
        { number: '03', title: 'Jersey Care', text: 'Wash inside out in cold water, avoid bleach, and air dry to protect colours, prints and sponsor details.' },
        { number: '04', title: 'Classic & Vintage', text: 'Explore iconic kits from different seasons, legendary players and unforgettable football moments.' }
    ]

    return (
        <section id="jersey-guide" className="guide-section">
            <div className="section-heading">
                <h2>THE JERSEY GUIDE</h2>
                <p>Everything you need to know before picking your next kit.</p>
            </div>

            <div className="guide-grid">
                {guides.map(guide => (
                    <div className="guide-card" key={guide.number}>
                        <span>{guide.number}</span>
                        <h3>{guide.title}</h3>
                        <p>{guide.text}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

function HelpSupport() {
    const faqs = [
        { question: 'How can I place an order?', answer: 'Explore our collections, select your jersey and size, add it to your cart, and proceed to checkout to confirm your order.' },
        { question: 'Is Cash on Delivery available?', answer: 'Cash on Delivery (COD) is available as a payment option at checkout for eligible orders.' },
        { question: 'Can I cancel my order?', answer: 'You can request cancellation before your order is dispatched. Once it has been dispatched, the return process applies.' },
        { question: 'What is your return policy?', answer: 'Return requests must be raised within 48 hours of delivery. Jerseys must be unused, unwashed, undamaged, and have their original tags attached.' },
        { question: 'What if I receive a damaged or incorrect jersey?', answer: 'Report the issue within 48 hours of delivery and provide photos of the item so the issue can be reviewed.' },
        { question: 'When will I receive my refund?', answer: 'Refunds are processed after the returned item is received and inspected. The refund method will be confirmed during the process.' }
    ]

    return (
        <section className="help-section" id="help">
            <div className="section-heading">
                <h2>HELP & SUPPORT</h2>
                <p>Need help? Find answers to common questions below.</p>
            </div>

            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <details className="faq-item" key={index}>
                        <summary>
                            <span>{faq.question}</span>
                            <span className="faq-icon">+</span>
                        </summary>
                        <p>{faq.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    )
}

function Footer() {
    return (
        <footer className="footer">
            <p>&copy; 2026 JRSY-HUB. All rights reserved.</p>
        </footer>
    )
}

function OrderSuccess({ setCurrentPage }) {
    const order = JSON.parse(localStorage.getItem('lastOrder') || 'null')

    return (
        <main className="order-success-page">
            <div className="order-success-card">

                <div className="order-success-icon">
                    ✓
                </div>

                <h1>Order Placed Successfully!</h1>

                <p className="order-success-thanks">
                    Thank you for shopping with JRSY-HUB.
                </p>

                <hr />

                <section className="order-success-details">
                    <h2>Order Details</h2>

                    <p><strong>Order ID:</strong> {order?.orderId}</p>
                    <p><strong>Customer:</strong> {order?.customer?.name}</p>
                    <p><strong>Email:</strong> {order?.customer?.email}</p>
                    <p><strong>Phone:</strong> {order?.customer?.phone}</p>
                    <p>
                        <strong>Delivery Address:</strong> {order?.customer?.address}, {order?.customer?.city} - {order?.customer?.pincode}
                    </p>
                </section>

                <hr />

                <section className="order-success-items">
                    <h2>Items Ordered</h2>

                    {order?.items?.map((item, index) => (
                        <div className="order-success-item" key={index}>
                            <div>
                                <p className="order-success-item-name">
                                    {item.name} × {item.quantity}
                                </p>

                                {item.nickname && (
                                    <p className="order-success-nickname">
                                        {item.nickname}
                                    </p>
                                )}

                                {item.team && item.season && (
                                    <p className="order-success-team">
                                        {item.team} · {item.season}
                                    </p>
                                )}
                            </div>

                            <span className="order-success-item-price">
                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                        </div>
                    ))}
                </section>

                <hr />

                <section className="order-success-total">
                    <h2>
                        Total Amount: ₹{Number(order?.total || 0).toLocaleString('en-IN')}
                    </h2>

                    <p><strong>Payment:</strong> {order?.paymentMode}</p>

                    <p className="order-success-date">
                        <strong>Order Date:</strong> {order?.orderDate}
                    </p>
                </section>

                <button
                    className="order-success-shopping-btn"
                    onClick={() => setCurrentPage('home')}
                >
                    Continue Shopping
                </button>

            </div>
        </main>
    )
}

function App() {
    const [currentPage, setCurrentPage] = useState(() => {
        return localStorage.getItem('jrsyCurrentPage') || 'home'
    })

    useEffect(() => {
        localStorage.setItem('jrsyCurrentPage', currentPage)
    }, [currentPage])

    function handleLogout() {
        localStorage.removeItem('loggedInUser')
        setCurrentPage('home')
    }

    return (
        <>
            {currentPage !== 'terms' && (
                <Navbar
                    setCurrentPage={setCurrentPage}
                    handleLogout={handleLogout}
                />
            )}

            {currentPage === 'login' ? (
                <Login setCurrentPage={setCurrentPage} />
            ) : currentPage === 'terms' ? (
                <Terms setCurrentPage={setCurrentPage} />
            ) : currentPage === 'cart' ? (
                <Cart setCurrentPage={setCurrentPage} />
            ) : currentPage === 'checkout' ? (
                <Checkout setCurrentPage={setCurrentPage} />
            ) : currentPage === 'order-success' ? (
                <OrderSuccess setCurrentPage={setCurrentPage} />
            ) : currentPage === 'national-teams' ? (
                <NationalTeams setCurrentPage={setCurrentPage} />
            ) : currentPage === 'clubs' ? (
                <Clubs setCurrentPage={setCurrentPage} />
    ) : currentPage === 'elite' ? (
        <EliteJerseys />
    ) : currentPage === 'profile' ? (
        <MyProfile
            setCurrentPage={setCurrentPage}
            handleLogout={handleLogout}
        />
    ) : currentPage === 'orders' ? (
        <MyOrders setCurrentPage={setCurrentPage} />
    ) : (
        <>
            <Hero setCurrentPage={setCurrentPage} />
            <AboutUs />
            <JerseyGuide />
            <HelpSupport />
            <Footer />
        </>
    )}
        </>
    )
}

export default App
