
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="tag">YOUR JOURNEY, OUR PRIORITY</span>

          <h1>
            Travel More.<br />
            Worry <span>Less.</span>
          </h1>

          <p>
            Discover comfortable journeys, affordable fares,
            and easy bus booking — all in one place.
          </p>

          <Link to="/search" className="search-btn">
            Explore Buses →
          </Link>
        </div>

        <div className="hero-card">
          <div className="bus-icon">🚌</div>
          <h2>Your Journey Starts Here</h2>
          <p>Safe • Simple • Comfortable</p>
          <div className="route-line">
            <span>Chennai</span>
            <span>✈</span>
            <span>Bangalore</span>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose BusGo?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span>🎫</span>
            <h3>Easy Booking</h3>
            <p>Book your bus tickets in just a few clicks.</p>
          </div>

          <div className="feature-card">
            <span>🛡️</span>
            <h3>Safe Journey</h3>
            <p>Enjoy a reliable and comfortable travel experience.</p>
          </div>

          <div className="feature-card">
            <span>💰</span>
            <h3>Affordable Prices</h3>
            <p>Find suitable journeys at great prices.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
