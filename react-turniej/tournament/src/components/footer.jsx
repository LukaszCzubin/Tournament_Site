import { useState } from "react";

const FOOTER_LINKS = [
    { label: "Home", href: "#" },
    { label: "Tournaments", href: "#" },
    { label: "Rankings", href: "#" },
    { label: "Rules", href: "#" },
    { label: "Support", href: "#" },
];

const SOCIAL_LINKS = [
    {
        name: "Discord",
        href: "#",
        icon: (
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 01-1.873-.894.077.077 0 01-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 01.077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 01.078.009c.12.099.246.195.373.289a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.894.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
            </svg>
        ),
    },
    {
        name: "Twitter",
        href: "#",
        icon: (
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: "Twitch",
        href: "#",
        icon: (
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
            </svg>
        ),
    },
    {
        name: "GitHub",
        href: "#",
        icon: (
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <>
            <style>{`
        .ft-root {
          width: 100%;
          background: rgba(12, 12, 20, 0.85);
          backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 3rem 2rem 2.5rem;
          margin-top: 5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
          font-family: 'DM Sans', sans-serif;
          box-sizing: border-box;
          z-index: 10;
        }

        .ft-top {
          width: 100%;
          max-width: 1200px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .ft-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 18px;
          letter-spacing: -0.5px;
          color: #fff;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ft-logo-dot {
          width: 7px;
          height: 7px;
          background: linear-gradient(90deg, rgba(0, 238, 255, 1) 0%, rgba(0, 188, 240, 1) 100%);
          border-radius: 50%;
          display: inline-block;
        }

        .ft-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          list-style: none;
          flex-wrap: wrap;
          margin: 0;
          padding: 0;
        }

        .ft-link {
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 400;
          color: rgba(255,255,255,0.5);
          cursor: pointer;
          transition: color 0.2s, background-color 0.2s;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.01em;
        }

        .ft-link:hover {
          color: rgba(255,255,255,0.85);
          background-color: rgba(255,255,255,0.03);
        }

        .ft-divider {
          width: 100%;
          max-width: 1200px;
          height: 1px;
          background: rgba(255,255,255,0.06);
        }

        .ft-bottom {
          width: 100%;
          max-width: 1200px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .ft-copy {
          color: rgba(255,255,255,0.35);
          font-size: 13.5px;
          font-weight: 400;
          letter-spacing: 0.01em;
        }

        .ft-socials {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .ft-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
        }

        .ft-social-btn:hover {
          color: #fff;
          background: rgba(124, 110, 245, 0.1);
          border-color: rgba(124, 110, 245, 0.4);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(124, 110, 245, 0.15);
        }

        @media (max-width: 768px) {
          .ft-top {
            flex-direction: column;
            text-align: center;
            align-items: center;
            gap: 1.5rem;
          }
          .ft-bottom {
            flex-direction: column-reverse;
            text-align: center;
            align-items: center;
            gap: 1.5rem;
          }
          .ft-links {
            justify-content: center;
          }
        }
      `}</style>

            <footer className="ft-root">
                <div className="ft-top">
                    {/* Logo */}
                    <a className="ft-logo" href="#">
                        <span className="ft-logo-dot" />
                        TURNEY.com
                    </a>

                    {/* Nav links */}
                    <ul className="ft-links">
                        {FOOTER_LINKS.map((link) => (
                            <li key={link.label}>
                                <a className="ft-link" href={link.href}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="ft-divider" />

                <div className="ft-bottom">
                    <div className="ft-copy">
                        © {new Date().getFullYear()} TURNEY.com. All rights reserved.
                    </div>

                    <div className="ft-socials">
                        {SOCIAL_LINKS.map((soc) => (
                            <a
                                key={soc.name}
                                className="ft-social-btn"
                                href={soc.href}
                                aria-label={soc.name}
                                title={soc.name}
                            >
                                {soc.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </>
    );
}