"use client";

import { T } from "../seating-context";

export default function RegistryPage() {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
        background: T.canvas,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 440,
          background: T.surface,
          border: `1px solid ${T.lilacLight}`,
          borderRadius: 6,
          padding: "40px 32px 36px",
          boxShadow: "0 12px 40px rgba(107, 101, 119, 0.05)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Monogram */}
        <div style={{ position: "relative", width: 90, height: 36, userSelect: "none", marginBottom: 16 }}>
          <span style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 16, top: -4, lineHeight: 1 }}>A</span>
          <span style={{ fontFamily: T.serif, fontSize: 22, fontStyle: "italic", fontWeight: 300, color: "#B6904E", position: "absolute", left: 37, top: 4, zIndex: 2, lineHeight: 1 }}>&</span>
          <span style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 49, top: -4, lineHeight: 1 }}>O</span>
        </div>

        <p style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkFaint, marginBottom: 28, borderBottom: `1px solid ${T.lilacLight}`, paddingBottom: 10, width: "100%" }}>
          Cash Gift Registry
        </p>

        <h2 style={{ fontFamily: T.serif, fontSize: 28, fontWeight: 400, color: T.ink, marginBottom: 16, lineHeight: 1.2 }}>
          Gift the Couple
        </h2>

        <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted, lineHeight: 1.65, marginBottom: 28, maxWidth: 340 }}>
          Your love and presence are the greatest gifts. However, should you wish to bless the couple, kindly use any of the options below.
        </p>

        {/* Bank Account Card */}
        <div
          style={{
            width: "100%",
            background: "#FCF9F2",
            border: "2px double #C9B99A",
            borderRadius: 4,
            padding: "24px 20px",
            marginBottom: 16,
          }}
        >
          <p style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: T.beigeD, marginBottom: 14 }}>
            Bank Transfer
          </p>
          <p style={{ fontFamily: T.serif, fontSize: 20, fontWeight: 400, color: T.ink, marginBottom: 4 }}>
            Ayoola & Olamide
          </p>
          <p style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 500, color: T.ink, letterSpacing: "0.08em", marginBottom: 4 }}>
            012 345 6789
          </p>
          <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted }}>
            GTBank · Savings
          </p>
        </div>

        {/* Additional Option */}
        <div
          style={{
            width: "100%",
            background: T.canvas,
            border: `1px solid ${T.lilacLight}`,
            borderRadius: 4,
            padding: "18px 20px",
          }}
        >
          <p style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkFaint, marginBottom: 8 }}>
            Digital Option
          </p>
          <p style={{ fontFamily: T.sans, fontSize: 13, color: T.inkMuted, lineHeight: 1.5 }}>
            You may also send gifts via Paystack, Flutterwave, or any other platform. Contact the hosts for details.
          </p>
        </div>
      </div>
    </div>
  );
}
