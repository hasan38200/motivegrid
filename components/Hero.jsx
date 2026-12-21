"use client";

import { useState, Fragment } from "react";
import { useModel } from "./ModelProvider";
import FlipText from "./FlipText";

export default function Hero() {
  const { model, setModel } = useModel();
  const [done, setDone] = useState(false);
  const s1 = !done;
  const models = ["Lead-based", "E-commerce"].map((label) => ({ label, sel: model === label, uns: model !== label, pick: () => setModel(label) }));
  const next = (e) => {
    const fields = e.currentTarget.closest("#apply").querySelectorAll("input, select");
    const bad = Array.from(fields).find((x) => !x.checkValidity());
    if (bad) return bad.reportValidity();
    setDone(true);
  };
  const restart = () => setDone(false);
  return (
    <section id="top" style={{ backgroundColor: "#0A1F14", backgroundImage: "linear-gradient(rgba(163,230,53,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.06) 1px, transparent 1px)", backgroundSize: "56px 56px" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", left: "260px", bottom: "-160px", width: "1300px", maxWidth: "none", height: "auto", opacity: "0.22", pointerEvents: "none" }}>
        <g>
          <path className="mg-trace" pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="4" strokeLinecap="round" />
          <circle cx="30" cy="372" r="9" fill="#A3E635" />
          <circle className="mg-dot" cx="1168" cy="30" r="14" fill="#A3E635" />
        </g>
      </svg>
      <div className="mg-float" aria-hidden="true" style={{ position: "absolute", left: "44%", top: "6%", zIndex: "0", display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "rgba(238,247,233,0.08)", border: "1px solid rgba(238,247,233,0.18)", backdropFilter: "blur(6px)", boxShadow: "0 14px 36px rgba(0,0,0,0.3)", animationName: "mgDrift1", whiteSpace: "nowrap" }}>
        <span style={{ width: "30px", height: "30px", borderRadius: "8px", background: "#A3E635", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
            <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0A1F14" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="4" cy="16" r="2.6" fill="#0A1F14" />
            <circle cx="35.5" cy="4" r="3.6" fill="#0A1F14" />
          </svg>
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <span style={{ fontSize: "14px", fontWeight: "700", color: "#FFFFFF" }}>
            Call booked
          </span>
          <span style={{ fontSize: "12px", color: "#B9CDBF" }}>
            Lead-based funnel
          </span>
        </span>
      </div>
      <div className="mg-float" aria-hidden="true" style={{ position: "absolute", left: "40%", bottom: "3%", zIndex: "0", display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "rgba(238,247,233,0.08)", border: "1px solid rgba(238,247,233,0.18)", backdropFilter: "blur(6px)", boxShadow: "0 14px 36px rgba(0,0,0,0.3)", animationName: "mgDrift2", whiteSpace: "nowrap" }}>
        <span style={{ width: "30px", height: "30px", borderRadius: "8px", background: "#F5B544", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
            <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0A1F14" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="4" cy="16" r="2.6" fill="#0A1F14" />
            <circle cx="35.5" cy="4" r="3.6" fill="#0A1F14" />
          </svg>
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <span style={{ fontSize: "14px", fontWeight: "700", color: "#FFFFFF" }}>
            Cart recovered
          </span>
          <span style={{ fontSize: "12px", color: "#B9CDBF" }}>
            E-commerce flow
          </span>
        </span>
      </div>
      <div className="mg-float" aria-hidden="true" style={{ position: "absolute", right: "1.5%", bottom: "2%", zIndex: "0", display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "rgba(238,247,233,0.08)", border: "1px solid rgba(238,247,233,0.18)", backdropFilter: "blur(6px)", boxShadow: "0 14px 36px rgba(0,0,0,0.3)", animationName: "mgDrift4", whiteSpace: "nowrap" }}>
        <span style={{ width: "30px", height: "30px", borderRadius: "8px", background: "#8FD3B0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
            <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#0A1F14" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="4" cy="16" r="2.6" fill="#0A1F14" />
            <circle cx="35.5" cy="4" r="3.6" fill="#0A1F14" />
          </svg>
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <span style={{ fontSize: "14px", fontWeight: "700", color: "#FFFFFF" }}>
            Pipeline synced
          </span>
          <span style={{ fontSize: "12px", color: "#B9CDBF" }}>
            CRM + ads + inbox
          </span>
        </span>
      </div>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center", paddingTop: "64px", paddingBottom: "72px" }}>
        <div style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A3E635" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#A3E635" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#A3E635" />
              <circle cx="35.5" cy="4" r="3.6" fill="#A3E635" />
            </svg>
            {"For founders & product owners · USA, UK & Middle East"}
          </p>
          <h1 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(36px, 4.1vw, 52px)", fontWeight: "700", lineHeight: "1.12", letterSpacing: "0", color: "#FFFFFF" }}>
            <span className="mg-l">
              <span>
                Your next 100 customers
              </span>
            </span>
            <span className="mg-l">
              <span>
                {"are "}
                <span style={{ color: "#A3E635" }}>
                  already on your site.
                </span>
              </span>
            </span>
          </h1>
          <p style={{ margin: "0", maxWidth: "540px", fontSize: "20px", lineHeight: "1.6", color: "#CFE0D4" }}>
            {"A free 30-minute "}
            <strong style={{ color: "#FFFFFF", fontWeight: "600" }}>
              Growth Leak Audit
            </strong>
            {" shows where they slip away and maps your path to "}
            <strong style={{ color: "#A3E635", fontWeight: "600" }}>
              scaling within 90 days
            </strong>
            .
          </p>
          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            <div style={{ display: "flex" }}>
              <img src="/assets_faraz.jpg" alt="" width="40" height="40" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "2px solid #0A1F14", marginLeft: "0" }} />
              <img src="/assets_saba.jpg" alt="" width="40" height="40" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "2px solid #0A1F14", marginLeft: "-10px" }} />
              <img src="/assets_fakhar.jpg" alt="" width="40" height="40" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "2px solid #0A1F14", marginLeft: "-10px" }} />
            </div>
            <span style={{ fontSize: "15px", lineHeight: "1.45", color: "#CFE0D4" }}>
              Every audit is run by a founder,
              <br />
              <strong style={{ color: "#FFFFFF", fontWeight: "600" }}>
                not handed to an account manager.
              </strong>
            </span>
          </div>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: "0" }}>
          <div id="apply" style={{ background: "#FFFFFF", borderRadius: "10px", padding: "28px", display: "flex", flexDirection: "column", gap: "18px", boxShadow: "0 24px 60px rgba(0,0,0,0.25)" }}>
            {s1 && (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "24px", fontWeight: "600", color: "#0A1F14" }}>
                    Claim your free audit
                  </h2>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="fname" style={{ fontSize: "15px", fontWeight: "600", color: "#0A1F14" }}>
                        First name
                      </label>
                      <input id="fname" type="text" required autoComplete="given-name" placeholder="e.g. Sarah" style={{ minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid #B8C7BC", fontSize: "16px", fontFamily: "Inter, sans-serif", color: "#0A1F14", background: "#FFFFFF" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="email" style={{ fontSize: "15px", fontWeight: "600", color: "#0A1F14" }}>
                        Work email
                      </label>
                      <input id="email" type="email" required autoComplete="email" placeholder="you@company.com" style={{ minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid #B8C7BC", fontSize: "16px", fontFamily: "Inter, sans-serif", color: "#0A1F14", background: "#FFFFFF" }} />
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="site" style={{ fontSize: "15px", fontWeight: "600", color: "#0A1F14" }}>
                      Website or store URL
                    </label>
                    <input id="site" type="text" required autoComplete="url" placeholder="yourcompany.com" style={{ minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid #B8C7BC", fontSize: "16px", fontFamily: "Inter, sans-serif", color: "#0A1F14", background: "#FFFFFF" }} />
                  </div>
                  <fieldset style={{ margin: "0", padding: "0", border: "0", display: "flex", flexDirection: "column" }}>
                    <legend style={{ fontSize: "15px", fontWeight: "600", color: "#0A1F14", marginBottom: "10px" }}>
                      Business model
                    </legend>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                      {models.map((o) => (
                        <Fragment key={o.label}>
                          {o.sel && (
                            <>
                              <button type="button" onClick={o.pick} aria-pressed="true" style={{ minHeight: "50px", padding: "10px 14px", borderRadius: "10px", border: "2px solid #0B7A45", background: "#EEF7E9", color: "#0A1F14", fontSize: "15px", fontWeight: "600", fontFamily: "Inter, sans-serif", cursor: "pointer", textAlign: "left" }}>
                                {o.label}
                              </button>
                            </>
                          )}
                          {o.uns && (
                            <>
                              <button type="button" onClick={o.pick} aria-pressed="false" style={{ minHeight: "50px", padding: "10px 14px", borderRadius: "10px", border: "1px solid #B8C7BC", background: "#FFFFFF", color: "#2E3B33", fontSize: "15px", fontWeight: "500", fontFamily: "Inter, sans-serif", cursor: "pointer", textAlign: "left" }}>
                                {o.label}
                              </button>
                            </>
                          )}
                        </Fragment>
                      ))}
                    </div>
                  </fieldset>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="rev" style={{ fontSize: "15px", fontWeight: "600", color: "#0A1F14" }}>
                        Monthly revenue
                      </label>
                      <select id="rev" required style={{ minHeight: "50px", padding: "0 12px", borderRadius: "10px", border: "1px solid #B8C7BC", fontSize: "16px", fontFamily: "Inter, sans-serif", color: "#0A1F14", background: "#FFFFFF" }}>
                        <option value="">
                          Select
                        </option>
                        <option>
                          Under $10k
                        </option>
                        <option>
                          $10k to $50k
                        </option>
                        <option>
                          $50k to $250k
                        </option>
                        <option>
                          $250k+
                        </option>
                      </select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label htmlFor="role" style={{ fontSize: "15px", fontWeight: "600", color: "#0A1F14" }}>
                        Your role
                      </label>
                      <select id="role" required style={{ minHeight: "50px", padding: "0 12px", borderRadius: "10px", border: "1px solid #B8C7BC", fontSize: "16px", fontFamily: "Inter, sans-serif", color: "#0A1F14", background: "#FFFFFF" }}>
                        <option value="">
                          Select
                        </option>
                        <option>
                          Founder
                        </option>
                        <option>
                          Co-founder
                        </option>
                        <option>
                          Product owner
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: "flex" }}>
                    <button type="button" onClick={next} style={{ flex: "1", minHeight: "52px", border: "0", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontSize: "16px", fontWeight: "700", fontFamily: "Inter, sans-serif", cursor: "pointer", padding: "0 24px" }} aria-label="Get my free audit">
                      <FlipText text={"Get my free audit"} />
                      {" "}
                      <span aria-hidden="true">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}
            {done && (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start" }}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                    <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B7A45" opacity="0.18" />
                    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0B7A45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "28px", fontWeight: "700", color: "#0A1F14" }}>
                    Application received
                  </h2>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#2E3B33" }}>
                    Choose a slot that suits you. Your audit prep starts today.
                  </p>
                  <a href="#" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", borderRadius: "10px", background: "#0A1F14", color: "#A3E635", fontWeight: "700", textDecoration: "none" }}>
                    Pick a time →
                  </a>
                  <button type="button" onClick={restart} style={{ border: "0", background: "none", padding: "8px 0", color: "#0B7A45", fontSize: "15px", fontWeight: "600", cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
                    Edit my answers
                  </button>
                </div>
              </>
            )}
            <p style={{ margin: "0", display: "flex", gap: "8px", alignItems: "center", fontSize: "14px", color: "#4E5E54" }}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="#4E5E54" strokeWidth="2" />
                <path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="#4E5E54" strokeWidth="2" />
              </svg>
              Under a minute. Your details stay private.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
