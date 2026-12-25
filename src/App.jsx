
import './App.css'

function App() {
  return (
    <div className="website">

      <nav className="navbar">
        <div className="logo">
          My<span>Local</span>Guide
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#restaurants">Restaurants</a>
          <a href="#about">About</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="welcome">DISCOVER YOUR NEXT ADVENTURE</p>

          <h1>
            Explore Beautiful
            <span>Places Around You</span>
          </h1>

          <p className="description">
            Discover amazing destinations, beautiful nature,
            historical places and wonderful restaurants.
            Your journey starts here!
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search for a place..."
            />
            <button>Search</button>
          </div>

          <p className="small-text">
            Find your favorite place and start exploring!
          </p>
        </div>
      </section>

      <section className="destinations" id="destinations">
        <p className="section-label">EXPLORE THE WORLD</p>
        <h2>Popular Destinations</h2>
        <p>Discover beautiful places and unforgettable views.</p>

        <div className="destination-cards">

          <div className="destination-card">
            <div className="place-image nature"></div>
            <h3>Nature & Mountains</h3>
            <p>Explore beautiful landscapes and green mountains.</p>
          </div>

          <div className="destination-card">
            <div className="place-image history"></div>
            <h3>Historical Places</h3>
            <p>Discover history and amazing ancient sites.</p>
          </div>

          <div className="destination-card">
            <div className="place-image beach"></div>
            <h3>Beaches</h3>
            <p>Enjoy beautiful beaches and relaxing views.</p>
          </div>

        </div>
      </section>

      <section className="restaurants-section" id="restaurants">
        <h2>Discover Restaurants</h2>
        <p>Find great places to eat during your journey.</p>
      </section>

      <footer id="about">
        <h3>My Local Guide</h3>
        <p>Your guide to discovering amazing places.</p>
        <p>© 2026 My Local Guide. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
