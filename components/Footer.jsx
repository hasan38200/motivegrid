export default function Footer() {
  return (
    <footer style={{ background: "#0A1F14" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "36px", paddingBottom: "36px", display: "flex", flexWrap: "wrap", gap: "18px", justifyContent: "space-between", alignItems: "center" }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <svg viewBox="0 0 120 120" width="34" height="34" aria-hidden="true">
            <g fill="none" stroke="#EEF7E9" strokeWidth="5" strokeLinecap="round">
              <path d="M78 14H26a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V42" />
              <path d="M42 14v96M74 14v96M10 46h96M10 78h96" />
            </g>
            <path d="M24 96C46 96 42 60 62 60S82 24 102 22" fill="none" stroke="#A3E635" strokeWidth="9" strokeLinecap="round" />
            <circle cx="24" cy="96" r="7" fill="#A3E635" />
            <circle cx="104" cy="20" r="11" fill="#A3E635" />
          </svg>
          <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "26px", letterSpacing: "0" }}>
            <span style={{ fontWeight: "500", color: "#FFFFFF" }}>
              Motiv
            </span>
            <span style={{ fontWeight: "800", color: "#A3E635" }}>
              Grid
            </span>
          </span>
        </a>
        <span style={{ fontSize: "15px", color: "#B9CDBF" }}>
          Growth, engineered. Digital marketing and AI automation on one grid.
        </span>
        <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
          © 2026 MotivGrid
        </span>
      </div>
    </footer>
  );
}
