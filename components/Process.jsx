"use client";

import { useModel } from "./ModelProvider";
import FlipText from "./FlipText";

export default function Process() {
  const { model } = useModel();
  const leakText = model !== "E-commerce" ? "Replies take hours. Fix: an instant AI response flow." : "Shoppers stall at checkout. Fix: a streamlined checkout plus cart recovery.";
  return (
    <section id="how" style={{ backgroundColor: "#0A1F14", backgroundImage: "linear-gradient(rgba(163,230,53,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.06) 1px, transparent 1px)", backgroundSize: "56px 56px" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "-160px", bottom: "-90px", width: "900px", maxWidth: "none", height: "auto", opacity: "0.14", pointerEvents: "none" }}>
        <g>
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="4" strokeLinecap="round" />
          <circle cx="30" cy="372" r="9" fill="#A3E635" />
          <circle cx="1168" cy="30" r="14" fill="#A3E635" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexWrap: "wrap", gap: "52px", alignItems: "center" }}>
        <div style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A3E635" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#A3E635" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#A3E635" />
              <circle cx="35.5" cy="4" r="3.6" fill="#A3E635" />
            </svg>
            Process
          </p>
          <div className="mg-ink">
            <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#FFFFFF" }}>
              Three steps, zero guesswork
            </h2>
          </div>
          <div style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "transparent", border: "2px solid #A3E635", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              1
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "600", color: "#FFFFFF" }}>
                Apply
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#CFE0D4" }}>
                One short form tells us about your business.
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "transparent", border: "2px solid #A3E635", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              2
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "600", color: "#FFFFFF" }}>
                We prepare
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#CFE0D4" }}>
                Our team studies your funnel before we meet.
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <span style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "10px", background: "transparent", border: "2px solid #A3E635", color: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Outfit, sans-serif", fontWeight: "700", fontSize: "18px" }}>
              3
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "600", color: "#FFFFFF" }}>
                Meet and plan
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#CFE0D4" }}>
                On the call, see each leak, its cost and what to tackle first.
              </p>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 20px", alignItems: "center" }}>
            <a href="#apply" aria-label="Begin step one" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#A3E635", color: "#0A1F14", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
              <FlipText text={"Begin step one"} />
              {" "}
              <span aria-hidden="true">
                →
              </span>
            </a>
            <span style={{ fontSize: "15px", color: "#CFE0D4" }}>
              No credit card, no contract, no pitch deck.
            </span>
          </div>
        </div>
        <div style={{ flex: "1 1 400px", minWidth: "0" }}>
          <div style={{ borderRadius: "10px", background: "rgba(238,247,233,0.05)", border: "1px solid rgba(238,247,233,0.14)", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "22px", fontWeight: "600", color: "#FFFFFF" }}>
                Your leak score
              </span>
              <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#0A1F14", background: "#A3E635", padding: "6px 10px", borderRadius: "10px" }}>
                Example
              </span>
            </div>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#B9CDBF" }}>
              Each business is scored across the four parts of the MotivGrid system.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: "#CFE0D4" }}>
                <span>
                  <strong style={{ color: "#FFFFFF" }}>
                    Attract
                  </strong>
                </span>
                <span style={{ fontWeight: "700", color: "#A3E635" }}>
                  72
                </span>
              </div>
              <div style={{ height: "8px", borderRadius: "10px", background: "rgba(238,247,233,0.1)" }}>
                <div className="mg-bar" style={{ width: "72%", height: "8px", borderRadius: "10px", background: "#A3E635" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: "#CFE0D4" }}>
                <span>
                  <strong style={{ color: "#FFFFFF" }}>
                    Convert
                  </strong>
                </span>
                <span style={{ fontWeight: "700", color: "#F5B544" }}>
                  41
                </span>
              </div>
              <div style={{ height: "8px", borderRadius: "10px", background: "rgba(238,247,233,0.1)" }}>
                <div className="mg-bar" style={{ width: "41%", height: "8px", borderRadius: "10px", background: "#F5B544" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: "#CFE0D4" }}>
                <span>
                  <strong style={{ color: "#FFFFFF" }}>
                    Automate
                  </strong>
                </span>
                <span style={{ fontWeight: "700", color: "#F08A6C" }}>
                  18
                </span>
              </div>
              <div style={{ height: "8px", borderRadius: "10px", background: "rgba(238,247,233,0.1)" }}>
                <div className="mg-bar" style={{ width: "18%", height: "8px", borderRadius: "10px", background: "#F08A6C" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: "#CFE0D4" }}>
                <span>
                  <strong style={{ color: "#FFFFFF" }}>
                    Scale
                  </strong>
                </span>
                <span style={{ fontWeight: "700", color: "#F5B544" }}>
                  35
                </span>
              </div>
              <div style={{ height: "8px", borderRadius: "10px", background: "rgba(238,247,233,0.1)" }}>
                <div className="mg-bar" style={{ width: "35%", height: "8px", borderRadius: "10px", background: "#F5B544" }} />
              </div>
            </div>
            <div style={{ borderTop: "1px solid rgba(238,247,233,0.14)", paddingTop: "18px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#0A1F14", background: "#F08A6C", padding: "4px 9px", borderRadius: "10px", whiteSpace: "nowrap" }}>
                Biggest leak
              </span>
              <span style={{ fontSize: "15px", lineHeight: "1.45", color: "#FFFFFF" }}>
                {leakText}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
