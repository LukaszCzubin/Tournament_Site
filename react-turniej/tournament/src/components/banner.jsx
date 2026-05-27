import { useEffect, useState, useRef } from "react";
import "./Banner.css";

const banners = [
  {
    id: 1,
    title: "Warhammer Grand Championship",
    badge: "Space Marine Arena",
    description:
      "Command your legions and conquer the stars. Face the galaxy's finest strategists in the ultimate battle for glory and legendary rewards.",
    image: "https://gaming-cdn.com/images/news/articles/12401/cover/1000x563/warhammer-40-000-space-marine-2-ya-cuenta-con-soporte-oficial-para-mods-cover6821c733b7269.jpg",
    logo: "https://imgs.search.brave.com/ZY9Qvq9j1JXwcxtfzXGbEFH_WhFzaUM9ERTjdbBRN8A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly92ZWN0/b3JzZWVrLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMy8w/OS9XYXJoYW1tZXIt/TG9nby1WZWN0b3Iu/c3ZnLS5wbmc",
    theme: {
      "--game-accent": "#f59e0b",
      "--game-accent-dark": "#d97706",
      "--game-accent-alpha": "rgba(245, 158, 11, 0.15)",
      "--game-accent-glow": "rgba(245, 158, 11, 0.45)",
    },
  },
  {
    id: 2,
    title: "Pokémon Masters Cup",
    badge: "Kanto Tournament",
    description:
      "Unleash your team's ultimate potential. Battle elite trainers from across the world and write your name in the Hall of Fame.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=2070&auto=format&fit=crop",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/98/International_Pok%C3%A9mon_logo.svg",
    theme: {
      "--game-accent": "#3b82f6",
      "--game-accent-dark": "#1d4ed8",
      "--game-accent-alpha": "rgba(59, 130, 246, 0.15)",
      "--game-accent-glow": "rgba(59, 130, 246, 0.45)",
    },
  },
  {
    id: 3,
    title: "Magic: Planeswalker Clash",
    badge: "Mythic Arena",
    description:
      "Harness the mana, cast legendary spells, and outsmart your opponents in a grand deck-building duel of wits and magic.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2184&auto=format&fit=crop",
    logo: "https://imgs.search.brave.com/jv9R58hN-rcZj64YNoHhZH4GKHpkLPaCzqh346Mw7IU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bmljZXBuZy5jb20v/cG5nL2Z1bGwvMjct/MjczMTY0X2ZpbGUt/bWFnaWN0aGVnYXRo/ZXJpbmctbG9nby1z/dmctbWFnaWMtdGhl/LWdhdGhlcmluZy1s/b2dvLnBuZw",
    theme: {
      "--game-accent": "#a855f7",
      "--game-accent-dark": "#898bfb",
      "--game-accent-alpha": "rgba(168, 85, 247, 0.15)",
      "--game-accent-glow": "rgba(168, 85, 247, 0.45)",
    },
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      handlePrev(e);
    } else if (e.key === "ArrowRight") {
      handleNext(e);
    }
  };

  return (
    <div
      ref={containerRef}
      className="banner-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Tournament Slideshow Banner"
    >
      {banners.map((banner, index) => {
        const isActive = index === current;
        return (
          <div
            key={banner.id}
            className={`banner-slide ${isActive ? "active" : ""}`}
            style={banner.theme}
          >
            <img
              src={banner.image}
              alt={`${banner.title} background character`}
              className="banner-bg-image"
              loading={index === 0 ? "eager" : "lazy"}
            />

            <div className="banner-overlay" />

            <div className="banner-content">
              <div className="banner-text-wrapper">
                <span className="banner-badge">
                  <span className="banner-badge-dot" />
                  {banner.badge}
                </span>

                <img
                  src={banner.logo}
                  alt={`${banner.title} logo`}
                  className="banner-logo"
                />

                <h2 className="banner-title">{banner.title}</h2>

                <p className="banner-description">{banner.description}</p>

                <button 
                  className="banner-btn"
                  onClick={() => alert(`Registered for ${banner.title}!`)}
                  aria-label={`Register now for ${banner.title}`}
                >
                  Register Now
                  <svg
                    className="banner-btn-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        );
      })}

      <button
        onClick={handlePrev}
        className="banner-arrow banner-arrow-left"
        aria-label="Previous Slide"
      >
        <svg viewBox="0 0 24 24">
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={handleNext}
        className="banner-arrow banner-arrow-right"
        aria-label="Next Slide"
      >
        <svg viewBox="0 0 24 24">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="banner-indicators" role="tablist">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`banner-indicator-dot ${index === current ? "active" : ""}`}
            style={banners[current].theme}
            role="tab"
            aria-selected={index === current}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
