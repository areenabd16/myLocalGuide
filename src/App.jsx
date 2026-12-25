
import { useState } from 'react'
import './App.css'

const places = [
  {
    id: 1,
    name: 'Dead Sea',
    location: 'Southern Israel',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
    description: 'Discover breathtaking landscapes and the unique beauty of the Dead Sea.',
  },
  {
    id: 2,
    name: 'Masada',
    location: 'Dead Sea Region',
    category: 'History',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    description: 'Explore ancient history and enjoy spectacular mountain views.',
  },
  {
    id: 3,
    name: 'Old Jaffa',
    location: 'Tel Aviv',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
    description: 'Walk through beautiful old streets and discover local culture.',
  },
  {
    id: 4,
    name: 'Caesarea',
    location: 'Northern Israel',
    category: 'History',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800',
    description: 'Discover historic architecture beside the Mediterranean Sea.',
  },
  {
    id: 5,
    name: 'Ein Gedi',
    location: 'Dead Sea',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
    description: 'Enjoy beautiful nature, waterfalls and amazing scenery.',
  },
  {
    id: 6,
    name: 'Jerusalem',
    location: 'Jerusalem',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1548858806-9f9e7d8c6e3e?w=800',
    description: 'Experience the history and culture of a remarkable city.',
  },
]

const categories = ['All', 'Nature', 'History', 'Culture']

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filteredPlaces = places.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.location.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || place.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="app">

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">⌖</span>
          My<span className="gold">Local</span>Guide
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#restaurants">Restaurants</a>
          <a href="#about">About</a>
        </nav>

        <a href="#destinations" className="nav-button">
          Explore Now →
        </a>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-label">
            DISCOVER AMAZING PLACES
          </span>

          <h1>
            Find Your Next
            <span> Adventure.</span>
          </h1>

          <p>
            Explore beautiful destinations, discover hidden
            places and experience unforgettable moments.
          </p>

          <a href="#destinations" className="hero-button">
            Explore Destinations <span>→</span>
          </a>
        </div>

        <div className="hero-bottom">
          <div>⌁ &nbsp; Stunning Destinations</div>
          <div>◎ &nbsp; Unforgettable Experiences</div>
          <div>♡ &nbsp; Create Memories</div>
        </div>
      </section>

      {/* Destinations */}
      <section className="destinations" id="destinations">

        <div className="section-heading">
          <span className="section-label">EXPLORE ISRAEL</span>
          <h2>Popular Destinations</h2>
          <p>
            Find amazing places and discover something new.
          </p>
        </div>

        <div className="search-container">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search places or cities..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'selected' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="places-grid">
          {filteredPlaces.map((place) => (
            <article className="place-card" key={place.id}>

              <div className="place-image">
                <img src={place.image} alt={place.name} />
                <span className="place-tag">
                  {place.category}
                </span>
              </div>

              <div className="place-content">
                <span className="place-location">
                  📍 {place.location}
                </span>

                <h3>{place.name}</h3>

                <p>{place.description}</p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ', Israel')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Discover More →
                </a>
              </div>

            </article>
          ))}
        </div>

        {filteredPlaces.length === 0 && (
          <div className="empty-message">
            No destinations found. Try another search.
          </div>
        )}

      </section>

      {/* Restaurants */}
      <section className="restaurants" id="restaurants">
        <div>
          <span className="section-label">TASTE THE EXPERIENCE</span>
          <h2>Discover Local Restaurants</h2>
          <p>
            Find local food, beautiful cafes and unforgettable
            dining experiences.
          </p>
          <a
            href="https://www.google.com/maps/search/restaurants+in+Israel"
            target="_blank"
            rel="noreferrer"
            className="dark-button"
          >
            Find Restaurants →
          </a>
        </div>
        <div className="restaurant-photo"></div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <span className="section-label">ABOUT US</span>
        <h2>Your Journey Starts Here</h2>
        <p>
          My Local Guide helps you discover amazing places,
          explore new destinations and create unforgettable memories.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          My<span className="gold">Local</span>Guide
        </a>
        <p>Discover places. Create memories.</p>
        <p>© 2026 My Local Guide. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
