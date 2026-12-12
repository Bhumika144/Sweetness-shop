
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";
import ShopNavbar from "../components/ShopNavbar";
import { useCart } from "../context/CartContext";
import { getAllProducts } from "../services/productService";

import "../styles/Shop.css";

function Shop() {

    const { addToCart, cartCount } = useCart();

    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch products from PostgreSQL
    useEffect(() => {

        const fetchProducts = async () => {

            try {
                setLoading(true);
                setError("");

                const data = await getAllProducts();

                setProducts(data);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load products. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    // Get unique product categories
    const categories = [
        "All",
        ...new Set(products.map((product) => product.category))
    ];

    // Filter products by category and search term
    const filteredProducts = products.filter((product) => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category.toLowerCase() ===
            selectedCategory.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(
                searchTerm.toLowerCase()
            );

        return matchesCategory && matchesSearch;
    });

    // Format product price
    const formatPrice = (price) =>
        `₹${Number(price).toLocaleString("en-IN")}`;

    return (

        <div className="shop-page">

            {/* Shop Navbar */}
           {/* Separate Shop Navbar */}
<ShopNavbar />

            {/* Shop Header */}
            <header className="shop-header">

                <p className="shop-eyebrow">
                    MADE WITH LOVE, BAKED WITH CARE
                </p>

                <h1>Our Sweet Collection</h1>

                <p>
                    Discover something special for every
                    celebration and every craving.
                </p>

            </header>

            {/* Search and Filters */}
            <section className="shop-controls">

                <div className="shop-search">

                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search for your favourite cake..."
                        value={searchTerm}
                        onChange={(event) =>
                            setSearchTerm(event.target.value)
                        }
                    />

                </div>

                <div className="shop-categories">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={
                                selectedCategory === category
                                    ? "category-filter active"
                                    : "category-filter"
                            }
                            onClick={() =>
                                setSelectedCategory(category)
                            }
                        >
                            {category}

                        </button>

                    ))}

                </div>

            </section>

            {/* Product Collection */}
            <main className="shop-products-container">

                {loading ? (

                    <div className="shop-message">
                        Loading our delicious cakes...
                    </div>

                ) : error ? (

                    <div className="shop-message shop-error">
                        {error}
                    </div>

                ) : filteredProducts.length === 0 ? (

                    <div className="shop-message">
                        No cakes found. Try another search.
                    </div>

                ) : (

                    <div className="shop-product-grid">

                        {filteredProducts.map((product) => (

                            <article
                                className="shop-product-card"
                                key={product.id}
                            >

                                <div className="shop-product-image-wrapper">

                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        className="shop-product-image"
                                    />

                                    <span className="product-category-tag">
                                        {product.category}
                                    </span>

                                </div>

                                <div className="shop-product-info">

                                    <div className="product-name-rating">

                                        <h3>{product.name}</h3>

                                        <span className="product-rating">
                                            ★ {product.rating}
                                        </span>

                                    </div>

                                    <p className="product-description">
                                        {product.description}
                                    </p>

                                    <div className="shop-product-bottom">

                                        <strong className="product-price">
                                            {formatPrice(product.price)}
                                        </strong>

                                        <button
    type="button"
    className="add-to-cart-button"
    disabled={
        !product.available ||
        product.stockQuantity <= 0
    }
    onClick={() =>
        addToCart({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.imageUrl,
        })
    }
>
    {product.stockQuantity <= 0
        ? "Out of Stock"
        : "Add to Cart"}
</button>
                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                )}

            </main>

            {/* Shop Footer */}
            <footer className="shop-footer">
                <p>
                    © {new Date().getFullYear()} The Cake Shop.
                    Baked with love.
                </p>
            </footer>

        </div>
    );
}

export default Shop;
