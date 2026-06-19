"use client";

import { useSeating, T, getCategoryBadgeStyles } from "../seating-context";

export default function InvitationPage() {
  const { guests, mounted, userEmail } = useSeating();

  if (!mounted) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: T.canvas }}>
        <p style={{ fontFamily: T.sans, color: T.inkMuted }}>Loading Invitation…</p>
      </div>
    );
  }

  const guestInfo = guests.find(
    (g) => g.email.trim().toLowerCase() === userEmail.trim().toLowerCase()
  );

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
        overflowY: "auto",
      }}
    >
      {/* Welcome Card */}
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
        {/* Monogram branding */}
        <div style={{ position: "relative", width: 90, height: 36, userSelect: "none", marginBottom: 16 }}>
          <span style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 16, top: -4, lineHeight: 1 }}>A</span>
          <span style={{ fontFamily: T.serif, fontSize: 22, fontStyle: "italic", fontWeight: 300, color: "#B6904E", position: "absolute", left: 37, top: 4, zIndex: 2, lineHeight: 1 }}>&</span>
          <span style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 49, top: -4, lineHeight: 1 }}>O</span>
        </div>

        <p
          style={{
            fontFamily: T.sans,
            fontSize: 9,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: T.inkFaint,
            marginBottom: 28,
            borderBottom: `1px solid ${T.lilacLight}`,
            paddingBottom: 10,
            width: "100%",
          }}
        >
          Guest Invitation Portal
        </p>

        {guestInfo ? (
          <>
            {/* Welcome heading */}
            <p
              style={{
                fontFamily: T.sans,
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: T.inkFaint,
                marginBottom: 6,
              }}
            >
              You are cordially invited
            </p>
            <h2
              style={{
                fontFamily: T.serif,
                fontSize: 32,
                fontWeight: 400,
                color: T.ink,
                marginBottom: 12,
                lineHeight: 1.15,
              }}
            >
              {guestInfo.name}
            </h2>

            {/* Category badge */}
            <div style={{ marginBottom: 32 }}>
              <span
                style={{
                  fontFamily: T.sans,
                  fontSize: 10,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "5px 14px",
                  borderRadius: 3,
                  fontWeight: 500,
                  ...getCategoryBadgeStyles(guestInfo.category),
                }}
              >
                {guestInfo.category}
              </span>
            </div>

            {/* ── Seating Assignment Card ─────────────────────────── */}
            <div
              style={{
                width: "100%",
                background: "#FCF9F2",
                border: "2px double #C9B99A",
                borderRadius: 4,
                padding: "28px 24px",
                marginBottom: 28,
              }}
            >
              {guestInfo.tableId !== null ? (
                /* ── STATE B: Assigned / Table Ready ────────────── */
                <>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 9,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: T.beigeD,
                      marginBottom: 16,
                    }}
                  >
                    Your Reserved Seat
                  </p>

                  {/* Big table + seat reveal */}
                  <h3
                    style={{
                      fontFamily: T.serif,
                      fontSize: 38,
                      fontWeight: 400,
                      color: T.ink,
                      lineHeight: 1.1,
                      marginBottom: 6,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Table T{guestInfo.tableId}
                    <span
                      style={{
                        display: "inline-block",
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: T.beigeD,
                        margin: "0 14px",
                        verticalAlign: "middle",
                      }}
                    />
                    Seat S{guestInfo.seatNumber}
                  </h3>

                  {/* Thin accent rule */}
                  <div
                    style={{
                      width: 48,
                      height: 1,
                      background: "#D4B26F",
                      margin: "16px auto",
                    }}
                  />

                  <p
                    style={{
                      fontFamily: T.serif,
                      fontSize: 14,
                      fontStyle: "italic",
                      color: T.inkMuted,
                      lineHeight: 1.65,
                      maxWidth: 320,
                      margin: "0 auto",
                    }}
                  >
                    An usher will guide you directly to Table T{guestInfo.tableId} upon your arrival at Euphoria Event Place.
                  </p>
                </>
              ) : (
                /* ── STATE A: Unassigned / Processing ───────────── */
                <>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 9,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: T.inkMuted,
                      marginBottom: 16,
                    }}
                  >
                    Seating Assignment
                  </p>

                  <h3
                    style={{
                      fontFamily: T.serif,
                      fontSize: 26,
                      fontWeight: 400,
                      color: T.inkMuted,
                      fontStyle: "italic",
                      marginBottom: 14,
                      lineHeight: 1.2,
                    }}
                  >
                    Under Coordination
                  </h3>

                  {/* Thin accent rule */}
                  <div
                    style={{
                      width: 32,
                      height: 1,
                      background: T.lilacMid,
                      margin: "0 auto 14px",
                    }}
                  />

                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 12,
                      color: T.inkMuted,
                      lineHeight: 1.65,
                      maxWidth: 300,
                      margin: "0 auto",
                    }}
                  >
                    Your table arrangement is being finalized. Please check back shortly or contact the hosts.
                  </p>
                </>
              )}
            </div>

            {/* Event Details */}
            <div
              style={{
                width: "100%",
                padding: "18px 20px",
                background: T.canvas,
                border: `1px solid ${T.lilacLight}`,
                borderRadius: 4,
                marginBottom: 8,
              }}
            >
              <p style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkFaint, marginBottom: 8 }}>
                Event Details
              </p>
              <p style={{ fontFamily: T.serif, fontSize: 16, color: T.ink, lineHeight: 1.5 }}>
                April 3rd, 2027
              </p>
              <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted }}>
                Euphoria Event Place, Ikeja, Lagos
              </p>
            </div>
          </>
        ) : (
          /* ── No guest record found ─────────────────────────── */
          <>
            <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted, lineHeight: 1.6, marginBottom: 24 }}>
              Welcome! You are logged in as: <br />
              <strong style={{ color: T.ink }}>{userEmail}</strong>
            </p>
            <div
              style={{
                width: "100%",
                background: "#FCF9F2",
                border: "2px double #C9B99A",
                borderRadius: 4,
                padding: "22px 20px",
                marginBottom: 28,
              }}
            >
              <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted, lineHeight: 1.55 }}>
                Your RSVP is currently pending coordinator review. Please verify your registration details with the organizers.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
