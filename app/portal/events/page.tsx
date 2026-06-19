"use client";

import React, { useState } from "react";
import { T } from "../seating-context";

interface ProgramItem {
  time: string;
  title: string;
  subtitle?: string;
}

const PROGRAM_ITEMS: ProgramItem[] = [
  { time: "11:00 AM", title: "Holy Matrimony", subtitle: "Cathedral chapel exchange of vows" },
  { time: "01:30 PM", title: "Arrival of Guests", subtitle: "Euphoria Event Place reception reception reception hall" },
  { time: "02:00 PM", title: "Grand Reception Entry", subtitle: "Welcoming the newly wedded couple" },
  { time: "03:30 PM", title: "Toasting & Cake Cutting", subtitle: "Speeches, champagne toast, and cutting the cake" },
  { time: "05:00 PM", title: "Afterparty Commences", subtitle: "Dancefloor open, music by the DJ, late night snacks" },
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<"program" | "menu">("program");

  return (
    <div
      style={{
        flex: 1,
        background: T.canvas,
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .events-container {
          padding: 32px 24px 40px;
          max-width: 520px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .events-tab-btn {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 16px;
          font-family: ${T.sans};
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          border-bottom: 2px solid transparent;
        }
        @media (max-width: 600px) {
          .events-container {
            padding: 20px 16px 32px !important;
          }
          .menu-title-header {
            font-size: 26px !important;
          }
          .menu-item-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      ` }} />

      <div className="events-container">
        {/* Tab switcher */}
        <div
          style={{
            display: "flex",
            background: T.surface,
            border: `1px solid ${T.lilacLight}`,
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 4px 12px rgba(107, 101, 119, 0.02)",
          }}
        >
          <button
            className="events-tab-btn"
            onClick={() => setActiveTab("program")}
            style={{
              color: activeTab === "program" ? T.ink : T.inkMuted,
              fontWeight: activeTab === "program" ? 600 : 400,
              borderBottomColor: activeTab === "program" ? T.beigeD : "transparent",
              background: activeTab === "program" ? "#FAF9FC" : "transparent",
            }}
          >
            Itinerary
          </button>
          <button
            className="events-tab-btn"
            onClick={() => setActiveTab("menu")}
            style={{
              color: activeTab === "menu" ? T.ink : T.inkMuted,
              fontWeight: activeTab === "menu" ? 600 : 400,
              borderBottomColor: activeTab === "menu" ? T.beigeD : "transparent",
              background: activeTab === "menu" ? "#FAF9FC" : "transparent",
            }}
          >
            Feast Menu
          </button>
        </div>

        {/* Tab content rendering */}
        {activeTab === "program" ? (
          /* SECTION A: ITINERARY */
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.lilacLight}`,
              borderRadius: 6,
              padding: "32px 24px",
              boxShadow: "0 10px 30px rgba(107, 101, 119, 0.03)",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h3
                style={{
                  fontFamily: T.serif,
                  fontSize: 26,
                  fontWeight: 400,
                  color: T.ink,
                  marginBottom: 6,
                }}
              >
                The Celebration Itinerary
              </h3>
              <p
                style={{
                  fontFamily: T.sans,
                  fontSize: 10,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: T.beigeD,
                }}
              >
                April 3rd, 2027
              </p>
            </div>

            {/* Program Timeline Stack */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {PROGRAM_ITEMS.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: 16,
                    alignItems: "flex-start",
                    position: "relative",
                  }}
                >
                  {/* Time badge indicator */}
                  <span
                    style={{
                      fontFamily: T.sans,
                      fontSize: 9,
                      fontWeight: 500,
                      color: T.beigeD,
                      background: "#F5F2EB",
                      border: "1px solid rgba(201, 185, 154, 0.3)",
                      borderRadius: 3,
                      padding: "4px 8px",
                      letterSpacing: "0.05em",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {item.time}
                  </span>

                  {/* Program text content */}
                  <div>
                    <h4
                      style={{
                        fontFamily: T.sans,
                        fontSize: 13,
                        fontWeight: 600,
                        color: T.ink,
                        marginBottom: 2,
                      }}
                    >
                      {item.title}
                    </h4>
                    {item.subtitle && (
                      <p
                        style={{
                          fontFamily: T.sans,
                          fontSize: 11,
                          color: T.inkMuted,
                          lineHeight: 1.4,
                        }}
                      >
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* SECTION B: FOOD MENU */
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.lilacLight}`,
              borderRadius: 6,
              padding: "32px 24px",
              boxShadow: "0 10px 30px rgba(107, 101, 119, 0.03)",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <h3
                className="menu-title-header"
                style={{
                  fontFamily: T.serif,
                  fontSize: 28,
                  fontWeight: 400,
                  color: T.ink,
                  marginBottom: 6,
                }}
              >
                The Wedding Feast Menu
              </h3>
              <p
                style={{
                  fontFamily: T.sans,
                  fontSize: 9,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: T.beigeD,
                }}
              >
                Fine Dining Reception Selection
              </p>
            </div>

            {/* Restaurant-style Menu container wrapper */}
            <div
              style={{
                border: "2px double #C9B99A",
                borderRadius: 4,
                padding: "24px 20px",
                background: "#FCF9F2",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              {/* Category 1 */}
              <div>
                <p
                  style={{
                    fontFamily: T.sans,
                    fontSize: 9,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: T.beigeD,
                    borderBottom: "1px solid rgba(201, 185, 154, 0.3)",
                    paddingBottom: 6,
                    marginBottom: 12,
                    fontWeight: 500,
                  }}
                >
                  Hors d'oeuvres / Appetizers
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Moin-Moin Soufflé
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Delicate steamed bean cake infused with fresh herbs and seafood.
                    </p>
                  </div>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Gourmet Peppered Snails
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Sautéed forest snails tossed in spicy habanero bell-pepper glaze.
                    </p>
                  </div>
                </div>
              </div>

              {/* Category 2 */}
              <div>
                <p
                  style={{
                    fontFamily: T.sans,
                    fontSize: 9,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: T.beigeD,
                    borderBottom: "1px solid rgba(201, 185, 154, 0.3)",
                    paddingBottom: 6,
                    marginBottom: 12,
                    fontWeight: 500,
                  }}
                >
                  Main Entrées
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Smoked Party Jollof
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Rich firewood-infused rice cooked in fresh plum tomato and sweet pepper stock.
                    </p>
                  </div>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Amala Elegusi / Gbegiri Hub
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Traditional black yam flour dough served with delicious bean soup and melon soup.
                    </p>
                  </div>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Grilled Croaker with Truffle Yam Fries
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Flame-grilled ocean croaker fish paired with crisp truffle yam sticks.
                    </p>
                  </div>
                </div>
              </div>

              {/* Category 3 */}
              <div>
                <p
                  style={{
                    fontFamily: T.sans,
                    fontSize: 9,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: T.beigeD,
                    borderBottom: "1px solid rgba(201, 185, 154, 0.3)",
                    paddingBottom: 6,
                    marginBottom: 12,
                    fontWeight: 500,
                  }}
                >
                  Desserts & Refreshments
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Traditional Milk Cake
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Tres leches style vanilla cake soaked in sweet cream milks.
                    </p>
                  </div>
                  <div>
                    <h5 style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 500, color: T.ink }}>
                      Signature Craft Cocktails
                    </h5>
                    <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkMuted }}>
                      Bespoke mocktails and cocktails curated exclusively by the lead mixologist.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
