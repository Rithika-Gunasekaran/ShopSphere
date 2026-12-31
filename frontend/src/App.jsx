
import { useEffect, useState } from "react";
import axios from "axios";
import { Search, ShoppingCart, Store } from "lucide-react";
import "./index.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((response) => {
        setProducts(response.data.products || []);
      })
      .catch((error) => {
        console.error("Error loading products:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category?.name).filter(Boolean)
    ),
  ];

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category?.name === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "lowToHigh") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "highToLow") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2><Store size={25} /> ShopSphere</h2>
        <div className="cart">
          <ShoppingCart size={23} />
          <span>My Shop</span>
        </div>
      </nav>

      <header className="hero">
        <h1>Discover Your Favourite Products</h1>
        <p>Explore quality products at amazing prices.</p>

        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      <main className="products-section">
        <h2>Our Products</h2>

        <div className="filters">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product._id}>
                <img src={product.image} alt={product.name} />

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <h3 className="price">₹{product.price}</h3>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Product
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedProduct && (
        <div className="product-details">
          <h2>{selectedProduct.name}</h2>

          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
          />

          <p>{selectedProduct.description}</p>
          <h3>Price: ₹{selectedProduct.price}</h3>
          <p>Category: {selectedProduct.category.name}</p>
          <p>Stock: {selectedProduct.stock}</p>

          <button onClick={() => setSelectedProduct(null)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
