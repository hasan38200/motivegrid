
"use client";

import { useState } from "react";
import FlipText from "./FlipText";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Services", href: "#services" },
    { label: "Deliverables", href: "#offer" },
    { label: "Process", href: "#how" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="header">
      <div className="header-inner" >
        {/* Logo */}
        <a href="#top" className="logo">
          <svg viewBox="0 0 120 120" width="34" height="34">
            <g
              fill="none"
              stroke="#EEF7E9"
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path d="M78 14H26a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V42" />
              <path d="M42 14v96M74 14v96M10 46h96M10 78h96" />
            </g>
            <path
              d="M24 96C46 96 42 60 62 60S82 24 102 22"
              fill="none"
              stroke="#A3E635"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="24" cy="96" r="7" fill="#A3E635" />
            <circle cx="104" cy="20" r="11" fill="#A3E635" />
          </svg>

          <span className="brand-name" style={{}}>
            <span>Motiv</span>
            <strong>Grid</strong>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}

          <a href="#apply" className="apply-btn">
            <FlipText text="Apply now" />
            <span>→</span>
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? "show" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="mobile-menu-inner" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-link"
              style={{ "--i": index }}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <span>↗</span>
            </a>
          ))}

          <a
            href="#apply"
            className="apply-btn mobile-apply"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Apply now <span>→</span>
          </a>
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(10, 31, 20, 0.96);
          border-bottom: 1px solid rgba(238, 247, 233, 0.1);
          backdrop-filter: blur(12px);
        }

        .header-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 14px 28px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .brand-name {
          font-family: Outfit, sans-serif;
          font-size: 26px;
          color: #fff;
          font-weight: 500;
        }

        .brand-name strong {
          color: #A3E635;
          font-weight: 800;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 24px;
          font-size: 15px;
        }

        .desktop-nav > a:not(.apply-btn),
        .mobile-link {
          color: #CFE0D4;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .desktop-nav > a:not(.apply-btn):hover,
        .mobile-link:hover {
          color: #A3E635;
        }

        .apply-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 170px;
          height: 52px;
          box-sizing: border-box;
          padding: 0 20px;
          border-radius: 10px;
          background: #A3E635;
          color: #0A1F14 !important;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .apply-btn:hover {
          background: #b5f34f;
          transform: translateY(-2px);
        }

        /* Hamburger */

        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 6px;
          width: 44px;
          height: 44px;
          padding: 8px;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .hamburger span {
          width: 28px;
          height: 3px;
          background: #A3E635;
          border-radius: 5px;
          transition: transform 0.35s ease, opacity 0.25s ease;
        }

        .hamburger.active span:first-child {
          transform: translateY(9px) rotate(45deg);
        }

        .hamburger.active span:nth-child(2) {
          opacity: 0;
          transform: translateX(-10px);
        }

        .hamburger.active span:last-child {
          transform: translateY(-9px) rotate(-45deg);
        }

        /* Mobile menu animation */

        .mobile-menu {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          visibility: hidden;
          transition:
            grid-template-rows 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.3s ease,
            visibility 0.4s ease;
          border-top: 1px solid transparent;
        }

        .mobile-menu.show {
          grid-template-rows: 1fr;
          opacity: 1;
          visibility: visible;
          border-top-color: rgba(238, 247, 233, 0.1);
        }

        .mobile-menu-inner {
          min-height: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0 28px;
          transition: padding 0.4s ease;
        }

        .mobile-menu.show .mobile-menu-inner {
          padding-top: 12px;
          padding-bottom: 24px;
        }

        .mobile-link {
          width: 100%;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 0;
          font-size: 16px;
          border-bottom: 1px solid rgba(238, 247, 233, 0.08);
          opacity: 0;
          transform: translateY(-10px);
          transition:
            opacity 0.35s ease,
            transform 0.35s ease,
            color 0.25s ease;
          transition-delay: 0s;
        }

        .mobile-menu.show .mobile-link {
          opacity: 1;
          transform: translateY(0);
          transition-delay: calc(var(--i) * 65ms + 100ms);
        }

        .mobile-link span {
          color: #A3E635;
          font-size: 14px;
        }

        /* Fixed Apply Now button */

        .mobile-apply {
          width: 170px;
          height: 48px;
          min-height: 48px;
          margin-top: 20px;
          flex: 0 0 auto;
          opacity: 0;
          transform: translateY(-8px);
          transition:
            opacity 0.3s ease,
            transform 0.3s ease,
            background 0.25s ease;
          transition-delay: 0s;
        }

        .mobile-menu.show .mobile-apply {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 380ms;
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none;
          }

          .hamburger {
            display: flex;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-menu,
          .mobile-menu-inner,
          .mobile-link,
          .mobile-apply,
          .hamburger span {
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
          }
        }
      `}</style>
    </header>
  );
}
