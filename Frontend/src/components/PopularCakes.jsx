
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/PopularCakes.css";

const cakes = [
  {
    name: "Classic Chocolate Cake",
    category: "Chocolate Collection",
    price: "₹799",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
  },
  {
    name: "Strawberry Cream Cake",
    category: "Fresh & Fruity",
    price: "₹899",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=700",
  },
  {
    name: "Vanilla Dream Cake",
    category: "Classic Collection",
    price: "₹699",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=700",
  },
  {
    name: "Red Velvet Cake",
    category: "Signature Collection",
    price: "₹999",
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=700",
  },
];

function PopularCakes() {
  return (
    <section className="popular-section">
      <div className="popular-heading">
        <div>
          <p className="popular-subtitle">OUR CUSTOMER FAVOURITES</p>
          <h2>Made to make you smile.</h2>
          <span>Handcrafted sweetness in every bite.</span>
        </div>

        <Link to="/shop" className="view-all-link">
          View All Cakes <ArrowRight size={17} />
        </Link>
      </div>

      <div className="popular-grid">
        {cakes.map((cake, index) => (
          <div className="popular-card" key={index}>
            <div className="popular-image">
              <img src={cake.image} alt={cake.name} />

              <button
                className="quick-add-btn"
                aria-label={`Add ${cake.name} to cart`}
              >
                <ShoppingBag size={18} />
              </button>
            </div>

            <div className="popular-info">
              <p>{cake.category}</p>
              <h3>{cake.name}</h3>
              <span>{cake.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularCakes;
