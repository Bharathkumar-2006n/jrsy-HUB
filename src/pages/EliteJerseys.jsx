import { eliteJerseys } from '../data/eliteJerseysData';
import { getImageUrl } from '../utils/imageUrl';
import './EliteJerseys.css';

function EliteJerseys() {
    const addEliteToCart = (jersey) => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find((item) => item.name === jersey.name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: jersey.name,
                nickname: jersey.nickname,
                team: jersey.team,
                season: jersey.season,
                price: jersey.price,
                image: jersey.jerseyImage,
                quantity: 1
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${jersey.nickname} added to cart!`);
    };

    return (
        <>
            <section className="elite-heading">
                <h1>ELITE JERSEYS</h1>
                <h5>THE LEGEND COLLECTION</h5>
                <p>Discover iconic jerseys worn by football's greatest legends.</p>
                <a href="#legends">EXPLORE THE LEGENDS ↓</a>
            </section>

            <main className="elite-page" id="legends">
                <div className="elite-grid">
                    {eliteJerseys.map((jersey) => (
                        <div className="elite-card" key={jersey.name}>
                            <div className="elite-images">
                                <div className="elite-image-box">
                                    <img
                                        src={getImageUrl(jersey.playerImage)}
                                        alt={jersey.name}
                                        loading="lazy"
                                    />
                                </div>

                                <div className="elite-image-box">
                                    <img
                                        src={getImageUrl(jersey.jerseyImage)}
                                        alt={`${jersey.team} jersey`}
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            <div className="elite-details">
                                <h3>{jersey.name}</h3>
                                <p className="elite-nickname">{jersey.nickname}</p>
                                <p>{jersey.team} · {jersey.season}</p>
                                <p>Cloth: {jersey.cloth}</p>
                                <h4>Price: ₹{jersey.price.toLocaleString('en-IN')}</h4>

                                <button onClick={() => addEliteToCart(jersey)}>
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="elite-footer">
                <p>© 2026 JRSY-HUB. All rights reserved.</p>
            </footer>
        </>
    );
}

export default EliteJerseys;
