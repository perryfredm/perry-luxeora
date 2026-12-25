import React from "react";
import NewHome from "./Home";
import Categories from "./Categories.jsx";
import { createRoot } from "react-dom/client";
import {
  ShoppingBag,
  Heart,
  UserRound,
  Home,
  Grid2X2,
  Search,
  Bell,
  Crown,
  ArrowRight,
  Star
} from "lucide-react";
import "./style.css";

function App() {
  return (
    <div className="app">
      <div className="announcement">
        ✨ Welcome to Perry Luxeora — Nationwide Delivery Available
      </div>

      <header className="header">
        <div className="brand">
          <Crown size={30} />
          <div>
            <h1>Perry Luxeora</h1>
            <p>SHOP LUXE. GIFT LOVE. LIVE HAPPY.</p>
          </div>
        </div>

        <div className="header-actions">
          <Search />
          <Bell />
          <ShoppingBag />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span>THE ART OF GIFTING</span>
            <h2>Make Every Moment Special.</h2>
            <p>
              Discover beautiful gifts, lovely surprises
              and everyday luxuries.
            </p>
            <button>Shop Collection <ArrowRight size={17} /></button>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span>EXPLORE OUR STORE</span>
              <h2>Shop by Category</h2>
            </div>
            <a href="#">View all</a>
          </div>

          <div className="categories">
            {["Teddy Bears", "Flowers", "Gift Sets", "Jewellery",
              "Soft Toys", "Watches", "Shoes", "Gadgets"].map(item => (
              <div className="category" key={item}>
                <div className="category-icon">✦</div>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span>HANDPICKED FOR YOU</span>
              <h2>Featured Collection</h2>
            </div>
            <a href="#">View all</a>
          </div>

          <div className="empty-products">
            <ShoppingBag size={34} />
            <h3>Something beautiful is coming.</h3>
            <p>Our first collection will appear here.</p>
          </div>
        </section>
      </main>

      <nav className="bottom-nav">
        <div className="active"><Home /><span>Home</span></div>
        <div><Grid2X2 /><span>Categories</span></div>
        <div><Heart /><span>Favourites</span></div>
        <div><ShoppingBag /><span>Cart</span></div>
        <div><UserRound /><span>Account</span></div>
      </nav>
    </div>
  );
}

const isCategoriesPage = new URLSearchParams(window.location.search).get("page") === "categories";

createRoot(document.getElementById("root")).render(isCategoriesPage ? <Categories /> : <NewHome />);