"use client";

/**
 * SITE A — Public RSVP Landing Page
 * Route: /  (app/page.tsx)
 *
 * Design: Airy lilac-white editorial canvas. Cormorant Garamond display serif,
 * DM Sans for form labels. Beige accent buttons. Soft lilac borders.
 */

import { useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  category: string;
};

const INVITATION_CATEGORIES = [
  { value: "", label: "Select your invitation category" },
  { value: "groom_family",    label: "Groom's Family" },
  { value: "bride_family",    label: "Bride's Family" },
  { value: "groom_friends",   label: "Groom's Friends" },
  { value: "bride_friends",   label: "Bride's Friends" },
  { value: "groom_colleague", label: "Groom's Colleague" },
  { value: "bride_colleague", label: "Bride's Colleague" },
];

// ---------------------------------------------------------------------------
// Envelope Animation & Seal
// ---------------------------------------------------------------------------
function EnvelopeAnimation({
  data,
  step,
}: {
  data: FormData | null;
  step: "folding" | "sealed";
}) {
  if (!data) return null;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 560,
        margin: "0 auto",
        perspective: 1000,
        position: "relative",
      }}
    >
      <style>{`
        @keyframes foldFlap {
          0% {
            transform: rotateX(0deg);
            background: #FCF9F2;
          }
          100% {
            transform: rotateX(-180deg);
            background: #EFE6D5;
          }
        }
        @keyframes stampDrop {
          0% {
            transform: translate(-50%, -50%) scale(5);
            opacity: 0;
            filter: drop-shadow(0 20px 20px rgba(0,0,0,0.4));
          }
          70% {
            transform: translate(-50%, -50%) scale(0.9);
            opacity: 1;
            filter: drop-shadow(0 2px 2px rgba(0,0,0,0.1));
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
            filter: drop-shadow(0 6px 12px rgba(166, 43, 43, 0.3));
          }
        }
        @keyframes inkReveal {
          from { opacity: 0; filter: blur(2px); }
          to   { opacity: 1; filter: blur(0); }
        }
        @keyframes envelopeSway {
          0% { transform: translateY(15px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @media (max-width: 600px) {
          .envelope-body {
            padding: 24px 20px !important;
            height: 340px !important;
          }
          .envelope-flap {
            height: 160px !important;
          }
          .wax-seal {
            top: 160px !important;
            width: 58px !important;
            height: 58px !important;
          }
          .stamp-container {
            top: 16px !important;
            right: 16px !important;
            width: 48px !important;
            height: 58px !important;
          }
          .envelope-body h2 {
            font-size: 24px !important;
          }
          .envelope-body p {
            font-size: 11px !important;
          }
        }
      `}</style>

      {/* The Envelope Body */}
      <div
        className="envelope-body"
        style={{
          width: "100%",
          height: 380,
          background: "#FCF9F2",
          border: "1px solid #E3D9C4",
          borderRadius: 4,
          boxShadow: "0 15px 45px rgba(135, 125, 105, 0.08)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "40px",
          boxSizing: "border-box",
          animation: "envelopeSway 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        }}
      >
        {/* Vintage Postage Stamp (Top Right) */}
        <div
          className="stamp-container"
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            width: 55,
            height: 65,
            background: "#EBE3D3",
            border: "2px dashed #C9B99A",
            padding: 4,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(3deg)",
            opacity: step === "sealed" ? 1 : 0,
            transition: "opacity 0.5s ease 0.4s",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              border: "1px solid #C49A45",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "#F7F4FA",
            }}
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 10,
                fontWeight: 700,
                color: "#C49A45",
              }}
            >
              A&O
            </span>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 6,
                color: "#B4ADBF",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              ₦150
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              top: -10,
              left: -10,
              width: 36,
              height: 36,
              border: "1px double rgba(28,26,34,0.15)",
              borderRadius: "50%",
              transform: "rotate(-15deg)",
            }}
          />
        </div>

        {/* Top Flap (Animate Folding) */}
        <div
          className="envelope-flap"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 190,
            background: step === "sealed" ? "#EFE6D5" : "#FCF9F2",
            borderBottom: "1px solid #E3D9C4",
            clipPath: "polygon(0 0, 50% 100%, 100% 0)",
            transformOrigin: "top",
            transform: step === "sealed" ? "rotateX(-180deg)" : "rotateX(0deg)",
            transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), background 0.8s ease",
            zIndex: 10,
          }}
        />

        {/* Stamped Red Wax Seal */}
        {step === "sealed" && (
          <div
            className="wax-seal"
            style={{
              position: "absolute",
              top: 190,
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: "radial-gradient(circle, #C92A2A 0%, #A61C1C 70%, #7E1212 100%)",
              boxShadow: "inset 0 2px 4px rgba(255,255,255,0.2), 0 4px 8px rgba(0,0,0,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "stampDrop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
              zIndex: 20,
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "115%",
                height: "115%",
                borderRadius: "45%",
                border: "4px solid rgba(166, 28, 28, 0.3)",
                transform: "rotate(15deg)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: "110%",
                height: "110%",
                borderRadius: "48%",
                border: "2px solid rgba(166, 28, 28, 0.4)",
                transform: "rotate(-35deg)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1.5px solid rgba(255, 255, 255, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,0,0,0.05)",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#E9C074",
                  textShadow: "0 -1px 0 rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.2)",
                  letterSpacing: "0.02em",
                }}
              >
                A&O
              </span>
            </div>
          </div>
        )}

        {/* Written Ink Address / Guest Name */}
        <div
          style={{
            opacity: step === "sealed" ? 1 : 0,
            animation: step === "sealed" ? "inkReveal 1s ease 0.6s forwards" : "none",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            zIndex: 5,
            borderTop: "1px dashed #E3D9C4",
            paddingTop: 24,
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 14,
              fontStyle: "italic",
              color: "#C49A45",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            RSVP Confirmed for:
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 34,
              fontWeight: 400,
              color: "#1C1A22",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            {data.firstName} {data.lastName}
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 11,
              color: "#6B6577",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Invitation: {data.category === "groom_family" || data.category === "bride_family" ? "Family Section" : "Guest Section"} · {data.email}
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 11,
              color: "#B4ADBF",
              margin: 0,
              marginTop: 4,
            }}
          >
            Your seating allocations are being updated in the portal.
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Form Field wrapper
// ---------------------------------------------------------------------------
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label
        style={{
          fontFamily: "'DM Sans', system-ui, sans-serif",
          fontSize: 10,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#6B6577",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: 18,
  fontStyle: "italic",
  color: "#1C1A22",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid #DBC8A8",
  borderRadius: 0,
  padding: "8px 4px",
  outline: "none",
  transition: "border-color 0.2s",
  width: "100%",
  boxSizing: "border-box",
};

// ---------------------------------------------------------------------------
// RSVP Form
// ---------------------------------------------------------------------------
function RSVPForm({ onSuccess }: { onSuccess: (data: FormData) => void }) {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (!form.category) e.category = "Please select a category";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    onSuccess(form);
  };

  const set = (key: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Name row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Field label="First Name">
          <input
            type="text"
            value={form.firstName}
            onChange={set("firstName")}
            placeholder="Chioma"
            style={{
              ...inputStyle,
              borderColor: errors.firstName ? "#C9B99A" : "#D4C9EC",
            }}
          />
          {errors.firstName && (
            <span style={{ fontSize: 11, color: "#C9B99A" }}>
              {errors.firstName}
            </span>
          )}
        </Field>
        <Field label="Last Name">
          <input
            type="text"
            value={form.lastName}
            onChange={set("lastName")}
            placeholder="Adeyemi"
            style={{
              ...inputStyle,
              borderColor: errors.lastName ? "#C9B99A" : "#D4C9EC",
            }}
          />
          {errors.lastName && (
            <span style={{ fontSize: 11, color: "#C9B99A" }}>
              {errors.lastName}
            </span>
          )}
        </Field>
      </div>

      {/* Email */}
      <Field label="Email Address">
        <input
          type="email"
          value={form.email}
          onChange={set("email")}
          placeholder="you@example.com"
          style={{
            ...inputStyle,
            borderColor: errors.email ? "#C9B99A" : "#D4C9EC",
          }}
        />
        {errors.email && (
          <span style={{ fontSize: 11, color: "#C9B99A" }}>{errors.email}</span>
        )}
      </Field>

      {/* Category */}
      <Field label="Invitation Category">
        <select
          value={form.category}
          onChange={set("category")}
          style={{
            ...inputStyle,
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6577' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 14px center",
            paddingRight: 36,
            cursor: "pointer",
            borderColor: errors.category ? "#C9B99A" : "#D4C9EC",
          }}
        >
          {INVITATION_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value} disabled={c.value === ""}>
              {c.label}
            </option>
          ))}
        </select>
        {errors.category && (
          <span style={{ fontSize: 11, color: "#C9B99A" }}>
            {errors.category}
          </span>
        )}
      </Field>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          marginTop: 8,
          fontFamily: "'DM Sans', system-ui, sans-serif",
          fontSize: 11,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#1C1A22",
          background: loading ? "#EDE8F5" : "#E8DFD0",
          border: "1px solid #C9B99A",
          borderRadius: 3,
          padding: "15px 28px",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "background 0.2s",
          width: "100%",
        }}
      >
        {loading ? "Submitting…" : "Confirm RSVP"}
      </button>

      {/* Intertwined A&O Monogram Logo */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 24 }}>
        <div style={{ position: "relative", width: 80, height: 32, userSelect: "none" }}>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 30,
              fontWeight: 500,
              color: "#C49A45",
              position: "absolute",
              left: 14,
              top: -4,
              lineHeight: 1,
            }}
          >
            A
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 20,
              fontStyle: "italic",
              fontWeight: 300,
              color: "#B6904E",
              position: "absolute",
              left: 33,
              top: 3,
              zIndex: 2,
              lineHeight: 1,
            }}
          >
            &
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 30,
              fontWeight: 500,
              color: "#C49A45",
              position: "absolute",
              left: 44,
              top: -4,
              lineHeight: 1,
            }}
          >
            O
          </span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function RSVPLandingPage() {
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const [animationStep, setAnimationStep] = useState<"form" | "folding" | "sealed">("form");

  const handleSuccess = (data: FormData) => {
    setSubmittedData(data);
    setAnimationStep("folding");
    setTimeout(() => {
      setAnimationStep("sealed");
    }, 700);
  };

  return (
    <div
        style={{
          minHeight: "100vh",
          background: `
            url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.025'/%3E%3C/svg%3E"),
            linear-gradient(160deg, #EFE9F5 0%, #FAF7FC 60%, #E5DCF0 100%)
          `,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ── Top nav bar ──────────────────────────────────────── */}
        <header
          style={{
            borderBottom: "1px solid #EDE8F5",
            padding: "20px 48px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Official Intertwined A&O Monogram Logo */}
          <div style={{ position: "relative", width: 90, height: 36, userSelect: "none" }}>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 34,
                fontWeight: 500,
                color: "#C49A45",
                position: "absolute",
                left: 0,
                top: -4,
                lineHeight: 1,
              }}
            >
              A
            </span>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 22,
                fontStyle: "italic",
                fontWeight: 300,
                color: "#B6904E",
                position: "absolute",
                left: 21,
                top: 4,
                zIndex: 2,
                lineHeight: 1,
              }}
            >
              &
            </span>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 34,
                fontWeight: 500,
                color: "#C49A45",
                position: "absolute",
                left: 33,
                top: -4,
                lineHeight: 1,
              }}
            >
              O
            </span>
          </div>
          <a
            href="/portal/login"
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 10,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#6B6577",
              textDecoration: "none",
              borderBottom: "1px solid #D4C9EC",
              paddingBottom: 1,
            }}
          >
            Guest Portal →
          </a>
        </header>

        {/* ── Main content ─────────────────────────────────────── */}
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "72px 24px 96px",
          }}
        >
          {/* Hero block */}
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            {/* Eyebrow */}
            <p
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#6B6577",
                marginBottom: 24,
              }}
            >
              The Wedding of
            </p>

            {/* Names */}
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(52px, 8vw, 88px)",
                fontWeight: 300,
                color: "#B6904E",
                lineHeight: 1,
                letterSpacing: "-0.01em",
                marginBottom: 24,
              }}
            >
              Ayoola & Olamide
            </h1>

            {/* Thin rule */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <div style={{ width: 48, height: 1, background: "#D4B26F" }} />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 18,
                  fontStyle: "italic",
                  color: "#C49A45",
                }}
              >
                ✦
              </span>
              <div style={{ width: 48, height: 1, background: "#D4B26F" }} />
            </div>

            {/* Date & Venue */}
            <p
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: 13,
                letterSpacing: "0.12em",
                color: "#6B6577",
                textTransform: "uppercase",
              }}
            >
              April 3rd, 2027 &nbsp;·&nbsp; Euphoria Event Place, Ikeja
            </p>
          </div>

          {/* RSVP Card / Envelope Animation */}
          {animationStep === "form" ? (
            <div
              style={{
                width: "100%",
                maxWidth: 560,
                background: "#FCF9F2", // vintage paper
                border: "4px double #C9B99A", // old age letter double border style
                borderRadius: 4,
                padding: "48px 52px",
                boxShadow: "0 15px 40px rgba(135, 125, 105, 0.08)",
              }}
            >
              {/* Section header */}
              <div style={{ marginBottom: 32, textAlign: "center" }}>
                <p
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#6B6577",
                    marginBottom: 10,
                  }}
                >
                  Kindly Register
                </p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 28,
                    fontWeight: 400,
                    color: "#1C1A22",
                    marginBottom: 20,
                  }}
                >
                  RSVP to the Celebration
                </h2>

                {/* Adult-only notice */}
                <div
                  style={{
                    background: "#FAF6EE",
                    border: "1px solid #E8DFD0",
                    borderRadius: 3,
                    padding: "14px 18px",
                    marginTop: 4,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 13.5,
                      fontStyle: "italic",
                      color: "#6B6577",
                      lineHeight: 1.65,
                    }}
                  >
                    Please Note: To ensure an intimate celebration, our wedding
                    is strictly an adult-only event. We kindly ask that no
                    children attend.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div
                style={{
                  width: "100%",
                  height: 1,
                  background: "#EDE8F5",
                  marginBottom: 28,
                }}
              />

              <RSVPForm onSuccess={handleSuccess} />
            </div>
          ) : (
            <EnvelopeAnimation data={submittedData} step={animationStep} />
          )}
        </main>

        {/* ── Footer ───────────────────────────────────────────── */}
        <footer
          style={{
            borderTop: "1px solid #EDE8F5",
            padding: "20px 48px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', system-ui, sans-serif",
              fontSize: 11,
              color: "#B4ADBF",
              letterSpacing: "0.08em",
            }}
          >
            © 2027 Ayoola & Olamide · All rights reserved
          </p>
        </footer>
      </div>
  );
}
