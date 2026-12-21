"use client";

import { useState } from "react";
import FlipText from "./FlipText";

export default function Calculator() {
  const [v, setV] = useState({ leads: 100, rate: 10, deal: 2000, missed: 30, carts: 300, aov: 60, unrec: 70 });
  const { leads, rate, deal, missed, carts, aov, unrec } = v;
  const set = (k) => (e) => setV((old) => ({ ...old, [k]: e.target.value }));
  const [leadsSet, rateSet, dealSet, missedSet, cartsSet, aovSet, unrecSet] = ["leads", "rate", "deal", "missed", "carts", "aov", "unrec"].map(set);
  const n = (x) => Math.max(0, Number(x) || 0);
  const money = (x) => "$" + Math.round(x).toLocaleString("en-US");
  const leadLost = (n(leads) * n(missed) / 100) * (n(rate) / 100) * n(deal);
  const ecomLost = (n(carts) * n(unrec) / 100) * n(aov);
  const leadMonth = money(leadLost), leadYear = money(leadLost * 12);
  const ecomMonth = money(ecomLost), ecomYear = money(ecomLost * 12);
  return (
    <section id="calc" style={{ backgroundColor: "#0A1F14", backgroundImage: "linear-gradient(rgba(163,230,53,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.06) 1px, transparent 1px)", backgroundSize: "56px 56px" }}>
      <svg className="mg-deco" viewBox="0 0 1200 400" aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-70px", width: "680px", maxWidth: "none", height: "auto", opacity: "0.2", pointerEvents: "none" }}>
        <g>
          <g stroke="#A3E635" strokeWidth="1" opacity="0.35">
            <circle cx="120" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="120" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="120" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="120" cy="390" r="2" fill="#A3E635" stroke="none" />
            <circle cx="280" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="280" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="280" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="280" cy="390" r="2" fill="#A3E635" stroke="none" />
            <circle cx="440" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="440" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="440" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="440" cy="390" r="2" fill="#A3E635" stroke="none" />
            <circle cx="600" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="600" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="600" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="600" cy="390" r="2" fill="#A3E635" stroke="none" />
            <circle cx="760" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="760" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="760" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="760" cy="390" r="2" fill="#A3E635" stroke="none" />
            <circle cx="920" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="920" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="920" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="920" cy="390" r="2" fill="#A3E635" stroke="none" />
            <circle cx="1080" cy="60" r="2" fill="#A3E635" stroke="none" />
            <circle cx="1080" cy="170" r="2" fill="#A3E635" stroke="none" />
            <circle cx="1080" cy="280" r="2" fill="#A3E635" stroke="none" />
            <circle cx="1080" cy="390" r="2" fill="#A3E635" stroke="none" />
          </g>
          <path pathLength="1" d="M30 372C330 372 290 206 600 206S880 34 1166 30" fill="none" stroke="#A3E635" strokeWidth="5" strokeLinecap="round" />
          <circle cx="30" cy="372" r="11" fill="#A3E635" />
          <circle cx="1168" cy="30" r="17" fill="#A3E635" />
        </g>
      </svg>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 28px", boxSizing: "border-box", paddingTop: "44px", paddingBottom: "44px", display: "flex", flexDirection: "column", gap: "36px" }}>
        <div style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", color: "#A3E635" }}>
            <svg viewBox="0 0 40 20" width="34" height="17" aria-hidden="true" style={{ flexShrink: "0" }}>
              <path d="M4 16C13 16 12 10 20 10S28 4 35 4" fill="none" stroke="#A3E635" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="4" cy="16" r="2.6" fill="#A3E635" />
              <circle cx="35.5" cy="4" r="3.6" fill="#A3E635" />
            </svg>
            Revenue at risk
          </p>
          <div className="mg-ink">
            <h2 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "clamp(30px, 3.5vw, 42px)", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0", color: "#FFFFFF" }}>
              What are your leaks costing you?
            </h2>
          </div>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#CFE0D4" }}>
            Pick the calculator that matches your business and enter your numbers. Estimates update as you type, and your audit replaces them with real figures.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "18px" }}>
          <div style={{ borderRadius: "10px", background: "rgba(238,247,233,0.05)", border: "1px solid rgba(238,247,233,0.16)", padding: "30px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#A3E635" }}>
                Lead-based
              </span>
              <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "26px", fontWeight: "700", letterSpacing: "0", color: "#FFFFFF" }}>
                Slow follow-up
              </h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="leads" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Leads per month
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="leads" type="number" min="0" inputMode="decimal" value={leads} onChange={leadsSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    leads
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="rate" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Close rate
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="rate" type="number" min="0" max="100" inputMode="decimal" value={rate} onChange={rateSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    %
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="deal" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Average deal value
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="deal" type="number" min="0" inputMode="decimal" value={deal} onChange={dealSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    $
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="missed" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Leads left waiting 1 hour+
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="missed" type="number" min="0" max="100" inputMode="decimal" value={missed} onChange={missedSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    %
                  </span>
                </div>
              </div>
            </div>
            <div style={{ borderRadius: "10px", background: "#FFFFFF", padding: "24px", display: "flex", flexDirection: "column", gap: "8px", marginTop: "auto" }}>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#4E5E54" }}>
                Estimated revenue slipping away
              </span>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(38px, 4vw, 50px)", fontWeight: "700", lineHeight: "1", letterSpacing: "0", color: "#0A1F14" }}>
                {leadMonth}
                <span style={{ fontSize: "18px", color: "#4E5E54" }}>
                  {" /month"}
                </span>
              </span>
              <span style={{ fontSize: "16px", color: "#2E3B33" }}>
                {"That's "}
                <strong>
                  {leadYear}
                </strong>
                {" a year."}
              </span>
              <span style={{ fontSize: "13px", lineHeight: "1.5", color: "#4E5E54" }}>
                Unanswered leads × close rate × deal value.
              </span>
            </div>
          </div>
          <div style={{ borderRadius: "10px", background: "rgba(238,247,233,0.05)", border: "1px solid rgba(238,247,233,0.16)", padding: "30px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase", color: "#A3E635" }}>
                E-commerce
              </span>
              <h3 style={{ margin: "0", fontFamily: "Outfit, sans-serif", fontSize: "26px", fontWeight: "700", letterSpacing: "0", color: "#FFFFFF" }}>
                Abandoned carts
              </h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="carts" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Abandoned carts per month
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="carts" type="number" min="0" inputMode="decimal" value={carts} onChange={cartsSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    carts
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="aov" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Average order value
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="aov" type="number" min="0" inputMode="decimal" value={aov} onChange={aovSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    $
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="unrec" style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}>
                  Carts with no follow-up
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "50px", padding: "0 14px", borderRadius: "10px", border: "1px solid rgba(238,247,233,0.25)", background: "rgba(238,247,233,0.06)" }}>
                  <input id="unrec" type="number" min="0" max="100" inputMode="decimal" value={unrec} onChange={unrecSet} style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#FFFFFF", fontSize: "18px", fontWeight: "600", fontFamily: "Inter, sans-serif" }} />
                  <span style={{ fontSize: "14px", color: "#B9CDBF" }}>
                    %
                  </span>
                </div>
              </div>
            </div>
            <div style={{ borderRadius: "10px", background: "#FFFFFF", padding: "24px", display: "flex", flexDirection: "column", gap: "8px", marginTop: "auto" }}>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#4E5E54" }}>
                Order value left in unrecovered carts
              </span>
              <span style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(38px, 4vw, 50px)", fontWeight: "700", lineHeight: "1", letterSpacing: "0", color: "#0A1F14" }}>
                {ecomMonth}
                <span style={{ fontSize: "18px", color: "#4E5E54" }}>
                  {" /month"}
                </span>
              </span>
              <span style={{ fontSize: "16px", color: "#2E3B33" }}>
                {"That's "}
                <strong>
                  {ecomYear}
                </strong>
                {" a year."}
              </span>
              <span style={{ fontSize: "13px", lineHeight: "1.5", color: "#4E5E54" }}>
                Unrecovered carts × average order value.
              </span>
            </div>
          </div>
        </div>
        <div>
          <a href="#apply" aria-label="Recover this revenue" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "10px", background: "#A3E635", color: "#0A1F14", fontWeight: "700", fontSize: "16px", textDecoration: "none" }}>
            <FlipText text={"Recover this revenue"} />
            {" "}
            <span aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
