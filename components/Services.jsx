import FlipText from "./FlipText";

export default function Services() {
  return (
    <section id="services" style={{ background: "#FFFFFF" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "-260px", top: "-60px", width: "640px", maxWidth: "none", height: "auto", opacity: "0.4", pointerEvents: "none" }}>
        <g transform="translate(1200 0) scale(-1 1)">
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="6" strokeLinecap="round" />
          <circle cx="30" cy="372" r="13" fill="#A3E635" />
          <circle cx="1168" cy="30" r="20" fill="#A3E635" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexDirection: "column", gap: "32px" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B7A45" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
              <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
            </svg>
            Growth infrastructure
          </p>
          <div className="mg-ink">
            <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
              Two engines. One team. Every stage of growth.
            </h2>
          </div>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#2E3B33" }}>
            Instead of juggling separate freelancers, agencies and software vendors, you get one partner accountable for the whole journey, from first impression to repeat sale, whether that sale is a signed contract or a checkout.
          </p>
        </div>
        <div className="mg-hub" style={{ display: "grid", gridTemplateColumns: "1fr 300px 1fr", gap: "36px", alignItems: "stretch" }}>
          <div className="mg-eng" style={{ display: "flex", flexDirection: "column", gap: "8px", textAlign: "left" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#0B7A45" }}>
              Engine 01
            </span>
            <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "0", color: "#0A1F14" }}>
              Digital marketing
            </h3>
            <p style={{ margin: "0 0 10px", fontSize: "16px", color: "#4E5E54" }}>
              Demand that finds the right buyers
            </p>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                {"Paid ads on Meta, Google & LinkedIn"}
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                SEO and content strategy
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Conversion rate optimization and A/B testing
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Product page and checkout optimization
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Social media management
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Websites, landing pages and online stores
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Funnels, email and CRM setup
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Branding and creative
              </span>
            </div>
          </div>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: "10px", background: "#0A1F14", padding: "34px 26px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", textAlign: "center", boxSizing: "border-box" }}>
            <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "-120px", bottom: "-40px", width: "520px", maxWidth: "none", height: "auto", opacity: "0.18", pointerEvents: "none" }}>
              <g>
                <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="8" strokeLinecap="round" />
                <circle cx="30" cy="372" r="18" fill="#A3E635" />
                <circle cx="1168" cy="30" r="27" fill="#A3E635" />
              </g>
            </svg>
            <svg viewBox="0 0 120 120" width="84" height="84" aria-hidden="true">
              <g fill="none" stroke="#EEF7E9" strokeWidth="5" strokeLinecap="round">
                <path d="M78 14H26a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V42" />
                <path d="M42 14v96M74 14v96M10 46h96M10 78h96" />
              </g>
              <path d="M24 96C46 96 42 60 62 60S82 24 102 22" fill="none" stroke="#A3E635" strokeWidth="9" strokeLinecap="round" />
              <circle cx="24" cy="96" r="7" fill="#A3E635" />
              <circle cx="104" cy="20" r="11" fill="#A3E635" />
            </svg>
            <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "46px", fontWeight: "800", lineHeight: "1", letterSpacing: "0", color: "#A3E635" }}>
              One grid.
            </span>
            <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#CFE0D4" }}>
              Marketing that fills the pipeline and automation that converts it, measured in one place.
            </span>
          </div>
          <div className="mg-eng" style={{ display: "flex", flexDirection: "column", gap: "8px", textAlign: "left" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#0B7A45" }}>
              Engine 02
            </span>
            <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "30px", fontWeight: "700", letterSpacing: "0", color: "#0A1F14" }}>
              AI automation
            </h3>
            <p style={{ margin: "0 0 10px", fontSize: "16px", color: "#4E5E54" }}>
              Operations that run while you sleep
            </p>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                AI chatbots and assistants
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Instant lead qualification
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Automated follow-up sequences
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Booking, cart recovery and retention flows
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Workflow and data integrations
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "flex-start", flexDirection: "row", padding: "14px 0", borderTop: "1px solid #E3EBE5", fontSize: "16px", lineHeight: "1.45", color: "#0A1F14", textAlign: "left" }}>
              <span style={{ width: "10px", height: "10px", flexShrink: "0", borderRadius: "3px", background: "#0B7A45" }} />
              <span>
                Revenue, ROAS and pipeline dashboards
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 20px", alignItems: "center" }}>
            <a href="#apply" aria-label="Wire my growth grid" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
              <FlipText text={"Wire my growth grid"} />
              {" "}
              <span aria-hidden="true">
                →
              </span>
            </a>
            <span style={{ fontSize: "15px", color: "#4E5E54" }}>
              One conversation covers marketing and automation together.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
