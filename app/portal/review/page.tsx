"use client";

const T = {
  canvas:      "#F7F4FA",
  surface:     "#FFFFFF",
  lilacLight:  "#EDE8F5",
  lilacMid:    "#D4C9EC",
  beige:       "#E8DFD0",
  beigeD:      "#C9B99A",
  ink:         "#1C1A22",
  inkMuted:    "#6B6577",
  inkFaint:    "#B4ADBF",
  serif:       "'Cormorant Garamond', Georgia, serif",
  sans:        "'DM Sans', system-ui, sans-serif",
};

export default function ReviewPage() {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 12,
        padding: 48,
      }}
    >
      <p
        style={{
          fontFamily: T.sans,
          fontSize: 9,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: T.inkFaint,
        }}
      >
        Review Queue
      </p>
      <h2
        style={{
          fontFamily: T.serif,
          fontSize: 32,
          fontWeight: 400,
          color: T.ink,
        }}
      >
        RSVP Submissions
      </h2>
      <p style={{ fontFamily: T.sans, fontSize: 14, color: T.inkMuted }}>
        No pending submissions to review.
      </p>
    </div>
  );
}
