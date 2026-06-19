"use client";

import { useState } from "react";
import { T } from "../seating-context";

export default function GalleryPage() {
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "done">("idle");

  const handleUpload = () => {
    setUploadStatus("uploading");
    setTimeout(() => setUploadStatus("done"), 1500);
    setTimeout(() => setUploadStatus("idle"), 4000);
  };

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
          Wedding Gallery
        </p>

        <h2 style={{ fontFamily: T.serif, fontSize: 28, fontWeight: 400, color: T.ink, marginBottom: 16, lineHeight: 1.2 }}>
          Share Your Moments
        </h2>

        <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted, lineHeight: 1.65, marginBottom: 28, maxWidth: 340 }}>
          Capture the joy! Upload your photos directly to our shared wedding gallery. All images will be added to the couple's collection.
        </p>

        {/* Upload Zone */}
        <div
          style={{
            width: "100%",
            background: "#FCF9F2",
            border: "2px dashed #C9B99A",
            borderRadius: 6,
            padding: "36px 24px",
            marginBottom: 20,
            cursor: "pointer",
            transition: "background 0.15s, border-color 0.15s",
          }}
          onClick={handleUpload}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#FAF6EE";
            e.currentTarget.style.borderColor = "#B6904E";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#FCF9F2";
            e.currentTarget.style.borderColor = "#C9B99A";
          }}
        >
          {uploadStatus === "idle" && (
            <>
              <p style={{ fontFamily: T.serif, fontSize: 24, color: T.beigeD, marginBottom: 10 }}>✦</p>
              <p style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 500, color: T.ink, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>
                Tap to Upload Photos
              </p>
              <p style={{ fontFamily: T.sans, fontSize: 11, color: T.inkFaint }}>
                JPEG, PNG, HEIC · Max 10 MB
              </p>
            </>
          )}
          {uploadStatus === "uploading" && (
            <p style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 500, color: T.beigeD, letterSpacing: "0.06em" }}>
              Uploading…
            </p>
          )}
          {uploadStatus === "done" && (
            <p style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 500, color: "#2B6CB0", letterSpacing: "0.06em" }}>
              ✓ Upload Complete
            </p>
          )}
        </div>

        {/* Gallery Stats */}
        <div
          style={{
            width: "100%",
            padding: "18px 20px",
            background: T.canvas,
            border: `1px solid ${T.lilacLight}`,
            borderRadius: 4,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkFaint, marginBottom: 4 }}>
              Photos Shared
            </p>
            <p style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 300, color: T.ink }}>
              48
            </p>
          </div>
          <div style={{ width: 1, height: 36, background: T.lilacLight }} />
          <div>
            <p style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkFaint, marginBottom: 4 }}>
              Contributors
            </p>
            <p style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 300, color: T.ink }}>
              12
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
