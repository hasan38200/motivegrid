import FlipText from "./FlipText";

export default function Offer() {
  return (
    <section id="offer" style={{ background: "#FFFFFF" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "-240px", top: "60px", width: "800px", maxWidth: "none", height: "auto", opacity: "0.09", pointerEvents: "none" }}>
        <g transform="translate(1200 0) scale(-1 1)">
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="7" strokeLinecap="round" />
          <circle cx="30" cy="372" r="15" fill="#0B7A45" />
          <circle cx="1168" cy="30" r="24" fill="#0B7A45" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexWrap: "wrap", gap: "52px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B7A45" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
              <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
            </svg>
            Deliverables
          </p>
          <div className="mg-ink">
            <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
              Everything a paid strategy session gives you, at no cost
            </h2>
          </div>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#2E3B33" }}>
            Senior marketers, engineers and growth leads review your business together, so nothing falls between departments.
          </p>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: "10px", background: "#0A1F14", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-60px", bottom: "-20px", width: "300px", maxWidth: "none", height: "auto", opacity: "0.28", pointerEvents: "none" }}>
              <g>
                <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="8" strokeLinecap="round" />
                <circle cx="30" cy="372" r="18" fill="#A3E635" />
                <circle cx="1168" cy="30" r="27" fill="#A3E635" />
              </g>
            </svg>
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#B9CDBF" }}>
              Your investment
            </span>
            <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "36px", fontWeight: "700", lineHeight: "1.2", color: "#A3E635", letterSpacing: "0" }}>
              $0 for qualified businesses
            </span>
            <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#CFE0D4" }}>
              Limited slots each month.
            </span>
            <div style={{ marginTop: "6px" }}>
              <a href="#apply" aria-label="Reserve my slot" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#A3E635", color: "#0A1F14", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
                <FlipText text={"Reserve my slot"} />
                {" "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
        <div style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", gap: "18px", padding: "22px 24px", borderRadius: "10px", border: "1px solid #DCE6DE", background: "#EEF7E9" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "#0A1F14", border: "0", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              1
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
                Funnel map
              </span>
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#4E5E54" }}>
                Each step from ad click to sale, with every drop-off marked.
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "18px", padding: "22px 24px", borderRadius: "10px", border: "1px solid #DCE6DE", background: "#EEF7E9" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "#0A1F14", border: "0", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              2
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
                Speed test
              </span>
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#4E5E54" }}>
                We submit your form or abandon your cart, then time the response and show what the delay costs.
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "18px", padding: "22px 24px", borderRadius: "10px", border: "1px solid #DCE6DE", background: "#EEF7E9" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "#0A1F14", border: "0", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              3
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
                Tracking review
              </span>
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#4E5E54" }}>
                We confirm every sale and booking is traced back to its source.
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "18px", padding: "22px 24px", borderRadius: "10px", border: "1px solid #DCE6DE", background: "#EEF7E9" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "#0A1F14", border: "0", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              4
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
                Scaling roadmap
              </span>
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#4E5E54" }}>
                Every fix ranked by impact and effort, sequenced week by week.
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "20px 24px", borderRadius: "10px", border: "2px solid #0B7A45" }}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
              <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#0A1F14" }}>
              <strong>
                Our promise:
              </strong>
              {" leave without three actions you can start this week, and we'll send a written follow-up plan free of charge."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
