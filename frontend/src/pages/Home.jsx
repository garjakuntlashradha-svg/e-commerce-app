import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response = await API.get("/products");

        setProducts(response.data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);

  // UNIQUE CATEGORIES
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;

  });

  // LOADING SCREEN
  if (loading) {

    return (

      <div
        style={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "30px",
          fontWeight: "bold",
        }}
      >
        Loading Products...
      </div>

    );

  }

  return (

    <div
      style={{
        padding: "30px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Latest Products 🔥
      </h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />

      {/* CATEGORY FILTER */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "30px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      >

        {categories.map((cat, index) => (

          <option
            key={index}
            value={cat}
          >
            {cat}
          </option>

        ))}

      </select>

      {/* PRODUCTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >

        {filteredProducts.map((product) => (

          <Link
            to={`/product/${product._id}`}
            key={product._id}
            style={{
              textDecoration: "none",
              color: "black",
            }}
          >

            <div
              style={{
                background: "white",
                padding: "15px",
                borderRadius: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >

              <img
                src={`/images/${product.image}`}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />

              <h2>{product.name}</h2>

              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                ₹ {product.price}
              </p>

              <p>{product.description}</p>

              <p>
                Category: <b>{product.category}</b>
              </p>

            </div>

          </Link>

        ))}

      </div>

    </div>

  );

}

export default Home;