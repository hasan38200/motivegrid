import FlipText from "./FlipText";

export default function FinalCta() {
  return (
    <section style={{ background: "#EEF7E9" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-60px", bottom: "-150px", width: "900px", maxWidth: "none", height: "auto", opacity: "0.3", pointerEvents: "none" }}>
        <g>
          <path className="mg-trace" pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="4" strokeLinecap="round" />
          <circle cx="30" cy="372" r="9" fill="#0B7A45" />
          <circle className="mg-dot" cx="1168" cy="30" r="14" fill="#0B7A45" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "32px", paddingBottom: "32px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: "1 1 100%", display: "flex", gap: "18px", alignItems: "center", padding: "22px 26px", borderRadius: "10px", background: "#0A1F14", marginBottom: "8px" }}>
          <span style={{ width: "58px", height: "58px", flexShrink: "0", borderRadius: "10px", background: "rgba(163,230,53,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">
              <path d="M24 4l16 6v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" fill="none" stroke="#A3E635" strokeWidth="3" strokeLinejoin="round" />
              <path d="M16 30c5 0 4-7 9-7s4-6 8-7" fill="none" stroke="#A3E635" strokeWidth="3" strokeLinecap="round" />
              <circle cx="16" cy="30" r="2.4" fill="#A3E635" />
              <circle cx="33.5" cy="16" r="3.2" fill="#A3E635" />
            </svg>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#A3E635" }}>
              90-day results guarantee
            </span>
            <span style={{ fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
              {"If we don't hit the results we agree on together within 90 days, "}
              <strong style={{ color: "#A3E635" }}>
                you get 50% of your first contract fee back.
              </strong>
            </span>
          </div>
        </div>
        <div style={{ flex: "999 1 480px", minWidth: "0" }}>
          <h2 className="mg-lines" style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
            <span className="mg-l">
              <span>
                Your competitors are already
              </span>
            </span>
            <span className="mg-l">
              <span>
                fixing their funnels.
              </span>
            </span>
          </h2>
          <p style={{ margin: "12px 0 0", fontSize: "18px", color: "#2E3B33" }}>
            Thirty minutes now could change your next quarter.
          </p>
        </div>
        <a href="#apply" aria-label="Book my free audit" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
          <FlipText text={"Book my free audit"} />
          {" "}
          <span aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
