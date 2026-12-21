export default function Faq() {
  return (
    <section id="faq" style={{ background: "#FFFFFF" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "-200px", bottom: "-40px", width: "760px", maxWidth: "none", height: "auto", opacity: "0.1", pointerEvents: "none" }}>
        <g>
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#0B7A45" strokeWidth="7" strokeLinecap="round" />
          <circle cx="30" cy="372" r="15" fill="#0B7A45" />
          <circle cx="1168" cy="30" r="24" fill="#0B7A45" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B7A45" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0B7A45" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#0B7A45" />
              <circle cx="35.5" cy="4" r="3.6" fill="#0B7A45" />
            </svg>
            FAQ
          </p>
          <div className="mg-ink">
            <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#0A1F14" }}>
              Before you apply
            </h2>
          </div>
        </div>
        <div style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column" }}>
          <details style={{ borderBottom: "1px solid #DCE6DE", padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
              Why is it free?
            </summary>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#4E5E54" }}>
              Finding the leaks is the clearest way to show what a connected system can do. If you'd like help fixing them afterwards, we'll show you exactly how we'd do it.
            </p>
          </details>
          <details style={{ borderBottom: "1px solid #DCE6DE", padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
              Is there any obligation afterwards?
            </summary>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#4E5E54" }}>
              None. You keep the report and the plan, whether or not we work together.
            </p>
          </details>
          <details style={{ borderBottom: "1px solid #DCE6DE", padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
              We've worked with agencies before. Why is this different?
            </summary>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#4E5E54" }}>
              Most agencies cover one channel and rent you campaigns. We wire every stage together and build infrastructure you own: pages, pipelines and automations that keep working after any engagement ends.
            </p>
          </details>
          <details style={{ borderBottom: "1px solid #DCE6DE", padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
              How quickly can fixes go live?
            </summary>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#4E5E54" }}>
              Quick wins such as instant lead replies can launch within days. Deeper rebuilds take a few weeks, and you'll see the timeline before committing.
            </p>
          </details>
          <details style={{ borderBottom: "1px solid #DCE6DE", padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
              What should I prepare?
            </summary>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#4E5E54" }}>
              Nothing. If you know rough numbers like monthly leads, orders or ad spend, bring them along.
            </p>
          </details>
          <details style={{ borderBottom: "1px solid #DCE6DE", padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontFamily: "Outfit, sans-serif", fontSize: "20px", fontWeight: "600", color: "#0A1F14" }}>
              Is everything remote?
            </summary>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#4E5E54" }}>
              Yes. Calls run over video, and the report arrives as a shareable document.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
