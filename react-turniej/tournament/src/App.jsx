import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/card.jsx'
import Banner from './components/banner.jsx'
import Navbar from './components/nav.jsx'
import Footer from './components/footer.jsx'
import TournamentDetails from './components/TournamentDetails.jsx'

const THEMES = [
  { title: "Pokemon", image: "./src/assets/pokemon-logo.webp", place: "Pszczyna" },
  { title: "One Piece", image: "./src/assets/onepiece-logo.webp", place: "Gdańsk" },
  { title: "Magic: Arena", image: "./src/assets/Magic-The-Gathering-logo-500x325.webp", place: "Kraków" },
  { title: "Warhammer", image: "./src/assets/warhammer.webp", place: "Warszawa" },
];

const MOCK_CARDS_FEATURED = Array.from({ length: 6 }, (_, i) => {
  const theme = THEMES[i % THEMES.length];
  return {
    id: `feat-${i}`,
    title: `${theme.title} Cup #${i + 1}`,
    image: theme.image,
    date: `2${i + 1}.05.2026r.`,
    place: theme.place,
    players: (4000 + i * 850).toString(),
    prize: `$${(10000 + i * 2000).toLocaleString()}`,
  };
});

const MOCK_CARDS_ACTIVE = Array.from({ length: 12 }, (_, i) => {
  const theme = THEMES[i % THEMES.length];
  return {
    id: `act-${i}`,
    title: `${theme.title} Masters #${i + 1}`,
    image: theme.image,
    date: `1${i + 1}.06.2026r.`,
    place: theme.place,
    players: (3000 + i * 750).toString(),
    prize: `$${(8000 + i * 1500).toLocaleString()}`,
  };
});

const MOCK_CARDS_ALL = Array.from({ length: 28 }, (_, i) => {
  const theme = THEMES[i % THEMES.length];
  return {
    id: `all-${i}`,
    title: `${theme.title} Championship #${i + 1}`,
    image: theme.image,
    date: `${(i % 28) + 1}.07.2026r.`,
    place: theme.place,
    players: (2000 + i * 500).toString(),
    prize: `$${(5000 + i * 1000).toLocaleString()}`,
  };
});

function App() {
  const [selectedCategory, setSelectedCategory] = useState("all"); // "featured", "active", "all"
  const [expanded, setExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [joinedTournament, setJoinedTournament] = useState(null);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setExpanded(false);
    setCurrentPage(1);
  };

  const cards = selectedCategory === "featured"
    ? MOCK_CARDS_FEATURED
    : selectedCategory === "active"
      ? MOCK_CARDS_ACTIVE
      : MOCK_CARDS_ALL;

  const CARDS_PER_ROW = 4;
  const INITIAL_VISIBLE_CARDS = CARDS_PER_ROW * 2; // 8 cards (2 rows)
  const totalRows = Math.ceil(cards.length / CARDS_PER_ROW);
  const hasMoreThan6Rows = totalRows > 6;

  // Pagination Math
  const cardsPerPage = 8;
  const totalPages = Math.ceil(cards.length / cardsPerPage);

  // Determine items to display
  let itemsToDisplay = [];
  if (hasMoreThan6Rows) {
    const startIndex = (currentPage - 1) * cardsPerPage;
    itemsToDisplay = cards.slice(startIndex, startIndex + cardsPerPage);
  } else {
    if (totalRows > 2) {
      itemsToDisplay = expanded ? cards : cards.slice(0, INITIAL_VISIBLE_CARDS);
    } else {
      itemsToDisplay = cards;
    }
  }

  // Dashboard page-takeover when joining a tournament
  if (joinedTournament) {
    return (
      <>
        <Navbar />
        <TournamentDetails 
          tournament={joinedTournament} 
          onBack={() => setJoinedTournament(null)} 
        />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Banner />



      {/* Cards Grid Container */}
      <div className="container">
        {itemsToDisplay.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            image={card.image}
            date={card.date}
            place={card.place}
            players={card.players}
            prize={card.prize}
            onJoin={() => setJoinedTournament(card)}
          />
        ))}
      </div>

      {/* Show More Button (Mode: Between 2 and 6 rows) */}
      {!hasMoreThan6Rows && totalRows > 2 && !expanded && (
        <div className="show-more-wrap">
          <button className="show-more-btn" onClick={() => setExpanded(true)}>
            Show More Tournaments
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ transform: 'rotate(90deg)' }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {/* Pagination Page Numbers (Mode: More than 6 rows) */}
      {hasMoreThan6Rows && (
        <div className="pagination-wrap">
          <button
            className="page-btn page-arrow"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            ‹
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
            <button
              key={pageNum}
              className={`page-btn ${currentPage === pageNum ? 'active' : ''}`}
              onClick={() => setCurrentPage(pageNum)}
            >
              {pageNum}
            </button>
          ))}

          <button
            className="page-btn page-arrow"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            ›
          </button>
        </div>
      )}

      <Footer />
    </>
  );
}

export default App;