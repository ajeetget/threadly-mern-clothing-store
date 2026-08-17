import { useEffect, useMemo, useState } from "react";

import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import logo from "./img/ekandaaz.jpeg";

import "./styles.css";


/* =========================================================
   API
========================================================= */

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";


/* =========================================================
   HELPERS
========================================================= */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85";


const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN")}`;


const getImage = (product) =>
  product?.images?.[0] || FALLBACK_IMAGE;


const getProductId = (product) =>
  product?._id || product?.id || product?.slug;


const saveCart = (cart) => {
  localStorage.setItem(
    "EK ANDAAZ_cart",
    JSON.stringify(cart)
  );
};


const loadCart = () => {
  try {
    return (
      JSON.parse(
        localStorage.getItem("EK ANDAAZ_cart")
      ) || []
    );
  } catch {
    return [];
  }
};


/* =========================================================
   FALLBACK PRODUCTS
========================================================= */

const fallbackProducts = [
  {
    _id: "demo-1",
    name: "Everyday Oversized Tee",
    slug: "everyday-oversized-tee",
    description:
      "Heavyweight cotton tee made for an easy everyday fit.",
    category: "Unisex",
    type: "T-Shirts",
    price: 999,
    compareAtPrice: 1299,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Stone"],
    featured: true,
    stock: 50,
  },

  {
    _id: "demo-2",
    name: "Tailored Wide-Leg Trousers",
    slug: "tailored-wide-leg-trousers",
    description:
      "High-rise wide-leg trousers with a clean tailored finish.",
    category: "Women",
    type: "Trousers",
    price: 2299,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"],
    featured: true,
    stock: 18,
  },

  {
    _id: "demo-3",
    name: "Minimal Knit Cardigan",
    slug: "minimal-knit-cardigan",
    description:
      "Soft textured knit cardigan for effortless layering.",
    category: "Women",
    type: "Knitwear",
    price: 2699,
    compareAtPrice: 3299,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: ["Cream", "Brown"],
    featured: true,
    stock: 16,
  },

  {
    _id: "demo-4",
    name: "Utility Overshirt",
    slug: "utility-overshirt",
    description:
      "Structured cotton overshirt with utility-inspired pockets.",
    category: "Men",
    type: "Jackets",
    price: 2499,
    compareAtPrice: null,
    images: [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Sand"],
    featured: true,
    stock: 24,
  },

  {
    _id: "demo-5",
    name: "Ribbed Midi Dress",
    slug: "ribbed-midi-dress",
    description:
      "Figure-skimming ribbed midi dress with a refined neckline.",
    category: "Women",
    type: "Dresses",
    price: 1999,
    compareAtPrice: 2799,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Burgundy"],
    featured: true,
    stock: 20,
  },

  {
    _id: "demo-6",
    name: "Relaxed Linen Shirt",
    slug: "relaxed-linen-shirt",
    description:
      "Breathable linen blend shirt with a relaxed silhouette.",
    category: "Men",
    type: "Shirts",
    price: 1899,
    compareAtPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Sky"],
    featured: true,
    stock: 30,
  },

  {
    _id: "demo-7",
    name: "Premium Black Hoodie",
    slug: "premium-black-hoodie",
    description:
      "Heavyweight hoodie designed for everyday comfort.",
    category: "Unisex",
    type: "Hoodies",
    price: 2299,
    compareAtPrice: 2799,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"],
    featured: true,
    stock: 45,
  },

  {
    _id: "demo-8",
    name: "Classic Denim Jacket",
    slug: "classic-denim-jacket",
    description:
      "Classic denim jacket with a modern relaxed fit.",
    category: "Men",
    type: "Jackets",
    price: 2999,
    compareAtPrice: 3499,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue"],
    featured: true,
    stock: 25,
  },

  {
    _id: "demo-9",
    name: "Soft Cotton Shirt",
    slug: "soft-cotton-shirt",
    description:
      "Clean cotton shirt designed for relaxed everyday styling.",
    category: "Women",
    type: "Shirts",
    price: 1699,
    compareAtPrice: 2199,
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: ["White", "Blue"],
    featured: false,
    stock: 28,
  },

  {
    _id: "demo-10",
    name: "Straight Fit Jeans",
    slug: "straight-fit-jeans",
    description:
      "Classic straight fit denim with a comfortable everyday feel.",
    category: "Unisex",
    type: "Jeans",
    price: 2199,
    compareAtPrice: 2699,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Blue", "Black"],
    featured: true,
    stock: 32,
  },

  {
    _id: "demo-11",
    name: "Essential Black Tee",
    slug: "essential-black-tee",
    description:
      "Minimal black tee with a premium soft-touch finish.",
    category: "Men",
    type: "T-Shirts",
    price: 1099,
    compareAtPrice: 1399,
    images: [
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"],
    featured: true,
    stock: 40,
  },

  {
    _id: "demo-12",
    name: "Relaxed Beige Coat",
    slug: "relaxed-beige-coat",
    description:
      "Elegant beige outer layer with a relaxed contemporary shape.",
    category: "Women",
    type: "Outerwear",
    price: 3999,
    compareAtPrice: 4599,
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: ["Beige"],
    featured: true,
    stock: 20,
  },

  {
    _id: "demo-13",
    name: "Textured Knit Sweater",
    slug: "textured-knit-sweater",
    description:
      "Soft textured knit sweater for cooler days.",
    category: "Unisex",
    type: "Knitwear",
    price: 2499,
    compareAtPrice: 2999,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey"],
    featured: true,
    stock: 30,
  },

  {
    _id: "demo-14",
    name: "Minimal Summer Dress",
    slug: "minimal-summer-dress",
    description:
      "Lightweight summer dress with a clean minimal silhouette.",
    category: "Women",
    type: "Dresses",
    price: 1899,
    compareAtPrice: 2399,
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Cream", "Black"],
    featured: false,
    stock: 22,
  },

  {
    _id: "demo-15",
    name: "Everyday Cargo Pants",
    slug: "everyday-cargo-pants",
    description:
      "Relaxed cargo trousers with practical utility pockets.",
    category: "Men",
    type: "Trousers",
    price: 2099,
    compareAtPrice: 2599,
    images: [
      "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Black"],
    featured: false,
    stock: 26,
  },

  {
    _id: "demo-16",
    name: "Oversized Flannel",
    slug: "oversized-flannel",
    description:
      "Soft brushed flannel shirt with an oversized fit.",
    category: "Unisex",
    type: "Shirts",
    price: 1799,
    compareAtPrice: 2199,
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Brown", "Black"],
    featured: true,
    stock: 27,
  },

  {
    _id: "demo-17",
    name: "Cropped Utility Jacket",
    slug: "cropped-utility-jacket",
    description:
      "Modern utility jacket with a structured cropped silhouette.",
    category: "Women",
    type: "Jackets",
    price: 2899,
    compareAtPrice: 3399,
    images: [
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: ["Black", "Olive"],
    featured: true,
    stock: 17,
  },

  {
    _id: "demo-18",
    name: "Premium Polo",
    slug: "premium-polo",
    description:
      "Refined cotton polo with a clean modern collar.",
    category: "Men",
    type: "Polos",
    price: 1599,
    compareAtPrice: 1999,
    images: [
      "https://images.unsplash.com/photo-1625910513413-5fc45b1a4a7c?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "White"],
    featured: false,
    stock: 35,
  },

  {
    _id: "demo-19",
    name: "Satin Evening Top",
    slug: "satin-evening-top",
    description:
      "Elegant satin top designed for evenings and special occasions.",
    category: "Women",
    type: "Tops",
    price: 1799,
    compareAtPrice: 2299,
    images: [
      "https://images.unsplash.com/photo-1564257577054-3e1f1a1a5e4b?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Champagne"],
    featured: false,
    stock: 15,
  },

  {
    _id: "demo-20",
    name: "Heavyweight Sweatshirt",
    slug: "heavyweight-sweatshirt",
    description:
      "Premium heavyweight sweatshirt with a relaxed everyday fit.",
    category: "Unisex",
    type: "Sweatshirts",
    price: 1999,
    compareAtPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Black"],
    featured: true,
    stock: 38,
  },
];


/* =========================================================
   APP
========================================================= */

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(loadCart);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoadingProducts(true);
      setApiError("");

      const response = await fetch(
        `${API_BASE}/products`
      );

      if (!response.ok) {
        throw new Error(
          `Products request failed (${response.status})`
        );
      }

      const data = await response.json();

      const list = Array.isArray(data)
        ? data
        : data.products || data.data || [];

      if (!list.length) {
        setProducts(fallbackProducts);
        setApiError(
          "No products returned from API. Showing demo collection."
        );
      } else {
        setProducts(list);
      }
    } catch (error) {
      console.error("Product API error:", error);

      setProducts(fallbackProducts);

      setApiError(
        "Showing demo products because the API is unavailable."
      );
    } finally {
      setLoadingProducts(false);
    }
  }

  function addToCart(
    product,
    size,
    color,
    quantity = 1
  ) {
    if (!product) return;

    const productId =
      getProductId(product);

    setCart((currentCart) => {
      const selectedSize =
        size ||
        product.sizes?.[0] ||
        "";

      const selectedColor =
        color ||
        product.colors?.[0] ||
        "";

      const existingIndex =
        currentCart.findIndex(
          (item) =>
            String(item.productId) ===
              String(productId) &&
            item.size === selectedSize &&
            item.color === selectedColor
        );

      if (existingIndex !== -1) {
        const updated = [...currentCart];

        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity:
            Number(
              updated[existingIndex].quantity
            ) +
            Number(quantity || 1),
        };

        return updated;
      }

      return [
        ...currentCart,
        {
          productId,
          slug: product.slug,
          name: product.name,
          image: getImage(product),
          price: Number(product.price || 0),
          size: selectedSize,
          color: selectedColor,
          quantity:
            Number(quantity) || 1,
        },
      ];
    });
  }

  function updateCartQuantity(
    index,
    amount
  ) {
    setCart((currentCart) => {
      const updated = [...currentCart];

      if (!updated[index]) {
        return currentCart;
      }

      updated[index] = {
        ...updated[index],
        quantity: Math.max(
          1,
          Number(
            updated[index].quantity || 1
          ) + amount
        ),
      };

      return updated;
    });
  }

  function removeFromCart(index) {
    setCart((currentCart) =>
      currentCart.filter(
        (_, itemIndex) =>
          itemIndex !== index
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce(
    (total, item) =>
      total +
      Number(item.quantity || 0),
    0
  );

  return (
    <div className="app">

      <Header cartCount={cartCount} />

      {apiError && (
        <div className="api-notice">
          <span>{apiError}</span>

          <button
            onClick={() =>
              setApiError("")
            }
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      <Routes>

        <Route
          path="/"
          element={
            <Home
              products={products}
              loading={loadingProducts}
            />
          }
        />

        <Route
          path="/shop"
          element={
            <Shop
              products={products}
              loading={loadingProducts}
            />
          }
        />

        <Route
          path="/product/:slug"
          element={
            <ProductDetails
              products={products}
              loading={loadingProducts}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              updateCartQuantity={updateCartQuantity}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              clearCart={clearCart}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/login"
          element={
            <AuthPage type="login" />
          }
        />

        <Route
          path="/register"
          element={
            <AuthPage type="register" />
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />

    </div>
  );
}


/* =========================================================
   HEADER
========================================================= */

function Header({ cartCount }) {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [query, setQuery] =
    useState("");

  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();

    const value =
      query.trim();

    if (!value) {
      navigate("/shop");
    } else {
      navigate(
        `/shop?search=${encodeURIComponent(
          value
        )}`
      );
    }

    setMenuOpen(false);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement">
        FREE SHIPPING ON ORDERS OVER ₹1,999
      </div>

      <header className="header">

        <Link
          to="/"
          className="logo"
          onClick={closeMenu}
          aria-label="EK ANDAAZ Home"
        >
          <img
            src={logo}
            alt="EK ANDAAZ"
            className="header-logo"
          />
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() =>
            setMenuOpen(
              (value) => !value
            )
          }
          aria-label="Toggle menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav
          className={`nav-links ${
            menuOpen ? "open" : ""
          }`}
        >

          <NavLink
            to="/"
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            onClick={closeMenu}
          >
            Shop
          </NavLink>

          <NavLink
            to="/shop?category=Men"
            onClick={closeMenu}
          >
            Men
          </NavLink>

          <NavLink
            to="/shop?category=Women"
            onClick={closeMenu}
          >
            Women
          </NavLink>

          <NavLink
            to="/shop?category=Unisex"
            onClick={closeMenu}
          >
            Unisex
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
          >
            About
          </NavLink>

        </nav>

        <form
          className="search-form"
          onSubmit={submitSearch}
        >

          <input
            value={query}
            onChange={(event) =>
              setQuery(
                event.target.value
              )
            }
            placeholder="Search"
            aria-label="Search products"
          />

          <button type="submit">
            Search
          </button>

        </form>

        <Link
          to="/cart"
          className="cart-link"
          onClick={closeMenu}
        >
          Bag ({cartCount})
        </Link>

      </header>
    </>
  );
}


/* =========================================================
   HOME
========================================================= */

function Home({
  products,
  loading,
}) {
  const featuredProducts =
    products
      .filter(
        (product) =>
          product.featured
      )
      .slice(0, 8);

  return (
    <main>

      <section className="hero">

        <div className="hero-text">

          <p className="eyebrow">
            NEW SEASON / 2026
          </p>

          <h1>
            Everyday
            <br />
            essentials.
          </h1>

          <p>
            Modern clothing designed
            around comfort, confidence
            and effortless style.
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            Shop Collection
            <span>→</span>
          </Link>

        </div>

        <div className="hero-photo">

          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85"
            alt="EK ANDAAZ fashion collection"
          />

          <div className="hero-photo-label">
            EK ANDAAZ / 2026
          </div>

        </div>

      </section>

      <section className="section">

        <div className="section-title">

          <div>

            <p className="eyebrow">
              CURATED FOR YOU
            </p>

            <h2>
              Best sellers
            </h2>

          </div>

          <Link to="/shop">
            View all →
          </Link>

        </div>

        {loading ? (
          <Loading />
        ) : featuredProducts.length ? (
          <ProductGrid
            products={featuredProducts}
          />
        ) : (
          <ProductGrid
            products={products.slice(0, 8)}
          />
        )}

      </section>

      <section className="categories">

        <Link
          to="/shop?category=Men"
          className="category"
        >

          <img
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85"
            alt="Men's collection"
          />

          <div className="category-content">

            <p>
              COLLECTION
            </p>

            <h2>
              Men
            </h2>

            <span>
              Shop now →
            </span>

          </div>

        </Link>

        <Link
          to="/shop?category=Women"
          className="category"
        >

          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
            alt="Women's collection"
          />

          <div className="category-content">

            <p>
              COLLECTION
            </p>

            <h2>
              Women
            </h2>

            <span>
              Shop now →
            </span>

          </div>

        </Link>

      </section>

      <section className="brand-statement">

        <p className="eyebrow">
          THE EK ANDAAZ PHILOSOPHY
        </p>

        <h2>
          Less trend.
          <br />
          More <em>you.</em>
        </h2>

        <p>
          We create timeless pieces
          that work together,
          season after season.
        </p>

        <Link
          to="/about"
          className="secondary-button"
        >
          Discover our story →
        </Link>

      </section>

    </main>
  );
}


/* =========================================================
   PRODUCT GRID
========================================================= */

function ProductGrid({
  products,
}) {
  return (
    <div className="products-grid">

      {products.map(
        (product) => (
          <ProductCard
            key={
              getProductId(product)
            }
            product={product}
          />
        )
      )}

    </div>
  );
}


/* =========================================================
   PRODUCT CARD
========================================================= */

function ProductCard({
  product,
}) {
  const navigate =
    useNavigate();

  function openProduct() {
    const identifier =
      product.slug ||
      getProductId(product);

    if (!identifier) {
      return;
    }

    navigate(
      `/product/${encodeURIComponent(
        identifier
      )}`
    );
  }

  return (
    <article
      className="product-card"
      onClick={openProduct}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          openProduct();
        }
      }}
    >

      <div className="product-image-wrapper">

        <img
          className="product-image"
          src={getImage(product)}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src =
              FALLBACK_IMAGE;
          }}
        />

        {product.compareAtPrice &&
          Number(
            product.compareAtPrice
          ) >
            Number(
              product.price
            ) && (
            <span className="sale-badge">
              SALE
            </span>
          )}

        {Number(product.stock) <= 5 &&
          Number(product.stock) > 0 && (
          <span className="stock-badge">
            LOW STOCK
          </span>
        )}

        {Number(product.stock) === 0 && (
          <span className="sold-badge">
            SOLD OUT
          </span>
        )}

        <button
          type="button"
          className="quick-view-button"
          onClick={(event) => {
            event.stopPropagation();
            openProduct();
          }}
        >
          View Product
        </button>

      </div>

      <div className="product-card-content">

        <div>

          <p className="product-category">
            {product.category}
          </p>

          <h3>
            {product.name}
          </h3>

          <p className="product-type">
            {product.type}
          </p>

        </div>

        <div className="price-container">

          <strong>
            {formatPrice(
              product.price
            )}
          </strong>

          {product.compareAtPrice &&
            Number(
              product.compareAtPrice
            ) >
              Number(
                product.price
              ) && (
              <del>
                {formatPrice(
                  product.compareAtPrice
                )}
              </del>
            )}

        </div>

      </div>

    </article>
  );
}


/* =========================================================
   SHOP
========================================================= */

function Shop({
  products,
  loading,
}) {
  const location =
    useLocation();

  const params =
    new URLSearchParams(
      location.search
    );

  const urlCategory =
    params.get("category") ||
    "All";

  const urlSearch =
    params.get("search") ||
    "";

  const [category, setCategory] =
    useState(urlCategory);

  const [search, setSearch] =
    useState(urlSearch);

  const [sort, setSort] =
    useState("featured");

  useEffect(() => {
    const params =
      new URLSearchParams(
        location.search
      );

    setCategory(
      params.get("category") ||
        "All"
    );

    setSearch(
      params.get("search") ||
        ""
    );
  }, [location.search]);

  const categories = [
    "All",
    "Men",
    "Women",
    "Unisex",
  ];

  const filteredProducts =
    useMemo(() => {
      let result = [
        ...products,
      ];

      if (category !== "All") {
        result =
          result.filter(
            (product) =>
              product.category ===
              category
          );
      }

      if (search.trim()) {
        const value =
          search
            .trim()
            .toLowerCase();

        result =
          result.filter(
            (product) =>
              [
                product.name,
                product.category,
                product.type,
                product.description,
              ]
                .filter(Boolean)
                .some((field) =>
                  String(field)
                    .toLowerCase()
                    .includes(value)
                )
          );
      }

      if (sort === "price-low") {
        result.sort(
          (a, b) =>
            Number(a.price) -
            Number(b.price)
        );
      }

      if (sort === "price-high") {
        result.sort(
          (a, b) =>
            Number(b.price) -
            Number(a.price)
        );
      }

      if (sort === "name") {
        result.sort(
          (a, b) =>
            String(a.name).localeCompare(
              String(b.name)
            )
        );
      }

      if (sort === "featured") {
        result.sort(
          (a, b) =>
            Number(b.featured) -
            Number(a.featured)
        );
      }

      return result;
    }, [
      products,
      category,
      search,
      sort,
    ]);

  function chooseCategory(item) {
    setCategory(item);

    const params =
      new URLSearchParams(
        location.search
      );

    if (item === "All") {
      params.delete("category");
    } else {
      params.set(
        "category",
        item
      );
    }

    const query =
      params.toString();

    window.history.replaceState(
      {},
      "",
      query
        ? `/shop?${query}`
        : "/shop"
    );

    window.dispatchEvent(
      new PopStateEvent("popstate")
    );
  }

  return (
    <main className="section shop-page">

      <div className="shop-header">

        <div>

          <p className="eyebrow">
            EK ANDAAZ COLLECTION
          </p>

          <h1>
            Shop
          </h1>

          <p className="shop-result-count">
            {filteredProducts.length} products
          </p>

        </div>

        <select
          className="sort-select"
          value={sort}
          onChange={(event) =>
            setSort(
              event.target.value
            )
          }
        >
          <option value="featured">
            Featured
          </option>

          <option value="price-low">
            Price: Low to High
          </option>

          <option value="price-high">
            Price: High to Low
          </option>

          <option value="name">
            Name
          </option>
        </select>

      </div>

      <div className="filters">

        {categories.map(
          (item) => (
            <button
              type="button"
              key={item}
              className={`filter ${
                category === item
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                chooseCategory(item)
              }
            >
              {item}
            </button>
          )
        )}

      </div>

      <div className="shop-search">

        <input
          value={search}
          onChange={(event) =>
            setSearch(
              event.target.value
            )
          }
          placeholder="Search shirts, jackets, dresses..."
        />

        {search && (
          <button
            type="button"
            onClick={() =>
              setSearch("")
            }
          >
            Clear
          </button>
        )}

      </div>

      {loading ? (
        <Loading />
      ) : filteredProducts.length ? (
        <ProductGrid
          products={
            filteredProducts
          }
        />
      ) : (
        <div className="message">

          <h2>
            No products found
          </h2>

          <p>
            Try another category
            or search.
          </p>

          <button
            className="secondary-button"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
          >
            Show all products
          </button>

        </div>
      )}

    </main>
  );
}


/* =========================================================
   PRODUCT DETAILS
========================================================= */

function ProductDetails({
  products,
  loading,
  addToCart,
}) {
  const { slug } =
    useParams();

  const navigate =
    useNavigate();

  const decodedSlug =
    decodeURIComponent(
      slug || ""
    );

  const product =
    products.find(
      (item) =>
        String(item.slug) ===
          String(decodedSlug) ||
        String(item._id) ===
          String(decodedSlug) ||
        String(item.id) ===
          String(decodedSlug)
    );

  const [selectedSize, setSelectedSize] =
    useState("");

  const [selectedColor, setSelectedColor] =
    useState("");

  const [quantity, setQuantity] =
    useState(1);

  const [added, setAdded] =
    useState(false);

  useEffect(() => {
    if (!product) return;

    setSelectedSize(
      product.sizes?.[0] || ""
    );

    setSelectedColor(
      product.colors?.[0] || ""
    );

    setQuantity(1);
    setAdded(false);
  }, [
    product?._id,
    product?.id,
    product?.slug,
  ]);

  if (loading && !products.length) {
    return <LoadingPage />;
  }

  if (!product) {
    return (
      <main className="section">

        <div className="error-message">

          <span className="error-code">
            404
          </span>

          <p className="eyebrow">
            PRODUCT
          </p>

          <h2>
            Product not found
          </h2>

          <p>
            This product may have
            been removed or the URL
            is incorrect.
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            Back to Shop
          </Link>

        </div>

      </main>
    );
  }

  const stock =
    Number(product.stock ?? 99);

  function handleAddToCart() {
    addToCart(
      product,
      selectedSize,
      selectedColor,
      quantity
    );

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2500);
  }

  return (
    <main>

      <section className="product-details-page">

        <div className="product-detail-image">

          <img
            src={getImage(product)}
            alt={product.name}
          />

          {product.compareAtPrice &&
            Number(
              product.compareAtPrice
            ) >
              Number(
                product.price
              ) && (
              <span className="detail-sale">
                SALE
              </span>
            )}

        </div>

        <div className="product-detail-info">

          <p className="product-category">
            {product.category}
          </p>

          <h1>
            {product.name}
          </h1>

          <div className="detail-price">

            <strong>
              {formatPrice(
                product.price
              )}
            </strong>

            {product.compareAtPrice &&
              Number(
                product.compareAtPrice
              ) >
                Number(
                  product.price
                ) && (
                <del>
                  {formatPrice(
                    product.compareAtPrice
                  )}
                </del>
              )}

          </div>

          <p className="description">
            {product.description ||
              "A thoughtfully designed EK ANDAAZ essential made for everyday wear."}
          </p>

          {product.sizes?.length > 0 && (
            <div className="option">

              <div className="option-heading">

                <h4>
                  Size
                </h4>

                <span>
                  {selectedSize}
                </span>

              </div>

              <div className="option-buttons">

                {product.sizes.map(
                  (size) => (
                    <button
                      type="button"
                      key={size}
                      className={
                        selectedSize === size
                          ? "selected"
                          : ""
                      }
                      onClick={() =>
                        setSelectedSize(size)
                      }
                    >
                      {size}
                    </button>
                  )
                )}

              </div>

            </div>
          )}

          {product.colors?.length > 0 && (
            <div className="option">

              <div className="option-heading">

                <h4>
                  Color
                </h4>

                <span>
                  {selectedColor}
                </span>

              </div>

              <div className="option-buttons">

                {product.colors.map(
                  (color) => (
                    <button
                      type="button"
                      key={color}
                      className={
                        selectedColor === color
                          ? "selected"
                          : ""
                      }
                      onClick={() =>
                        setSelectedColor(color)
                      }
                    >
                      {color}
                    </button>
                  )
                )}

              </div>

            </div>
          )}

          <div className="option">

            <div className="option-heading">

              <h4>
                Quantity
              </h4>

              {stock > 0 && (
                <span>
                  {stock} available
                </span>
              )}

            </div>

            <div className="quantity">

              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    Math.max(
                      1,
                      quantity - 1
                    )
                  )
                }
              >
                −
              </button>

              <span>
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    Math.min(
                      stock || 99,
                      quantity + 1
                    )
                  )
                }
              >
                +
              </button>

            </div>

          </div>

          <button
            type="button"
            className="primary-button full add-cart-button"
            onClick={handleAddToCart}
            disabled={stock === 0}
          >
            {stock === 0
              ? "Out of Stock"
              : added
              ? "✓ Added to Cart"
              : "Add to Cart"}
          </button>

          {added && (
            <Link
              to="/cart"
              className="view-cart-after-add"
            >
              View Cart →
            </Link>
          )}

          <button
            type="button"
            className="continue-shopping"
            onClick={() =>
              navigate("/shop")
            }
          >
            ← Continue Shopping
          </button>

          <div className="product-trust">

            <div>
              <span>01</span>

              <div>
                <strong>
                  Free shipping
                </strong>

                <small>
                  On orders over ₹1,999
                </small>
              </div>
            </div>

            <div>
              <span>02</span>

              <div>
                <strong>
                  Easy returns
                </strong>

                <small>
                  Simple 7-day returns
                </small>
              </div>
            </div>

            <div>
              <span>03</span>

              <div>
                <strong>
                  Secure checkout
                </strong>

                <small>
                  Your details stay protected
                </small>
              </div>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   CART
========================================================= */

function CartPage({
  cart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
}) {
  const navigate =
    useNavigate();

  const subtotal =
    cart.reduce(
      (total, item) =>
        total +
        Number(item.price || 0) *
          Number(item.quantity || 0),
      0
    );

  const shipping =
    subtotal >= 1999 ||
    subtotal === 0
      ? 0
      : 99;

  const total =
    subtotal + shipping;

  if (!cart.length) {
    return (
      <main className="section">

        <div className="empty-cart">

          <span className="empty-cart-icon">
            +
          </span>

          <p className="eyebrow">
            YOUR BAG
          </p>

          <h1>
            Your cart is empty.
          </h1>

          <p>
            Discover something new
            for your wardrobe.
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            Start Shopping →
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="section cart-page">

      <div className="section-title">

        <div>

          <p className="eyebrow">
            YOUR BAG
          </p>

          <h2>
            Shopping Cart
          </h2>

        </div>

        <button
          type="button"
          className="clear-button"
          onClick={clearCart}
        >
          Clear cart
        </button>

      </div>

      <div className="cart-layout">

        <div className="cart-list">

          {cart.map(
            (item, index) => (
              <div
                className="cart-item"
                key={`${item.productId}-${item.size}-${item.color}-${index}`}
              >

                <img
                  src={
                    item.image ||
                    FALLBACK_IMAGE
                  }
                  alt={item.name}
                />

                <div className="cart-item-info">

                  <p className="product-category">
                    EK ANDAAZ
                  </p>

                  <h3>
                    {item.name}
                  </h3>

                  <p>
                    Size:{" "}
                    {item.size ||
                      "Standard"}
                  </p>

                  <p>
                    Color:{" "}
                    {item.color ||
                      "Standard"}
                  </p>

                  <strong>
                    {formatPrice(
                      item.price
                    )}
                  </strong>

                  <div className="cart-controls">

                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(
                          index,
                          -1
                        )
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(
                          index,
                          1
                        )
                      }
                    >
                      +
                    </button>

                    <button
                      type="button"
                      className="remove"
                      onClick={() =>
                        removeFromCart(
                          index
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

                <strong className="cart-item-total">
                  {formatPrice(
                    Number(item.price) *
                      Number(item.quantity)
                  )}
                </strong>

              </div>
            )
          )}

        </div>

        <aside className="summary">

          <p className="eyebrow">
            ORDER SUMMARY
          </p>

          <h2>
            Summary
          </h2>

          <div className="summary-line">

            <span>
              Subtotal
            </span>

            <strong>
              {formatPrice(
                subtotal
              )}
            </strong>

          </div>

          <div className="summary-line">

            <span>
              Shipping
            </span>

            <strong>
              {shipping === 0
                ? "FREE"
                : formatPrice(
                    shipping
                  )}
            </strong>

          </div>

          {subtotal > 0 &&
            subtotal < 1999 && (
            <div className="shipping-note">
              Add{" "}
              {formatPrice(
                1999 - subtotal
              )}{" "}
              more for free shipping.
            </div>
          )}

          <div className="total summary-line">

            <span>
              Total
            </span>

            <strong>
              {formatPrice(total)}
            </strong>

          </div>

          <button
            type="button"
            className="primary-button full"
            onClick={() =>
              navigate("/checkout")
            }
          >
            Checkout →
          </button>

          <Link
            to="/shop"
            className="continue-shopping"
          >
            Continue Shopping
          </Link>

        </aside>

      </div>

    </main>
  );
}


/* =========================================================
   CHECKOUT
========================================================= */

function Checkout({
  cart,
  clearCart,
}) {
  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      fullName: "",
      address: "",
      city: "",
      postalCode: "",
      country: "India",
    });

  const [submitting, setSubmitting] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [error, setError] =
    useState("");

  const subtotal =
    cart.reduce(
      (sum, item) =>
        sum +
        Number(item.price) *
          Number(item.quantity),
      0
    );

  const shipping =
    subtotal >= 1999 ? 0 : 99;

  const total =
    subtotal + shipping;

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]:
        event.target.value,
    });
  }

  async function submitOrder(
    event
  ) {
    event.preventDefault();

    if (!cart.length) {
      setError(
        "Your cart is empty."
      );
      return;
    }

    const token =
      localStorage.getItem(
        "EK ANDAAZ_token"
      );

    if (!token) {
      setError(
        "Please login before placing an order."
      );

      setTimeout(() => {
        navigate("/login");
      }, 700);

      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response =
        await fetch(
          `${API_BASE}/orders`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify({
              items: cart.map(
                (item) => ({
                  product:
                    item.productId,
                  name: item.name,
                  image: item.image,
                  price: item.price,
                  size: item.size,
                  color: item.color,
                  quantity:
                    item.quantity,
                })
              ),

              shippingAddress:
                form,

              subtotal,

              shipping,

              total,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to place order."
        );
      }

      clearCart();
      setSuccess(true);

    } catch (err) {
      setError(
        err.message ||
          "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <main className="section">

        <div className="order-success">

          <div className="success-icon">
            ✓
          </div>

          <p className="eyebrow">
            ORDER CONFIRMED
          </p>

          <h1>
            Thank you for shopping
            with EK ANDAAZ.
          </h1>

          <p>
            Your order has been
            successfully placed.
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            Continue Shopping →
          </Link>

        </div>

      </main>
    );
  }

  if (!cart.length) {
    return (
      <main className="section">

        <div className="empty-cart">

          <h1>
            Your cart is empty.
          </h1>

          <Link
            to="/shop"
            className="primary-button"
          >
            Shop Now
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="section">

      <div className="checkout">

        <div className="checkout-heading">

          <p className="eyebrow">
            CHECKOUT
          </p>

          <h1>
            Shipping Details
          </h1>

          <p>
            Complete your details
            to place your order.
          </p>

        </div>

        <div className="checkout-total">

          <span>
            Total
          </span>

          <strong>
            {formatPrice(total)}
          </strong>

        </div>

        {error && (
          <div className="checkout-error">
            {error}
          </div>
        )}

        <form
          onSubmit={submitOrder}
        >

          <label>
            Full Name

            <input
              name="fullName"
              value={form.fullName}
              onChange={updateField}
              required
              placeholder="Your full name"
            />
          </label>

          <label>
            Address

            <input
              name="address"
              value={form.address}
              onChange={updateField}
              required
              placeholder="House / street / area"
            />
          </label>

          <div className="form-two">

            <label>
              City

              <input
                name="city"
                value={form.city}
                onChange={updateField}
                required
                placeholder="City"
              />
            </label>

            <label>
              Postal Code

              <input
                name="postalCode"
                value={form.postalCode}
                onChange={updateField}
                required
                placeholder="Postal code"
              />
            </label>

          </div>

          <label>
            Country

            <input
              name="country"
              value={form.country}
              onChange={updateField}
              required
            />
          </label>

          <button
            type="submit"
            className="primary-button full"
            disabled={submitting}
          >
            {submitting
              ? "Placing Order..."
              : `Place Order · ${formatPrice(
                  total
                )}`}
          </button>

        </form>

      </div>

    </main>
  );
}


/* =========================================================
   ABOUT
========================================================= */

function About() {
  const processSteps = [
    {
      number: "01",
      title: "Choose",
      text:
        "We select fabrics for comfort, feel and everyday performance.",
    },
    {
      number: "02",
      title: "Design",
      text:
        "Clean silhouettes are developed around real-life movement.",
    },
    {
      number: "03",
      title: "Make",
      text:
        "Each detail is considered before the garment reaches production.",
    },
    {
      number: "04",
      title: "Wear",
      text:
        "The final goal is simple: clothing you want to wear again.",
    },
  ];

  return (
    <main className="about-page">

      <section className="about-hero">

        <div className="about-hero-copy">

          <p className="eyebrow">
            ABOUT EK ANDAAZ
          </p>

          <h1>
            Simple ideas.
            <br />
            <em>Better clothes.</em>
          </h1>

          <p className="about-lead">
            EK ANDAAZ started with a simple
            thought: getting dressed
            should not be complicated.
          </p>

        </div>

        <div className="about-hero-image">

          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85"
            alt="Clothing design and production"
          />

          <span>
            EK ANDAAZ / EST. 2026
          </span>

        </div>

      </section>

      <section className="about-story">

        <div className="about-story-label">

          <p className="eyebrow">
            OUR STORY
          </p>

          <span>
            01 / 04
          </span>

        </div>

        <div className="about-story-copy">

          <h2>
            Clothes made for
            <br />
            <em>real life.</em>
          </h2>

          <p>
            We focus on comfortable
            fabrics, clean silhouettes
            and versatile colours so
            every piece can become part
            of your everyday wardrobe.
          </p>

          <p>
            The idea is simple: create
            clothing that feels good,
            looks considered and earns
            its place in your wardrobe.
          </p>

          <Link
            to="/shop"
            className="text-link"
          >
            Explore the collection →
          </Link>

        </div>

      </section>

      <section className="making-section">

        <div className="making-heading">

          <div>

            <p className="eyebrow">
              BEHIND THE CLOTHES
            </p>

            <h2>
              Made with{" "}
              <span>care.</span>
            </h2>

          </div>

          <p>
            Every EK ANDAAZ piece follows
            a simple process focused on
            making clothing people
            genuinely want to wear.
          </p>

        </div>

        <div className="making-process">

          {processSteps.map(
            (step) => (
              <div
                className="process-step"
                key={step.number}
              >

                <div className="process-number">
                  {step.number}
                </div>

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.text}
                </p>

              </div>
            )
          )}

        </div>

        <div className="making-video">

          <video
            autoPlay
            muted
            loop
            playsInline
            controls
            poster="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1600&q=85"
          >

            <source
              src="/videos/clothing-making.mp4"
              type="video/mp4"
            />

            Your browser does not
            support the video tag.

          </video>

          <div className="video-overlay">

            <span>
              EK ANDAAZ
            </span>

            <strong>
              MADE WITH CARE
            </strong>

          </div>

        </div>

      </section>

      <section className="why-section">

        <div className="why-header">

          <div>

            <p className="eyebrow">
              WHY EK ANDAAZ
            </p>

            <span className="why-index">
              02 / 04
            </span>

          </div>

          <h2>
            Less noise.
            <br />
            <em>
              More substance.
            </em>
          </h2>

        </div>

        <p className="why-intro">
          We keep the philosophy simple:
          focus on the garment, not the
          hype.
        </p>

        <div className="why-grid">

          <WhyCard
            number="01"
            title="Quality First"
            text="We focus on fabrics, construction and finishing that feel good from the first wear and continue to look better over time."
          />

          <WhyCard
            number="02"
            title="Designed for Everyday"
            text="Our silhouettes are modern without being complicated. Easy pieces that work for workdays, weekends and everything in between."
          />

          <WhyCard
            number="03"
            title="Timeless Style"
            text="We choose versatile colours and clean designs instead of chasing trends that disappear after one season."
          />

          <WhyCard
            number="04"
            title="Made to Feel Good"
            text="Comfort is part of our design process. Every detail is considered around how the garment feels when worn."
          />

        </div>

      </section>

      <section className="about-stats">

        <div className="stat">
          <strong>20+</strong>
          <span>CURATED STYLES</span>
        </div>

        <div className="stat">
          <strong>4</strong>
          <span>CORE CATEGORIES</span>
        </div>

        <div className="stat">
          <strong>100%</strong>
          <span>EVERYDAY FOCUS</span>
        </div>

        <div className="stat">
          <strong>01</strong>
          <span>SIMPLE PHILOSOPHY</span>
        </div>

      </section>

      <section className="about-cta">

        <div>

          <p className="eyebrow">
            FIND YOUR EVERYDAY
          </p>

          <h2>
            Your wardrobe
            <br />
            starts here.
          </h2>

        </div>

        <Link
          to="/shop"
          className="about-cta-button"
        >
          Shop EK ANDAAZ →
        </Link>

      </section>

    </main>
  );
}


/* =========================================================
   WHY CARD
========================================================= */

function WhyCard({
  number,
  title,
  text,
}) {
  return (
    <article className="why-card">

      <span className="why-number">
        {number}
      </span>

      <div>

        <h3>
          {title}
        </h3>

        <p>
          {text}
        </p>

      </div>

    </article>
  );
}


/* =========================================================
   AUTH
========================================================= */

function AuthPage({
  type,
}) {
  const navigate =
    useNavigate();

  const isLogin =
    type === "login";

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]:
        event.target.value,
    });
  }

  async function submit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const endpoint =
        isLogin
          ? "/auth/login"
          : "/auth/register";

      const response =
        await fetch(
          `${API_BASE}${endpoint}`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify(form),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Authentication failed."
        );
      }

      const token =
        data.token ||
        data.accessToken;

      if (token) {
        localStorage.setItem(
          "EK ANDAAZ_token",
          token
        );
      }

      navigate("/");

    } catch (err) {
      setError(
        err.message ||
          "Authentication failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="section auth-section">

      <div className="auth-page">

        <img
          src={logo}
          alt="EK ANDAAZ"
          className="auth-logo"
        />

        <p className="eyebrow">
          EK ANDAAZ ACCOUNT
        </p>

        <h1>
          {isLogin
            ? "Welcome back."
            : "Create your account."}
        </h1>

        <p className="auth-intro">
          {isLogin
            ? "Sign in to continue."
            : "Join EK ANDAAZ and make everyday dressing simpler."}
        </p>

        {error && (
          <div className="checkout-error">
            {error}
          </div>
        )}

        <form onSubmit={submit}>

          {!isLogin && (
            <label>
              Name

              <input
                name="name"
                value={form.name}
                onChange={updateField}
                required
                placeholder="Your name"
              />
            </label>
          )}

          <label>
            Email

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              required
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={updateField}
              required
              minLength="6"
              placeholder="Minimum 6 characters"
            />
          </label>

          <button
            type="submit"
            className="primary-button full"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Create Account"}
          </button>

        </form>

        <p className="auth-switch">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          {" "}

          <Link
            to={
              isLogin
                ? "/register"
                : "/login"
            }
          >
            {isLogin
              ? "Create one"
              : "Login"}
          </Link>

        </p>

      </div>

    </main>
  );
}


/* =========================================================
   NOT FOUND
========================================================= */

function NotFound() {
  return (
    <main className="section">

      <div className="error-message">

        <span className="error-code">
          404
        </span>

        <p className="eyebrow">
          PAGE NOT FOUND
        </p>

        <h2>
          We couldn't find that page.
        </h2>

        <p>
          The page you're looking
          for doesn't exist.
        </p>

        <Link
          to="/"
          className="primary-button"
        >
          Back Home
        </Link>

      </div>

    </main>
  );
}


/* =========================================================
   LOADING
========================================================= */

function Loading() {
  return (
    <div className="loading-grid">

      {Array.from({
        length: 8,
      }).map((_, index) => (
        <div
          className="skeleton-card"
          key={index}
        >
          <div className="skeleton-image" />
          <div className="skeleton-line" />
          <div className="skeleton-small" />
        </div>
      ))}

    </div>
  );
}


function LoadingPage() {
  return (
    <main className="section">
      <Loading />
    </main>
  );
}


/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">

        <Link
          to="/"
          className="footer-logo"
        >
          <img
            src={logo}
            alt="EK ANDAAZ"
            className="footer-logo-image"
          />
        </Link>

        <p>
          Modern everyday clothing
          designed around comfort,
          confidence and style.
        </p>

      </div>

      <div className="footer-column">

        <h4>
          SHOP
        </h4>

        <Link to="/shop">
          All Products
        </Link>

        <Link to="/shop?category=Men">
          Men
        </Link>

        <Link to="/shop?category=Women">
          Women
        </Link>

        <Link to="/shop?category=Unisex">
          Unisex
        </Link>

      </div>

      <div className="footer-column">

        <h4>
          COMPANY
        </h4>

        <Link to="/about">
          About Us
        </Link>

        <Link to="/cart">
          Cart
        </Link>

        <Link to="/login">
          Account
        </Link>

      </div>

      <div className="footer-bottom">

        <span>
          © 2026 EK ANDAAZ
        </span>

        <span>
          EVERYDAY CLOTHING.
          MADE SIMPLE.
        </span>

      </div>

    </footer>
  );
}