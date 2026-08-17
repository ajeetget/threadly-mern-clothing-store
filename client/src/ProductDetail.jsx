import {
    useEffect,
    useState,
} from "react";

import {
    Link,
    useNavigate,
    useParams,
} from "react-router-dom";


const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";  

function formatPrice(price) {
  return `₹${Number(
    price || 0
  ).toLocaleString("en-IN")}`;
}

export default function ProductDetails({
  addToCart,
}) {

  const { slug } = useParams();

  const navigate =
    useNavigate();

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [selectedSize, setSelectedSize] =
    useState("");

  const [selectedColor, setSelectedColor] =
    useState("");

  const [quantity, setQuantity] =
    useState(1);

  /* =====================================================
     LOAD PRODUCT
  ===================================================== */

  useEffect(() => {

    async function loadProduct() {

      try {

        setLoading(true);
        setError("");

        console.log(
          "Loading product:",
          slug
        );

        const response =
          await fetch(
            `${API_URL}/products/slug/${encodeURIComponent(
              slug
            )}`
          );

        console.log(
          "Product response:",
          response.status
        );

        if (!response.ok) {

          const errorData =
            await response
              .json()
              .catch(() => null);

          throw new Error(
            errorData?.message ||
              "Product not found"
          );
        }

        const data =
          await response.json();

        console.log(
          "Product:",
          data
        );

        setProduct(data);

        /* Default size */

        if (
          data.sizes &&
          data.sizes.length > 0
        ) {
          setSelectedSize(
            data.sizes[0]
          );
        }

        /* Default color */

        if (
          data.colors &&
          data.colors.length > 0
        ) {
          setSelectedColor(
            data.colors[0]
          );
        }

      } catch (err) {

        console.error(
          "Product error:",
          err
        );

        setError(
          err.message ||
            "Unable to load product"
        );

      } finally {

        setLoading(false);

      }
    }

    if (slug) {
      loadProduct();
    }

  }, [slug]);

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {

    return (
      <main className="message product-loading">

        <div className="loading-spinner" />

        <p>
          Loading product...
        </p>

      </main>
    );
  }

  /* =====================================================
     ERROR
  ===================================================== */

  if (error || !product) {

    return (
      <main className="section">

        <div className="error-message">

          <p className="eyebrow">
            THREADLY
          </p>

          <h1>
            Product not found
          </h1>

          <p>
            We couldn't find the product
            you're looking for.
          </p>

          <p className="product-slug-error">
            {slug}
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            ← Back to Shop
          </Link>

        </div>

      </main>
    );
  }

  /* =====================================================
     PRODUCT DATA
  ===================================================== */

  const image =
    product.images?.[0] ||
    "https://via.placeholder.com/900x1100?text=Threadly";

  const price =
    Number(product.price) || 0;

  const compareAtPrice =
    Number(
      product.compareAtPrice
    ) || 0;

  const isSale =
    compareAtPrice > price;

  const discount =
    isSale
      ? Math.round(
          ((compareAtPrice - price) /
            compareAtPrice) *
            100
        )
      : 0;

  /* =====================================================
     ADD TO CART
  ===================================================== */

  const handleAddToCart =
    () => {

      if (!product) {
        return;
      }

      /* Size validation */

      if (
        product.sizes?.length > 0 &&
        !selectedSize
      ) {

        alert(
          "Please select a size."
        );

        return;
      }

      /* Color validation */

      if (
        product.colors?.length > 0 &&
        !selectedColor
      ) {

        alert(
          "Please select a color."
        );

        return;
      }

      /* Check cart function */

      if (
        typeof addToCart !==
        "function"
      ) {

        console.error(
          "addToCart is not available"
        );

        alert(
          "Unable to add this product to cart."
        );

        return;
      }

      const cartProduct = {

        ...product,

        quantity,

        size:
          selectedSize || "",

        color:
          selectedColor || "",

      };

      console.log(
        "Adding to cart:",
        cartProduct
      );

      addToCart(
        cartProduct
      );

      /*
        Small delay makes the state update
        feel natural before navigation.
      */

      navigate("/cart");
    };

  /* =====================================================
     QUANTITY
  ===================================================== */

  const decreaseQuantity =
    () => {

      setQuantity(
        (current) =>
          Math.max(
            1,
            current - 1
          )
      );

    };

  const increaseQuantity =
    () => {

      setQuantity(
        (current) =>
          Math.min(
            Number(
              product.stock || 99
            ),
            current + 1
          )
      );

    };

  return (
    <main className="product-details-page">

      {/* =================================================
          IMAGE
      ================================================= */}

      <div className="product-detail-image">

        <img
          src={image}
          alt={product.name}
        />

        {isSale && (
          <span className="product-detail-sale">
            {discount}% OFF
          </span>
        )}

      </div>

      {/* =================================================
          INFO
      ================================================= */}

      <div className="product-detail-info">

        <Link
          to="/shop"
          className="back-link"
        >
          ← Back to collection
        </Link>

        <p className="product-category">
          {product.category}
          {" · "}
          {product.type}
        </p>

        <h1>
          {product.name}
        </h1>

        {/* PRICE */}

        <div className="detail-price">

          <strong>
            {formatPrice(price)}
          </strong>

          {isSale && (
            <del>
              {formatPrice(
                compareAtPrice
              )}
            </del>
          )}

          {isSale && (
            <span className="price-discount">
              Save {discount}%
            </span>
          )}

        </div>

        {/* DESCRIPTION */}

        <p className="description">
          {product.description}
        </p>

        {/* =================================================
            SIZE
        ================================================= */}

        {product.sizes?.length >
          0 && (

          <div className="option">

            <div className="option-heading">
              <h4>
                Select Size
              </h4>

              <span>
                Required
              </span>
            </div>

            <div className="option-buttons">

              {product.sizes.map(
                (size) => (

                  <button
                    key={size}
                    type="button"
                    className={
                      selectedSize ===
                      size
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setSelectedSize(
                        size
                      )
                    }
                  >
                    {size}
                  </button>

                )
              )}

            </div>

          </div>

        )}

        {/* =================================================
            COLOR
        ================================================= */}

        {product.colors?.length >
          0 && (

          <div className="option">

            <div className="option-heading">
              <h4>
                Select Color
              </h4>

              <span>
                Required
              </span>
            </div>

            <div className="option-buttons">

              {product.colors.map(
                (color) => (

                  <button
                    key={color}
                    type="button"
                    className={
                      selectedColor ===
                      color
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setSelectedColor(
                        color
                      )
                    }
                  >
                    {color}
                  </button>

                )
              )}

            </div>

          </div>

        )}

        {/* =================================================
            QUANTITY
        ================================================= */}

        <div className="option">

          <div className="option-heading">
            <h4>
              Quantity
            </h4>
          </div>

          <div className="quantity">

            <button
              type="button"
              onClick={
                decreaseQuantity
              }
            >
              −
            </button>

            <span>
              {quantity}
            </span>

            <button
              type="button"
              onClick={
                increaseQuantity
              }
            >
              +
            </button>

          </div>

        </div>

        {/* =================================================
            STOCK
        ================================================= */}

        <div className="product-stock">

          {product.stock > 0 ? (
            <>
              <span className="stock-dot" />

              {product.stock}{" "}
              available
            </>
          ) : (
            <>
              <span className="out-stock-dot" />

              Out of stock
            </>
          )}

        </div>

        {/* =================================================
            ADD TO CART
        ================================================= */}

        <button
          type="button"
          className="primary-button full add-cart-button"
          disabled={
            !product.stock
          }
          onClick={
            handleAddToCart
          }
        >
          {product.stock > 0
            ? `Add to Cart · ${formatPrice(
                price * quantity
              )}`
            : "Out of Stock"}
        </button>

        {/* =================================================
            FEATURES
        ================================================= */}

        <div className="product-benefits">

          <div>
            <strong>
              Free Shipping
            </strong>

            <span>
              On orders above ₹1,999
            </span>
          </div>

          <div>
            <strong>
              Easy Returns
            </strong>

            <span>
              7-day return policy
            </span>
          </div>

          <div>
            <strong>
              Secure Shopping
            </strong>

            <span>
              Safe & protected checkout
            </span>
          </div>

        </div>

      </div>

    </main>
  );
}