
import { useEffect, useState } from "react";
import axios from "axios";
import { Search, ShoppingCart, Store } from "lucide-react";
import "./index.css";

const API_URL = "http://localhost:5000/api/products";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Load categories
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/categories")
      .then((response) => {
        setCategories(response.data.categories || []);
      })
      .catch((error) => {
        console.error("Error loading categories:", error);
      });
  }, []);

  // Backend search, filtering, sorting and pagination
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const params = {
          page,
          limit: 8,
          sort,
        };

        if (search.trim()) {
          params.search = search.trim();
        }

        if (category !== "All") {
          params.category = category;
        }

        if (minPrice !== "") {
          params.minPrice = minPrice;
        }

        if (maxPrice !== "") {
          params.maxPrice = maxPrice;
        }

        const response = await axios.get(API_URL, { params });

        setProducts(response.data.products || []);
        setTotalPages(response.data.totalPages || 1);
      } catch (err) {
        setProducts([]);
        setTotalPages(1);
        setError(
          err.response?.data?.message || "Unable to load products."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, minPrice, maxPrice, sort, page]);

  // Reset pagination when filters change
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value) => {
    setCategory(value);
    setPage(1);
  };

  const handleMinPrice = (value) => {
    setMinPrice(value);
    setPage(1);
  };

  const handleMaxPrice = (value) => {
    setMaxPrice(value);
    setPage(1);
  };

  const handleSort = (value) => {
    setSort(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPage(1);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>
          <Store size={25} /> ShopSphere
        </h2>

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
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
      </header>

      <main className="products-section">
        <h2>Our Products</h2>

        <div className="filters">
          <select
            value={category}
            onChange={(e) => handleCategory(e.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Min Price ₹"
            min="0"
            value={minPrice}
            onChange={(e) => handleMinPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Max Price ₹"
            min="0"
            value={maxPrice}
            onChange={(e) => handleMaxPrice(e.target.value)}
          />

          <select
            value={sort}
            onChange={(e) => handleSort(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

          <button type="button" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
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

        {!loading && !error && products.length > 0 && (
          <div className="pagination">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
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
          <p>
            Category: {selectedProduct.category?.name || "Uncategorized"}
          </p>
          <p>Stock: {selectedProduct.stock}</p>

          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
