import { useEffect, useState, useContext } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import API from "../services/api";

import { CartContext } from "../context/CartContext";

function ProductPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await API.get(`/products/${id}`);

        setProduct(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProduct();

  }, [id]);

  // ADD TO CART
  const handleCart = () => {

    addToCart(product);

    toast.success("Product Added To Cart 🛒");

    navigate("/cart");

  };

  // LOADING
  if (!product) {

    return <h1>Loading...</h1>;

  }

  return (

    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: "#f5f5f5",
      }}
    >

      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          maxWidth: "700px",
          margin: "auto",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >

        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          alt={product.name}
          style={{
            width: "100%",
            height: "350px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        <h1
          style={{
            marginTop: "20px",
          }}
        >
          {product.name}
        </h1>

        <h2
          style={{
            color: "green",
          }}
        >
          ₹ {product.price}
        </h2>

        <p
          style={{
            marginTop: "15px",
            fontSize: "18px",
          }}
        >
          {product.description}
        </p>

        <p
          style={{
            marginTop: "10px",
          }}
        >
          Category: <b>{product.category}</b>
        </p>

        <button
          onClick={handleCart}
          style={{
            width: "100%",
            padding: "15px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            marginTop: "20px",
            fontSize: "16px",
          }}
        >
          Add To Cart 🛒
        </button>

      </div>

    </div>

  );
}

export default ProductPage;