
import "../styles/Categories.css";

const categories = [
  {
    name: "Birthday Cakes",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=700",
    description: "Make every birthday special",
  },
  {
    name: "Wedding Cakes",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700",
    description: "Beautiful cakes for forever moments",
  },
  {
    name: "Chocolate Cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
    description: "For every chocolate lover",
  },
  {
    name: "Cupcakes",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=700",
    description: "Little treats, big happiness",
  },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="categories-heading">
        <p>EXPLORE OUR COLLECTION</p>
        <h2>Something sweet for every occasion</h2>
        <span>Discover our freshly baked favourites.</span>
      </div>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>

            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
