
import "./searchbuses.css";

function SearchBuses() {
  return (
    <div className="search-page">
      <div className="search-container">
        <span className="search-tag">PLAN YOUR JOURNEY</span>

        <h1>Find Your <span>Bus</span></h1>
        <p>Search and book your comfortable journey with BusGo.</p>

        <form className="bus-search-form">
          <div className="search-field">
            <label>From</label>
            <input
              type="text"
              placeholder="Enter departure city"
              required
            />
          </div>

          <div className="search-field">
            <label>To</label>
            <input
              type="text"
              placeholder="Enter destination city"
              required
            />
          </div>

          <div className="search-field">
            <label>Travel Date</label>
            <input type="date" required />
          </div>

          <button type="submit">Search Buses →</button>
        </form>
      </div>
    </div>
  );
}

export default SearchBuses;
