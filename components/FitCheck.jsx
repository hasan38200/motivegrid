import FlipText from "./FlipText";

export default function FitCheck() {
  return (
    <section style={{ background: "#EEF7E9" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-260px", bottom: "-40px", width: "820px", maxWidth: "none", height: "auto", opacity: "0.12", pointerEvents: "none" }}>
        <g transform="translate(1200 0) scale(-1 1)">
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="6" strokeLinecap="round" />
          <circle cx="30" cy="372" r="13" fill="#0B7A45" />
          <circle cx="1168" cy="30" r="20" fill="#0B7A45" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexDirection: "column", gap: "36px" }}>
        <div style={{ maxWidth: "720px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B7A45" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
              <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
            </svg>
            Fit check
          </p>
          <div className="mg-ink">
            <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
              Is MotivGrid right for you?
            </h2>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
          <div style={{ position: "relative", overflow: "hidden", background: "#FFFFFF", borderRadius: "10px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", border: "2px solid #0B7A45" }}>
            <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-50px", bottom: "-16px", width: "280px", maxWidth: "none", height: "auto", opacity: "0.12", pointerEvents: "none" }}>
              <g>
                <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="9" strokeLinecap="round" />
                <circle cx="30" cy="372" r="20" fill="#0B7A45" />
                <circle cx="1168" cy="30" r="31" fill="#0B7A45" />
              </g>
            </svg>
            <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "23px", fontWeight: "600", color: "#0A1F14" }}>
              A strong match
            </h3>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                You own the growth decisions as a founder or product owner
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                You sell a proven product or service
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                You invest in marketing, or plan to soon
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                You want predictable revenue, not lucky months
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                You value structure over quick hacks
              </span>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", borderRadius: "10px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", border: "1px solid #DCE6DE" }}>
            <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "23px", fontWeight: "600", color: "#0A1F14" }}>
              Probably not right yet
            </h3>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#9AA79F" opacity="0.2" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#5B6B61" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>
                You're still testing whether anyone will buy
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#9AA79F" opacity="0.2" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#5B6B61" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>
                You need a single viral post, not a system
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.5", color: "#2E3B33" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#9AA79F" opacity="0.2" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#5B6B61" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>
                You'd rather keep every process exactly as it is
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 20px", alignItems: "center" }}>
          <a href="#apply" aria-label="I'm a strong match" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
            <FlipText text={"I'm a strong match"} />
            {" "}
            <span aria-hidden="true">
              →
            </span>
          </a>
          <span style={{ fontSize: "15px", color: "#4E5E54" }}>
            Ticked most boxes on the left? Let's talk.
          </span>
        </div>
      </div>
    </section>
  );
}
