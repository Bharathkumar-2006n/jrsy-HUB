import './MyProfile.css'

function MyProfile({ setCurrentPage, handleLogout }) {
    const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

    return (
        <div className="profile-page">
            <div className="profile-card">
                <h2>My Profile</h2>
                <p className="profile-subtitle">Your account information</p>

                <div className="profile-details">
                    <div className="profile-field">
                        <label>Username</label>
                        <p>{user?.username || 'N/A'}</p>
                    </div>

                    <div className="profile-field">
                        <label>Email Address</label>
                        <p>{user?.email || 'N/A'}</p>
                    </div>

                    <div className="profile-field">
                        <label>Phone Number</label>
                        <p>{user?.phone || 'N/A'}</p>
                    </div>
                </div>

                <button
                    className="profile-btn"
            onClick={() => setCurrentPage('home')}
                >
                    Continue Shopping
                </button>

                <button
                    className="profile-logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </div>
    )
}

export default MyProfile
