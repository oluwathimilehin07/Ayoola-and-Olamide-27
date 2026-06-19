"use client";

import React from "react";
import { T } from "../seating-context";

interface Milestone {
  title: string;
  date: string;
  description: string;
  imageSrc: string;
}

const MILESTONES: Milestone[] = [
  {
    title: "How We Met",
    date: "August 14th, 2021",
    description: "It began with a chance encounter at a quiet coffee house in Lagos. A shared conversation about art and music turned into hours of laughter, marking the start of a beautiful connection.",
    imageSrc: "/how_we_met.png",
  },
  {
    title: "The Proposal",
    date: "December 24th, 2025",
    description: "Under a canopy of fairy lights and flowers, Ayoola asked Olamide to begin their forever. Surrounded by close family, she said a joyful yes.",
    imageSrc: "/proposal.png",
  },
];

export default function JourneyPage() {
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
        .journey-scroll-container {
          padding: 32px 24px 40px;
          max-width: 600px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }
        @media (max-width: 600px) {
          .journey-scroll-container {
            padding: 20px 16px 32px !important;
          }
          .journey-header-title {
            font-size: 28px !important;
          }
          .journey-milestone-card {
            flex-direction: column !important;
            gap: 16px !important;
            padding: 20px 16px !important;
          }
          .journey-image-container {
            width: 100% !important;
            max-width: 100% !important;
          }
        }
      ` }} />

      <div className="journey-scroll-container">
        {/* Header Canvas */}
        <div
          style={{
            background: T.surface,
            border: `1px solid ${T.lilacLight}`,
            borderRadius: 6,
            padding: "36px 28px",
            boxShadow: "0 10px 30px rgba(107, 101, 119, 0.03)",
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          <h2
            className="journey-header-title"
            style={{
              fontFamily: T.serif,
              fontSize: 34,
              fontWeight: 400,
              color: T.ink,
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            Our Story & Memories
          </h2>
          <div
            style={{
              width: 36,
              height: 1,
              background: T.beigeD,
              margin: "0 auto 18px",
            }}
          />
          <p
            style={{
              fontFamily: T.serif,
              fontSize: 14,
              fontStyle: "italic",
              color: T.inkMuted,
              lineHeight: 1.65,
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            "To our beloved family and friends, thank you for walking this path with us. Your love, prayers, and laughter have shaped our lives, and we are deeply honored to celebrate the beginning of our forever alongside you."
          </p>
        </div>

        {/* Timeline Stack */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {MILESTONES.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className="journey-milestone-card"
                style={{
                  background: T.surface,
                  border: `1px solid ${T.lilacLight}`,
                  borderRadius: 6,
                  padding: "24px 28px",
                  boxShadow: "0 10px 30px rgba(107, 101, 119, 0.03)",
                  display: "flex",
                  flexDirection: isEven ? "row" : "row-reverse",
                  alignItems: "center",
                  gap: 24,
                  boxSizing: "border-box",
                }}
              >
                {/* Text Block */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 9,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: T.beigeD,
                      fontWeight: 500,
                    }}
                  >
                    {item.date}
                  </p>
                  <h3
                    style={{
                      fontFamily: T.serif,
                      fontSize: 22,
                      fontWeight: 400,
                      color: T.ink,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 12,
                      color: T.inkMuted,
                      lineHeight: 1.6,
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Aspect-Ratio Image Container */}
                <div
                  className="journey-image-container"
                  style={{
                    width: "45%",
                    maxWidth: 220,
                    aspectRatio: "4/3",
                    borderRadius: 8,
                    background: "#F5F2EB",
                    border: "1px solid rgba(26, 22, 37, 0.05)",
                    overflow: "hidden",
                    position: "relative",
                    flexShrink: 0,
                  }}
                >
                  {/* Image source loading illustration */}
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
