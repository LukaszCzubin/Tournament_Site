import { useState, useRef, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tournaments", href: "/tournaments" },
  { label: "Rankings", href: "/rankings" },
];

const PROFILE_MENU = [
  {
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
    label: "Dashboard",
    href: "#",
  },
  {
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    label: "Settings",
    href: "#",
  },
];

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');


  
.nb-root {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(12, 12, 20, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  padding: 0 2rem;
  display: flex;
  align-items: center;
  height: 64px;
  gap: 2rem;
  z-index: 1000; /* ZMIANA: Zwiększone z 1 na 1000 */
  font-family: 'DM Sans', sans-serif;
}

        .nb-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 18px;
          letter-spacing: -0.5px;
          color: #fff;
          text-decoration: none;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nb-logo-dot {
          width: 7px;
          height: 7px;
          background: linear-gradient(90deg, rgba(0, 238, 255, 1) 0%, rgba(0, 188, 240, 1) 100%) border-box;
          border-radius: 50%;
          display: inline-block;
        }

        .nb-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
        }

        .nb-link {
          position: relative;
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 400;
          color: rgba(255,255,255,0.5);
          cursor: pointer;
          transition: color 0.2s;
          white-space: nowrap;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.01em;
        }

        .nb-link:hover {
          color: rgba(255,255,255,0.85);
        }

        .nb-link.active {
          color: #fff;
          font-weight: 500;
        }

        .nb-link.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 18px;
          height: 2px;
          background: linear-gradient(90deg, rgba(0, 238, 255, 1) 0%, rgba(0, 188, 240, 1) 100%) border-box;
          border-radius: 2px;
        }

        .nb-spacer { flex: 1; }

        .nb-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .nb-search-icon {
          position: absolute;
          left: 12px;
          color: rgba(255,255,255,0.3);
          pointer-events: none;
          display: flex;
        }

        .nb-search {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          padding: 8px 14px 8px 36px;
          font-size: 13.5px;
          color: rgba(255,255,255,0.85);
          outline: none;
          width: 220px;
          transition: border-color 0.2s, background 0.2s, width 0.3s;
          font-family: 'DM Sans', sans-serif;
        }

        .nb-search::placeholder {
          color: rgba(255,255,255,0.25);
        }

        .nb-search:focus {
          border-color: rgba(124,110,245,0.5);
          background: rgba(124,110,245,0.07);
          width: 270px;
        }

        .nb-profile-wrap {
          position: relative;
          flex-shrink: 0;
        }

        .nb-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7c6ef5 0%, #c46ef5 100%);
          border: 2px solid transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          transition: border-color 0.2s, transform 0.15s;
          position: relative;
        }

        .nb-avatar:hover {
          border-color: rgba(124,110,245,0.6);
          transform: scale(1.05);
        }

        .nb-avatar.open {
          border-color: #7c6ef5;
        }

        .nb-online-dot {
          width: 8px;
          height: 8px;
          background: #4ade80;
          border-radius: 50%;
          position: absolute;
          bottom: 0;
          right: 0;
          border: 1.5px solid #0c0c14;
        }

        .nb-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 210px;
          background: rgba(16, 16, 28, 0.98);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 6px;
          backdrop-filter: blur(24px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03);
          transform-origin: top right;
          animation: dropIn 0.18s cubic-bezier(0.16,1,0.3,1);
          z-index: 100;
        }

        @keyframes dropIn {
          from { opacity: 0; transform: scale(0.95) translateY(-6px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }

        .nb-dd-header {
          padding: 10px 12px 8px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 4px;
        }

        .nb-dd-name {
          font-family: 'Syne', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #fff;
        }

        .nb-dd-email {
          font-size: 11.5px;
          color: rgba(255,255,255,0.35);
          margin-top: 2px;
        }

        .nb-dd-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: 8px;
          font-size: 13.5px;
          color: rgba(255,255,255,0.65);
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
        }

        .nb-dd-item:hover {
          background: rgba(255,255,255,0.06);
          color: #fff;
        }

        .nb-dd-item svg { flex-shrink: 0; opacity: 0.7; }
        .nb-dd-item:hover svg { opacity: 1; }

        .nb-dd-divider {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin: 4px 6px;
        }

        .nb-logout {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: 8px;
          font-size: 13.5px;
          color: rgba(230, 100, 100, 0.8);
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          font-family: 'DM Sans', sans-serif;
          width: 100%;
          background: none;
          border: none;
        }

        .nb-logout:hover {
          background: rgba(230,100,100,0.08);
          color: #ef7878;
        }

        .page-demo {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 2rem;
          text-align: center;
        }

        .page-demo h1 {
          font-family: 'Syne', sans-serif;
          font-size: 42px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -1px;
          margin-bottom: 12px;
        }

        .page-demo p {
          color: rgba(255,255,255,0.35);
          font-size: 15px;
        }

        .page-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(124,110,245,0.12);
          border: 1px solid rgba(124,110,245,0.25);
          border-radius: 100px;
          padding: 4px 14px;
          font-size: 12px;
          color: #a89cf7;
          margin-bottom: 20px;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-weight: 500;
        }
      `}</style>

      <nav className="nb-root">
       
        <a className="nb-logo" href="#">
          <span className="nb-logo-dot" />
          TURNEY.com
        </a>

      
        <ul className="nb-links">
          {NAV_LINKS.map((link) => (
            <li
              key={link.label}
              className={`nb-link${activeLink === link.label ? " active" : ""}`}
              onClick={() => setActiveLink(link.label)}
            >
              {link.label}
            </li>
          ))}
        </ul>

        <div className="nb-spacer" />


        <div className="nb-search-wrap">
          <span className="nb-search-icon">
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
          </span>
          <input
            className="nb-search"
            type="text"
            placeholder="Search players, events…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

    
        <div className="nb-profile-wrap" ref={menuRef}>
          <div
            className={`nb-avatar${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            role="button"
            aria-label="Profile menu"
            aria-expanded={menuOpen}
          >
            JK
            <span className="nb-online-dot" />
          </div>

          {menuOpen && (
            <div className="nb-dropdown">
              <div className="nb-dd-header">
                <div className="nb-dd-name">Jan Kowalski</div>
                <div className="nb-dd-email">jan@arena.gg</div>
              </div>

              {PROFILE_MENU.map((item) => (
                <a
                  key={item.label}
                  className="nb-dd-item"
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </a>
              ))}

              <div className="nb-dd-divider" />

              <button
                className="nb-logout"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Log out
              </button>
            </div>
          )}
        </div>
      </nav>


    </>
  );
}