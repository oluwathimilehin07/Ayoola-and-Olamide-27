"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSeating, T, getCategoryBadgeStyles, Guest } from "../seating-context";

export default function GuestWelcomePage() {
  const { guests, mounted } = useSeating();
  const [email, setEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("userEmail");
      if (!stored) {
        router.replace("/portal/login");
      } else {
        setEmail(stored);
      }
    }
  }, [router]);

  if (!mounted || !email) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: T.canvas }}>
        <p style={{ fontFamily: T.sans, color: T.inkMuted }}>Loading Invitation...</p>
      </div>
    );
  }

  // Find guest details by matching email address
  const guestInfo = guests.find(
    (g) => g.email.trim().toLowerCase() === email.trim().toLowerCase()
  );

  const handleSignOut = () => {
    localStorage.removeItem("userEmail");
    router.push("/portal/login");
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 58px)",
        background: T.canvas,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: T.surface,
          border: "1px solid #EDE8F5",
          borderRadius: 4,
          padding: "36px 28px",
          boxShadow: "0 10px 30px rgba(107, 101, 119, 0.04)",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Monogram branding */}
        <div style={{ position: "relative", width: 90, height: 36, userSelect: "none", marginBottom: 12 }}>
          <span
            style={{
              fontFamily: T.serif,
              fontSize: 34,
              fontWeight: 500,
              color: "#C49A45",
              position: "absolute",
              left: 16,
              top: -4,
              lineHeight: 1,
            }}
          >
            A
          </span>
          <span
            style={{
              fontFamily: T.serif,
              fontSize: 22,
              fontStyle: "italic",
              fontWeight: 300,
              color: "#B6904E",
              position: "absolute",
              left: 37,
              top: 4,
              zIndex: 2,
              lineHeight: 1,
            }}
          >
            &
          </span>
          <span
            style={{
              fontFamily: T.serif,
              fontSize: 34,
              fontWeight: 500,
              color: "#C49A45",
              position: "absolute",
              left: 49,
              top: -4,
              lineHeight: 1,
            }}
          >
            O
          </span>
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
            paddingBottom: 8,
            width: "100%",
          }}
        >
          Guest RSVP Portal
        </p>

        {guestInfo ? (
          <>
            <p
              style={{
                fontFamily: T.sans,
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: T.inkMuted,
                marginBottom: 6,
              }}
            >
              Welcome
            </p>
            <h2
              style={{
                fontFamily: T.serif,
                fontSize: 28,
                fontWeight: 400,
                color: T.ink,
                marginBottom: 10,
                lineHeight: 1.2,
              }}
            >
              {guestInfo.name}
            </h2>

            {/* Category badge */}
            <div style={{ marginBottom: 28 }}>
              <span
                style={{
                  fontFamily: T.sans,
                  fontSize: 10,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  padding: "4px 10px",
                  borderRadius: 3,
                  fontWeight: 500,
                  ...getCategoryBadgeStyles(guestInfo.category),
                }}
              >
                {guestInfo.category}
              </span>
            </div>

            {/* Seating Assignment card */}
            <div
              style={{
                width: "100%",
                background: "#FCF9F2", // vintage paper background
                border: "2px double #C9B99A",
                borderRadius: 4,
                padding: "24px 20px",
                marginBottom: 24,
                boxSizing: "border-box",
              }}
            >
              {guestInfo.tableId !== null ? (
                <>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 10,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: T.inkMuted,
                      marginBottom: 12,
                    }}
                  >
                    Your Seating Assignment
                  </p>
                  <h3
                    style={{
                      fontFamily: T.serif,
                      fontSize: 32,
                      fontWeight: 400,
                      color: "#C49A45",
                      lineHeight: 1.1,
                      marginBottom: 12,
                    }}
                  >
                    Table T{guestInfo.tableId}
                  </h3>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 14,
                      fontWeight: 500,
                      color: T.ink,
                      marginBottom: 12,
                    }}
                  >
                    Seat S{guestInfo.seatNumber}
                  </p>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 12,
                      color: T.inkMuted,
                      lineHeight: 1.5,
                    }}
                  >
                    Please find this table inside the banquet reception hall. We look forward to celebrating with you!
                  </p>
                </>
              ) : (
                <>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 10,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: T.inkMuted,
                      marginBottom: 12,
                    }}
                  >
                    Seating Assignment
                  </p>
                  <h3
                    style={{
                      fontFamily: T.serif,
                      fontSize: 24,
                      fontWeight: 400,
                      color: T.inkMuted,
                      fontStyle: "italic",
                      marginBottom: 12,
                    }}
                  >
                    Under Coordination
                  </h3>
                  <p
                    style={{
                      fontFamily: T.sans,
                      fontSize: 12,
                      color: T.inkMuted,
                      lineHeight: 1.5,
                    }}
                  >
                    Your table arrangement is being finalized. Please check back shortly or contact the hosts.
                  </p>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <p
              style={{
                fontFamily: T.sans,
                fontSize: 12,
                color: T.inkMuted,
                lineHeight: 1.6,
                marginBottom: 24,
              }}
            >
              Welcome! You are logged in with email: <br />
              <strong style={{ color: T.ink }}>{email}</strong>
            </p>
            <div
              style={{
                width: "100%",
                background: "#FCF9F2",
                border: "2px double #C9B99A",
                borderRadius: 4,
                padding: "20px",
                marginBottom: 28,
                boxSizing: "border-box",
              }}
            >
              <p
                style={{
                  fontFamily: T.sans,
                  fontSize: 12,
                  color: T.inkMuted,
                  lineHeight: 1.5,
                }}
              >
                Your registration is currently pending table coordinator approval. Please verify details with the organizers.
              </p>
            </div>
          </>
        )}

        {/* Action Button */}
        <button
          onClick={handleSignOut}
          style={{
            fontFamily: T.sans,
            fontSize: 11,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: T.inkMuted,
            background: "transparent",
            border: `1px solid ${T.lilacMid}`,
            borderRadius: 3,
            padding: "12px 24px",
            cursor: "pointer",
            width: "100%",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = T.beigeD;
            (e.currentTarget as HTMLButtonElement).style.color = T.ink;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = T.lilacMid;
            (e.currentTarget as HTMLButtonElement).style.color = T.inkMuted;
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
