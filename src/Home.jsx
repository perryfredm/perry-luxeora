import React, { useState, useEffect } from "react";
import "./Home.css";
import {
  Search,
  ShoppingBag,
  Heart,
  Bell,
  Crown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Sparkles,
  Home as HomeIcon,
  Grid2X2,
  ShoppingCart,
  UserRound
} from "lucide-react";

const categories = [
  "Teddy Bears",
  "Flowers",
  "Gift Sets",
  "Jewellery",
  "Soft Toys",
  "Caps",
  "Shirts",
  "Dresses",
  "Shoes",
  "Slippers",
  "Phones",
  "Watches",
  "Computers",
  "Other Gadgets"
];

const promotions = [
  {
    title: "Make Every Moment Special",
    subtitle: "Beautiful gifts for unforgettable memories.",
    button: "Explore Gifts",
    icon: "🎁"
  },
  {
    title: "A Little Luxury Goes a Long Way",
    subtitle: "Discover something special for someone special.",
    button: "Discover More",
    icon: "💝"
  },
  {
    title: "Love Deserves Beautiful Gifts",
    subtitle: "Thoughtful surprises, delivered nationwide.",
    button: "Shop Collection",
    icon: "🧸"
  }
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % promotions.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setSlide((current) => (current + 1) % promotions.length);
  };

  const previousSlide = () => {
    setSlide((current) =>
      (current - 1 + promotions.length) % promotions.length
    );
  };

  const promotion = promotions[slide];

  return (
    <div className="home-page">

      <div className="announcement-bar">
        ✨ Welcome to Perry Luxeora — Nationwide Delivery Available ✨
      </div>

      <header className="home-header">
        <div className="brand-logo">
          <Crown size={25} />
          <h1>Perry Luxeora</h1>
          <span>Shop Luxe. Gift Love. Live Happy.</span>
        </div>

        <div className="header-actions">
          <button aria-label="Search"><Search /></button>
          <button aria-label="Notifications"><Bell /></button>
          <button aria-label="Shopping bag"><ShoppingBag /></button>
        </div>
      </header>

      <main>

        <section className="promotion-section">
          <button
            className="carousel-arrow left"
            onClick={previousSlide}
            aria-label="Previous promotion"
          >
            <ChevronLeft />
          </button>

          <div className="promotion-content" key={slide}>
            <div className="promotion-icon">{promotion.icon}</div>

            <span className="promotion-label">
              PERRY LUXEORA COLLECTION
            </span>

            <h2>{promotion.title}</h2>

            <p>{promotion.subtitle}</p>

            <button className="shop-button">
              {promotion.button}
              <ArrowRight size={17} />
            </button>
          </div>

          <button
            className="carousel-arrow right"
            onClick={nextSlide}
            aria-label="Next promotion"
          >
            <ChevronRight />
          </button>

          <div className="carousel-dots">
            {promotions.map((item, index) => (
              <button
                key={index}
                className={slide === index ? "active" : ""}
                onClick={() => setSlide(index)}
                aria-label={`Go to promotion ${index + 1}`}
              />
            ))}
          </div>
        </section>

        <section className="category-section">
          <div className="section-heading">
            <div>
              <span>EXPLORE</span>
              <h2>Shop by Category</h2>
            </div>
            <ArrowRight />
          </div>

          <div className="category-scroller">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-item selected"
                    : "category-item"
                }
                onClick={() => setActiveCategory(category)}
              >
                <span className="category-icon">
                  {category === "Teddy Bears" ? "🧸" :
                   category === "Flowers" ? "💐" :
                   category === "Gift Sets" ? "🎁" :
                   category === "Jewellery" ? "💍" :
                   category === "Soft Toys" ? "🐻" :
                   category === "Caps" ? "🧢" :
                   category === "Shirts" ? "👕" :
                   category === "Dresses" ? "👗" :
                   category === "Shoes" ? "👟" :
                   category === "Slippers" ? "🩴" :
                   category === "Phones" ? "📱" :
                   category === "Watches" ? "⌚" :
                   category === "Computers" ? "💻" : "🎧"}
                </span>
                <span>{category}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="collection-section">
          <div className="section-heading">
            <div>
              <span>HANDPICKED FOR YOU</span>
              <h2>Featured Collection</h2>
            </div>
            <button>View All <ArrowRight size={16} /></button>
          </div>

          <div className="empty-products">
            <Gift size={35} />
            <h3>Something Beautiful Is Coming</h3>
            <p>
              Our featured products will appear here once they are
              added through the Perry Luxeora admin dashboard.
            </p>
          </div>
        </section>

        <section className="collection-section">
          <div className="section-heading">
            <div>
              <span>OUR CUSTOMERS LOVE</span>
              <h2>Best Sellers</h2>
            </div>
            <ArrowRight />
          </div>

          <div className="empty-products">
            <Sparkles size={32} />
            <p>Our best-selling products will appear here.</p>
          </div>
        </section>

        <section className="collection-section">
          <div className="section-heading">
            <div>
              <span>FRESH ARRIVALS</span>
              <h2>New Arrivals</h2>
            </div>
            <ArrowRight />
          </div>

          <div className="empty-products">
            <Sparkles size={32} />
            <p>Discover our newest arrivals soon.</p>
          </div>
        </section>

        <section className="collection-section">
          <div className="section-heading">
            <div>
              <span>DON'T MISS OUT</span>
              <h2>Special Offers</h2>
            </div>
            <ArrowRight />
          </div>

          <div className="empty-products">
            <Gift size={32} />
            <p>Exciting offers will appear here.</p>
          </div>
        </section>

      </main>

      <footer className="home-footer">
        <Crown size={23} />
        <h2>Perry Luxeora</h2>
        <p>Shop Luxe. Gift Love. Live Happy.</p>
        <small>© Perry Luxeora. All rights reserved.</small>
      </footer>
      <nav className="bottom-nav">
        <button onClick={() => window.location.href = "/"}>
          <HomeIcon size={21} />
          <span>Home</span>
        </button>

        <button onClick={() => window.location.href = "/?page=categories"}>
          <Grid2X2 size={21} />
          <span>Categories</span>
        </button>

        <button>
          <Heart size={21} />
          <span>Favourites</span>
        </button>

        <button>
          <ShoppingCart size={21} />
          <span>Cart</span>
        </button>

        <button>
          <UserRound size={21} />
          <span>Account</span>
        </button>
      </nav>
    </div>
  );
}