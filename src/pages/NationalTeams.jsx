import { useState } from 'react';
import { countries, years, kitTypes, jerseys } from '../data/nationalTeamsData';
import './NationalTeams.css';
import { getImageUrl } from '../utils/imageUrl';

function NationalTeams({ setCurrentPage }) {
    const [search, setSearch] = useState('');
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
    const [selectedType, setSelectedType] = useState('');

    const filteredJerseys = jerseys.filter((jersey) => {
        const matchesSearch =
            jersey.name.toLowerCase().includes(search.toLowerCase()) ||
            jersey.country.toLowerCase().includes(search.toLowerCase()) ||
            jersey.year.toString().includes(search) ||
            jersey.type.toLowerCase().includes(search.toLowerCase());

        const matchesCountry = selectedCountry === '' || jersey.country === selectedCountry;
        const matchesYear = selectedYear === '' || jersey.year.toString() === selectedYear;
        const matchesType = selectedType === '' || jersey.type === selectedType;

        return matchesSearch && matchesCountry && matchesYear && matchesType;
    });

    function addToCart(jersey) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find((item) => item.name === jersey.name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: jersey.name,
                price: jersey.price,
            image: jersey.image,
                quantity: 1
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${jersey.name} added to cart!`);
    }

    return (
        <div className="national-teams-page">
            <div className="national-teams-heading">
                <h1>National Team Jerseys</h1>
                <p>Represent your nation. Wear your pride.</p>
            </div>

            <div className="national-teams-filters">
                <input
                    type="text"
                    placeholder="Search country, year or jersey..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
                    <option value="">All Countries</option>
                    {countries.map((country) => (
                        <option key={country} value={country}>{country}</option>
                    ))}
                </select>

                <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                    <option value="">All Years</option>
                    {years.map((year) => (
                        <option key={year} value={year}>{year}</option>
                    ))}
                </select>

                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                    <option value="">All Kits</option>
                    {kitTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                    ))}
        </select>
            </div>

            <p className="national-teams-count">Showing {filteredJerseys.length} jerseys</p>

            <div className="national-teams-grid">
                {filteredJerseys.map((jersey, index) => (
                    <div className="national-jersey" key={index}>
                        <div className="national-jersey-image">
                            <img
                                src={getImageUrl(jersey.image)}
                                alt={jersey.name}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/600x750/171c24/ffffff?text=${jersey.country}+${jersey.year}+${jersey.type}`;
                                }}
                            />
                        </div>

                        <div className="national-jersey-details">
                            <h3>{jersey.country} {jersey.year}</h3>
                            <p>{jersey.type} Jersey</p>
                            <h4>₹{jersey.price.toLocaleString('en-IN')}</h4>
                            <button onClick={() => addToCart(jersey)}>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredJerseys.length === 0 && (
                <div className="national-teams-empty">
                    <h4>No jerseys found</h4>
                    <p>Try changing your search or filters.</p>
                </div>
            )}
        </div>
    );
}

export default NationalTeams;
