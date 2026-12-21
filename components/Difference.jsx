import FlipText from "./FlipText";

export default function Difference() {
  return (
    <section style={{ background: "#EEF7E9" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "-300px", bottom: "-60px", width: "900px", maxWidth: "none", height: "auto", opacity: "0.12", pointerEvents: "none" }}>
        <g transform="translate(1200 0) scale(-1 1)">
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="6" strokeLinecap="round" />
          <circle cx="30" cy="372" r="13" fill="#0B7A45" />
          <circle cx="1168" cy="30" r="20" fill="#0B7A45" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexDirection: "column", gap: "36px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 48px", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B7A45" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
              The difference
            </p>
            <div className="mg-ink">
              <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
                Same budget. Very different results.
              </h2>
            </div>
          </div>
          <p style={{ margin: "0", maxWidth: "420px", fontSize: "18px", lineHeight: "1.6", color: "#2E3B33" }}>
            Most companies don't need more traffic. They need the gaps between pages, tools and people closed.
          </p>
        </div>
        <div style={{ borderRadius: "10px", overflow: "hidden", background: "#FFFFFF", border: "1px solid #DCE6DE", boxShadow: "0 16px 40px rgba(10,31,20,0.07)" }}>
          <div className="mg-row mg-head" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", borderBottom: "1px solid #DCE6DE" }}>
            <div style={{ padding: "18px 24px", fontFamily: "Outfit, sans-serif", fontSize: "19px", fontWeight: "600", color: "#5F6E65" }}>
              Today
            </div>
            <div />
            <div style={{ padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontFamily: "Outfit, sans-serif", fontSize: "19px", fontWeight: "700", color: "#0A1F14" }}>
              With MotivGrid
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 24px", background: "#0A1F14", color: "#A3E635", fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            If you generate leads
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch", borderBottom: "1px solid #E3EBE5" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                Ads drive clicks to pages built to impress
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Landing pages engineered around one clear next step
              </span>
            </div>
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch", borderBottom: "1px solid #E3EBE5" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                New inquiries wait hours for a reply
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Instant AI responses that qualify and book while interest is hot
              </span>
            </div>
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch", borderBottom: "1px solid #E3EBE5" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                CRM, inbox and ad platforms never sync
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                One connected pipeline where every lead has an owner and a status
              </span>
            </div>
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                Budget follows habit
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Attribution that shows which channels bring paying customers
              </span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 24px", background: "#0A1F14", color: "#A3E635", fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            If you sell online
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch", borderBottom: "1px solid #E3EBE5" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                Ads send cold shoppers to generic product pages
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Product and landing pages built to convert first-time visitors
              </span>
            </div>
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch", borderBottom: "1px solid #E3EBE5" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                Abandoned carts never get a second touch
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Automated cart, browse and checkout recovery flows
              </span>
            </div>
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch", borderBottom: "1px solid #E3EBE5" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                First-time buyers never return
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Retention journeys that turn one order into many
              </span>
            </div>
          </div>
          <div className="mg-row" style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", alignItems: "stretch" }}>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", fontSize: "16px", lineHeight: "1.5", color: "#5F6E65" }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10" fill="#C9D3CC" opacity="0.55" />
                <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#6B7A71" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>
                ROAS looks different in every dashboard
              </span>
            </div>
            <div className="mg-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
            </div>
            <div style={{ display: "flex", gap: "12px", padding: "18px 24px", background: "rgba(163,230,53,0.12)", fontSize: "17px", lineHeight: "1.5", fontWeight: "600", color: "#0A1F14" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                One source of truth for revenue, ROAS and customer value
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 20px", alignItems: "center" }}>
          <a href="#apply" aria-label="Show me my gaps" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
            <FlipText text={"Show me my gaps"} />
            {" "}
            <span aria-hidden="true">
              →
            </span>
          </a>
          <span style={{ fontSize: "15px", color: "#4E5E54" }}>
            Every gap above is diagnosed in your audit.
          </span>
        </div>
      </div>
    </section>
  );
}
