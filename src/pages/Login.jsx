import { useState } from 'react'
import './Login.css'

function Login({ setCurrentPage }) {
    const savedDraft = JSON.parse(localStorage.getItem('signupDraft') || '{}')

    const [showSignup, setShowSignup] = useState(() => {
        return localStorage.getItem('signupDraft') !== null
    })

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    })

    const [signupData, setSignupData] = useState({
        username: savedDraft.username || '',
        phone: savedDraft.phone || '',
        email: savedDraft.email || '',
        password: savedDraft.password || '',
        confirmPassword: savedDraft.confirmPassword || '',
        terms: savedDraft.terms || false
    })

    const [loginMessage, setLoginMessage] = useState('')
    const [signupMessage, setSignupMessage] = useState('')

    function handleLoginChange(e) {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        })
    }

    function handleSignupChange(e) {
        const updatedData = {
            ...signupData,
            [e.target.name]: e.target.type === 'checkbox'
                ? e.target.checked
                : e.target.value
        }

        setSignupData(updatedData)
        localStorage.setItem('signupDraft', JSON.stringify(updatedData))
    }

    function handleSignup(e) {
        e.preventDefault()

        if (signupData.password !== signupData.confirmPassword) {
            setSignupMessage('Passwords do not match.')
            return
        }

        if (!signupData.terms) {
            setSignupMessage('Please accept the Terms and Conditions.')
            return
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]')
        const email = signupData.email.trim().toLowerCase()

        const existingUser = users.find(user => user.email === email)

        if (existingUser) {
            setSignupMessage('An account with this email already exists.')
            return
        }

        const newUser = {
            username: signupData.username.trim(),
            phone: signupData.phone.trim(),
            email: email,
            password: signupData.password
        }

        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
        localStorage.removeItem('signupDraft')

        setLoginData({
            email: email,
            password: ''
        })

        setSignupData({
            username: '',
            phone: '',
            email: '',
            password: '',
            confirmPassword: '',
            terms: false
        })

        setSignupMessage('')
        setLoginMessage('Account created successfully! Please sign in.')
        setShowSignup(false)
    }

    function handleLogin(e) {
        e.preventDefault()

        const users = JSON.parse(localStorage.getItem('users') || '[]')

        const user = users.find(
            account => account.email === loginData.email.trim().toLowerCase()
        )

        if (!user) {
            setLoginMessage('Account not found. Please create an account.')
            return
        }

        if (user.password !== loginData.password) {
            setLoginMessage('Incorrect password.')
            return
        }

        localStorage.setItem('loggedInUser', JSON.stringify({
            username: user.username,
            phone: user.phone,
            email: user.email
        }))

        const redirectPage = localStorage.getItem('redirectAfterLogin')
        localStorage.removeItem('redirectAfterLogin')

        setCurrentPage(redirectPage || 'home')
    }

    function openTerms() {
        localStorage.setItem('signupDraft', JSON.stringify(signupData))
        setCurrentPage('terms')
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className={`auth-card ${showSignup ? 'auth-signup' : 'auth-login'}`}>

                    {!showSignup ? (
                        <>
                            <h2>Sign In</h2>

                            <form onSubmit={handleLogin}>
                                <div className="auth-field">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={loginData.email}
                                        onChange={handleLoginChange}
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={loginData.password}
                                        onChange={handleLoginChange}
                                        required
                                    />
                                </div>

                                <button type="submit" className="auth-btn">
                                    Sign In
                                </button>
                            </form>

                            <p className="auth-message">{loginMessage}</p>

                            <p className="auth-switch">
                                Don't have an account?{' '}
                                <span onClick={() => {
                                    setShowSignup(true)
                                    setLoginMessage('')
                                }}>
                                    Create Account
                                </span>
                            </p>
                        </>
                    ) : (
                        <>
                            <h2>Create Account</h2>

                            <form onSubmit={handleSignup}>
                                <div className="auth-field">
                                    <label>Username</label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={signupData.username}
                                        onChange={handleSignupChange}
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={signupData.phone}
                                        onChange={handleSignupChange}
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={signupData.email}
                                        onChange={handleSignupChange}
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={signupData.password}
                                        onChange={handleSignupChange}
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label>Confirm Password</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={signupData.confirmPassword}
                                        onChange={handleSignupChange}
                                        required
                                    />
                                </div>

                                <div className="auth-terms">
                                    <input
                                        type="checkbox"
                                        name="terms"
                                        checked={signupData.terms}
                                        onChange={handleSignupChange}
                                    />

                                    <label>
                                        I accept the{' '}
                                        <span onClick={openTerms}>
                                            Terms and Conditions
                                        </span>
                                    </label>
                                </div>

                                <button type="submit" className="auth-btn">
                                    Create Account
                                </button>
                            </form>

                            <p className="auth-message">{signupMessage}</p>

                            <p className="auth-switch">
                                Already have an account?{' '}
                                <span onClick={() => {
                                    localStorage.removeItem('signupDraft')
                                    setShowSignup(false)
                                    setSignupMessage('')
                                }}>
                                    Sign In
                                </span>
                            </p>
                        </>
                    )}

                </div>
            </div>
        </div>
    )
}

export default Login
