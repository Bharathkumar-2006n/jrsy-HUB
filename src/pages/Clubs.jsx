import { useState } from 'react';
import { clubJerseys } from '../data/clubsData';
import { getImageUrl } from '../utils/imageUrl';
import './Clubs.css';

function Clubs() {
    const [search, setSearch] = useState('');
    const [selectedClub, setSelectedClub] = useState('');

    const clubs = [...new Set(clubJerseys.map((jersey) => jersey.club))].sort();

    const filteredJerseys = clubJerseys.filter((jersey) => {
        const searchMatch = `${jersey.club} ${jersey.season} Home`
            .toLowerCase()
            .includes(search.toLowerCase());

        const clubMatch = selectedClub === '' || jersey.club === selectedClub;

        return searchMatch && clubMatch;
    });

    const addToCart = (jersey) => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const name = `${jersey.club} ${jersey.season} Home Jersey`;

        const existingItem = cart.find((item) => item.name === name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name,
                price: 1499,
                image: jersey.image,
                quantity: 1
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${name} added to cart!`);
    };

    return (
        <main className="club-page">
            <div className="club-heading">
                <h1>Club Jerseys</h1>
                <p>Represent your club. Wear your legacy.</p>
            </div>

            <div className="club-filters">
                <input
                    type="text"
                    placeholder="Search club or season..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
            />

                <select
                    value={selectedClub}
                    onChange={(e) => setSelectedClub(e.target.value)}
                >
                    <option value="">All Clubs</option>
                    {clubs.map((club) => (
                        <option key={club} value={club}>{club}</option>
                    ))}
                </select>
            </div>

            <p className="club-results">
                Showing {filteredJerseys.length} jerseys
            </p>

            <div className="club-grid">
                {filteredJerseys.map((jersey, index) => (
                    <div className="club-jersey" key={index}>
                        <div className="club-jersey-image">
                            <img
                                src={getImageUrl(jersey.image)}
                                alt={`${jersey.club} ${jersey.season} Home Jersey`}
                                loading="lazy"
                            />
                        </div>

                        <div className="club-jersey-details">
                            <h3>{jersey.club}</h3>
                            <p>{jersey.season} Home Jersey</p>
                            <h4>₹1,499</h4>

                            <button onClick={() => addToCart(jersey)}>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredJerseys.length === 0 && (
                <div className="club-no-results">
                    <h3>No jerseys found</h3>
                    <p>Try another club name or season.</p>
                </div>
            )}

            <footer className="footer">
                <p>&copy; 2026 JRSY-HUB. All rights reserved.</p>
            </footer>
        </main>
    );
}

export default Clubs;
