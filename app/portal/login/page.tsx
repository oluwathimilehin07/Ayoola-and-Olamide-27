"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_EMAIL } from "../seating-context";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();
    localStorage.setItem("userEmail", normalizedEmail);
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    if (normalizedEmail === ADMIN_EMAIL) {
      router.push("/portal/seating");
    } else {
      router.push("/portal/invitation");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #F9F6FF 0%, #FDFCFE 60%, #F3EFF9 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#FFFFFF",
          border: "1px solid #EDE8F5",
          borderRadius: 4,
          padding: "40px 36px",
          boxShadow: "0 10px 30px rgba(107, 101, 119, 0.03)",
        }}
      >
        {/* Branding / Monogram */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{ position: "relative", width: 90, height: 36, userSelect: "none" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 16, top: -4, lineHeight: 1 }}>A</span>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, fontStyle: "italic", fontWeight: 300, color: "#B6904E", position: "absolute", left: 37, top: 4, zIndex: 2, lineHeight: 1 }}>&</span>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 49, top: -4, lineHeight: 1 }}>O</span>
            </div>
          </div>
          <p style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#B4ADBF" }}>
            Guest & Admin Portal
          </p>
        </div>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#6B6577" }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ayoola-olamide.com"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: 15,
                color: "#1A1625",
                background: "#FFFFFF",
                border: "1px solid #D4C9EC",
                borderRadius: 3,
                padding: "12px 14px",
                outline: "none",
                width: "100%",
                boxSizing: "border-box",
              }}
            />
            {error && (
              <span style={{ fontSize: 11, color: "#C9B99A", marginTop: 4 }}>
                {error}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 8,
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#1A1625",
              background: loading ? "#EDE8F5" : "#E8DFD0",
              border: "1px solid #C9B99A",
              borderRadius: 3,
              padding: "15px 28px",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background 0.2s",
              width: "100%",
            }}
          >
            {loading ? "Verifying…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
