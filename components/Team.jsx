import FlipText from "./FlipText";

export default function Team() {
  return (
    <section id="team" style={{ background: "#FFFFFF" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-220px", top: "40px", width: "760px", maxWidth: "none", height: "auto", opacity: "0.09", pointerEvents: "none" }}>
        <g>
          <g stroke="#0B7A45" strokeWidth="1" opacity="0.35">
            <circle cx="120" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="120" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="120" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="120" cy="390" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="280" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="280" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="280" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="280" cy="390" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="440" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="440" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="440" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="440" cy="390" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="600" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="600" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="600" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="600" cy="390" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="760" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="760" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="760" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="760" cy="390" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="920" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="920" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="920" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="920" cy="390" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="1080" cy="60" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="1080" cy="170" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="1080" cy="280" r="2" fill="#0B7A45" stroke="none" />
            <circle cx="1080" cy="390" r="2" fill="#0B7A45" stroke="none" />
          </g>
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="7" strokeLinecap="round" />
          <circle cx="30" cy="372" r="15" fill="#0B7A45" />
          <circle cx="1168" cy="30" r="24" fill="#0B7A45" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexDirection: "column", gap: "36px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B7A45" }}>
              <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
                <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
                <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
              </svg>
              The team
            </p>
            <div className="mg-ink">
              <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
                You talk to the people who own the outcome
              </h2>
            </div>
          </div>
          <p style={{ margin: "0", maxWidth: "420px", fontSize: "18px", lineHeight: "1.6", color: "#2E3B33" }}>
            Your audit, strategy and build are led by founders who answer for every result personally.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
          <figure style={{ margin: "0", borderRadius: "10px", overflow: "hidden", background: "#EEF7E9", border: "1px solid #DCE6DE", display: "flex", alignItems: "stretch" }}>
            <img src="/assets_faraz.jpg" alt="Faraz Nadeem" width="132" height="132" style={{ width: "132px", height: "132px", flexShrink: "0", objectFit: "cover", display: "block" }} />
            <figcaption style={{ padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "700", letterSpacing: "0", color: "#0A1F14" }}>
                Faraz Nadeem
              </span>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#0B7A45" }}>
                Co-Founder
              </span>
              <span style={{ fontSize: "15px", color: "#4E5E54" }}>
                {"Marketing, tech & AI automation"}
              </span>
              <a href="#" target="_blank" rel="noopener" aria-label="Faraz Nadeem on LinkedIn" style={{ marginTop: "6px", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "8px", border: "1px solid #B8C7BC", color: "#0A1F14", textDecoration: "none" }}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
                </svg>
              </a>
            </figcaption>
          </figure>
          <figure style={{ margin: "0", borderRadius: "10px", overflow: "hidden", background: "#EEF7E9", border: "1px solid #DCE6DE", display: "flex", alignItems: "stretch" }}>
            <img src="/assets_saba.jpg" alt="Saba Ahsan" width="132" height="132" style={{ width: "132px", height: "132px", flexShrink: "0", objectFit: "cover", display: "block" }} />
            <figcaption style={{ padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "700", letterSpacing: "0", color: "#0A1F14" }}>
                Saba Ahsan
              </span>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#0B7A45" }}>
                {"Co-Founder & CGO"}
              </span>
              <span style={{ fontSize: "15px", color: "#4E5E54" }}>
                {"Business growth & partnerships"}
              </span>
              <a href="#" target="_blank" rel="noopener" aria-label="Saba Ahsan on LinkedIn" style={{ marginTop: "6px", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "8px", border: "1px solid #B8C7BC", color: "#0A1F14", textDecoration: "none" }}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
                </svg>
              </a>
            </figcaption>
          </figure>
          <figure style={{ margin: "0", borderRadius: "10px", overflow: "hidden", background: "#EEF7E9", border: "1px solid #DCE6DE", display: "flex", alignItems: "stretch" }}>
            <img src="/assets_fakhar.jpg" alt="Fakhar Abbas" width="132" height="132" style={{ width: "132px", height: "132px", flexShrink: "0", objectFit: "cover", display: "block" }} />
            <figcaption style={{ padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "700", letterSpacing: "0", color: "#0A1F14" }}>
                Fakhar Abbas
              </span>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#0B7A45" }}>
                {"Co-Founder & COO"}
              </span>
              <span style={{ fontSize: "15px", color: "#4E5E54" }}>
                {"Operations & legal"}
              </span>
              <a href="#" target="_blank" rel="noopener" aria-label="Fakhar Abbas on LinkedIn" style={{ marginTop: "6px", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "8px", border: "1px solid #B8C7BC", color: "#0A1F14", textDecoration: "none" }}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
                </svg>
              </a>
            </figcaption>
          </figure>
        </div>
        <div style={{ position: "relative", overflow: "hidden", borderRadius: "10px", background: "#0A1F14", padding: "34px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px 40px", alignItems: "center" }}>
          <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-80px", bottom: "-40px", width: "420px", maxWidth: "none", height: "auto", opacity: "0.2", pointerEvents: "none" }}>
            <g>
              <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="8" strokeLinecap="round" />
              <circle cx="30" cy="372" r="18" fill="#A3E635" />
              <circle cx="1168" cy="30" r="27" fill="#A3E635" />
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#A3E635" }}>
              Founder-led
            </span>
            <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "32px", fontWeight: "700", lineHeight: "1.2", letterSpacing: "0", color: "#FFFFFF" }}>
              Senior attention, from the first call to the last.
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#CFE0D4" }}>
              Strategy, build and reporting stay in the hands that designed them.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#A3E635" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                One team from audit to launch, no hand-offs
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#A3E635" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Priority on our build calendar
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#A3E635" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                A direct line to the people making decisions
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                <rect x="1" y="1" width="22" height="22" rx="6" fill="#A3E635" opacity="0.18" />
                <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                Your feedback shapes how the service grows
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 20px", alignItems: "center" }}>
          <a href="#apply" aria-label="Work with the founders" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
            <FlipText text={"Work with the founders"} />
            {" "}
            <span aria-hidden="true">
              →
            </span>
          </a>
          <span style={{ fontSize: "15px", color: "#4E5E54" }}>
            Spots are limited by how many audits we can lead ourselves.
          </span>
        </div>
      </div>
    </section>
  );
}
