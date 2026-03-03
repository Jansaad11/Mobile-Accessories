import React from "react";
import { useNavigate } from "react-router-dom";

// Image paths
const images = {
  slider: [
    "/assets/hand-drawn-electronics-store-facebook-template_23-2151138109.jpg",
    "/assets/new-smartphone-social-media-cover-design-template_47987-25433.avif",
    "/assets/electronics-store-landing-page-template_52683-155975.avif",
  ],
  categories: [
    "/assets/apple-iphone-16-hero.avif",
    "/assets/Samsung-Galaxy-S24-Family-5 (1).jpg",
    "/assets/oneplus-11.avif",
    "/assets/smartphone-mockup-background-free-photo.jpg",
  ],
  products: [
    "/assets/home/images (1).jpeg",
    "/assets/home/Samsung-Galaxy-S22.jpg",
    "/assets/home/Samsung-Galaxy-S24-Qmart-5.jpg",
    "/assets/home/images (4).jpeg",
    "/assets/home/white-rotated-apple-iphone-x-with-ios-11-lockscreen-front-side-and-M3RP96.jpg",
    "/assets/home/iphone-13-price.jpg",
    "/assets/home/Apple-iPhone-14-Plus-price.png",
    "/assets/home/images (4).jpeg",
    "/assets/home/Oneplus-9-Price-3.png",
    "/assets/home/OnePlus-Nord-2-price.png",
    "/assets/home/oneplus-n100-price.png",
    "/assets/home/titan_black-myshop-pk-5.jpg",
    "/assets/home/31i05yZcs8L.jpg",
    "/assets/home/images (5).jpeg",
    "/assets/home/559609750-400x300.jpeg",
    "/assets/home/lg_6qT9lxwjF3nYBKy7eeaJMQaURXI4I74I2Ir6JQfW.jpg",
    "/assets/home/21Qxiy9FHUL._UF1000,1000_QL80_.jpg",
    "/assets/home/images (6).jpeg",
    "/assets/home/ee_1464165455-500x500.jpg",
    "/assets/home/images (8).jpeg",
  ],
};

const categories = ["iPhone", "Samsung", "OnePlus", "Accessories"];
const products = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  name: `Mobile Phone ${index + 1}`,
  price: Number((Math.random() * 100 + 150).toFixed(2)), // 💰 convert to number
}));

function HomeSlider() {
  return (
    <div id="homeCarousel" className="carousel slide mb-5" data-bs-ride="carousel" data-bs-interval="3000">
      <div className="carousel-inner">
        {images.slider.map((src, idx) => (
          <div key={idx} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
            <img src={src} className="d-block w-100 sparkle-border" alt={`Slide ${idx + 1}`} style={{ height: "400px", objectFit: "cover" }} />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
              <h5>Featured Device {idx + 1}</h5>
              <p>Discover the latest in smartphone technology</p>
            </div>
          </div>
        ))}
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

function CategoryCard({ category, index }) {
  return (
    <div className="col-6 col-md-3 mb-4 animate-fadeInUp">
      <div className="card h-100 futuristic-card tilt">
        <img src={images.categories[index]} className="card-img-top sparkle-border" alt={category} style={{ height: "200px", objectFit: "contain" }} />
        <div className="card-body text-center">
          <h5 className="card-title">{category}</h5>
          <button className="btn btn-gradient btn-sm">View</button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
        image: images.products[product.id - 1],
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart 🛒`);
    navigate("/cart"); // ✅ redirect to cart automatically
  };

  return (
    <div className="col-6 col-md-4 col-lg-3 animate-fadeInUp">
      <div className="card h-100 futuristic-card tilt">
        <img src={images.products[product.id - 1]} className="card-img-top sparkle-border" alt={product.name} style={{ height: "200px", objectFit: "contain" }} />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">{product.name}</h6>
          <p className="card-text text-primary fw-bold">${product.price}</p>
          <button className="btn btn-sm btn-gradient mt-auto" onClick={handleAddToCart}>
            <i className="bi bi-cart-plus me-2"></i>Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function BottomPromo() {
  return (
    <div className="bg-dark text-white text-center py-5 animate-fadeIn">
      <h2 className="mb-3 rainbow-text">Discover the Latest in Mobile Tech</h2>
      <p className="mb-4">Smartphones, accessories, and exclusive offers</p>
      <button className="btn btn-glow">Browse All</button>
    </div>
  );
}

function Home() {
  return (
    <>
      <div className="container-fluid px-0 animate-fadeIn">
        <HomeSlider />

        <div className="container py-5">
          <h2 className="text-center mb-4 rainbow-text animate-slideUp">Shop by Category</h2>
          <div className="row text-center">
            {categories.map((cat, i) => (
              <CategoryCard key={cat} category={cat} index={i} />
            ))}
          </div>
        </div>

        <div className="container pb-5">
          <h2 className="text-center mb-4 rainbow-text animate-slideUp">Featured Mobiles</h2>
          <div className="row g-4">
            {products.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>

        <BottomPromo />
      </div>
    </>
  );
}

export default Home;
