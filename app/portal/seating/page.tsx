"use client";

import { useState } from "react";
import { useSeating, T, getCategoryBadgeStyles, Guest } from "../seating-context";

// ============================================================================
// Helper components
// ============================================================================
function MetricCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div
      className="seating-metric-card"
      style={{
        background: T.surface,
        border: `1px solid ${T.lilacLight}`,
        borderRadius: 4,
        padding: "20px 24px",
        flex: 1,
        minWidth: 160,
      }}
    >
      <p
        style={{
          fontFamily: T.sans,
          fontSize: 9,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: T.inkFaint,
          marginBottom: 10,
        }}
      >
        {label}
      </p>
      <p
        className="seating-metric-val"
        style={{
          fontFamily: T.serif,
          fontSize: 34,
          fontWeight: 300,
          color: T.ink,
          lineHeight: 1,
          marginBottom: sub ? 4 : 0,
        }}
      >
        {value}
      </p>
      {sub && (
        <p
          style={{
            fontFamily: T.sans,
            fontSize: 11,
            color: T.inkMuted,
            marginTop: 2,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

// Interactive Seat Row component inside the Drawer
function SeatRow({
  seatNumber,
  guest,
  unassignedGuests,
  onAssign,
  onUnassign,
  tableId,
}: {
  seatNumber: number;
  guest: Guest | undefined;
  unassignedGuests: Guest[];
  onAssign: (guestId: string, tableId: number, seatNumber: number) => void;
  onUnassign: (guestId: string) => void;
  tableId: number;
}) {
  const [isAssigning, setIsAssigning] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "14px 20px",
        borderBottom: `1px solid ${T.lilacLight}`,
        background: guest ? T.surface : "#FAF9FC",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        {/* Seat badge label */}
        <span
          style={{
            fontFamily: T.sans,
            fontSize: 11,
            fontWeight: 500,
            color: T.inkMuted,
            width: 54,
          }}
        >
          Seat S{seatNumber}
        </span>

        {/* Middle Display */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, paddingLeft: 8 }}>
          {guest ? (
            <>
              <span
                style={{
                  fontFamily: T.sans,
                  fontSize: 13,
                  fontWeight: 500,
                  color: T.ink,
                }}
              >
                {guest.name}
              </span>
              <span
                style={{
                  fontFamily: T.sans,
                  fontSize: 8,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "2px 6px",
                  borderRadius: 3,
                  fontWeight: 500,
                  ...getCategoryBadgeStyles(guest.category),
                }}
              >
                {guest.category}
              </span>
            </>
          ) : !isAssigning ? (
            <span
              style={{
                fontFamily: T.serif,
                fontSize: 13,
                fontStyle: "italic",
                color: T.inkFaint,
              }}
            >
              Vacant Slot
            </span>
          ) : null}
        </div>

        {/* Actions Button link */}
        <div>
          {guest ? (
            <button
              onClick={() => onUnassign(guest.id)}
              style={{
                background: "none",
                border: "none",
                color: "#C53030",
                fontFamily: T.sans,
                fontSize: 11,
                cursor: "pointer",
                padding: "2px 6px",
              }}
            >
              [ Unseat ]
            </button>
          ) : !isAssigning ? (
            <button
              onClick={() => setIsAssigning(true)}
              style={{
                background: "none",
                border: "none",
                color: "#C49A45",
                fontFamily: T.sans,
                fontSize: 11,
                cursor: "pointer",
                padding: "2px 6px",
              }}
            >
              [ Assign Guest ]
            </button>
          ) : null}
        </div>
      </div>

      {/* Inline Selection Dropdown */}
      {isAssigning && (
        <div style={{ marginTop: 8, display: "flex", gap: 8, width: "100%" }}>
          <div style={{ flex: 1 }}>
            <select
              onChange={(e) => {
                const gid = e.target.value;
                if (gid) {
                  onAssign(gid, tableId, seatNumber);
                  setIsAssigning(false);
                }
              }}
              defaultValue=""
              style={{
                width: "100%",
                padding: "6px 10px",
                fontFamily: T.sans,
                fontSize: 12,
                color: T.ink,
                background: T.surface,
                border: `1px solid ${T.lilacMid}`,
                borderRadius: 3,
                outline: "none",
              }}
            >
              <option value="" disabled>-- Select Approved Guest --</option>
              {unassignedGuests.map(g => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.category})
                </option>
              ))}
              {unassignedGuests.length === 0 && (
                <option disabled>No unassigned guests available</option>
              )}
            </select>
          </div>
          <button
            onClick={() => setIsAssigning(false)}
            style={{
              padding: "4px 8px",
              fontFamily: T.sans,
              fontSize: 11,
              background: "transparent",
              border: `1px solid ${T.lilacMid}`,
              color: T.inkMuted,
              borderRadius: 3,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

// Side Drawer Panel
function GuestDrawer({
  tableId,
  guests,
  onAssign,
  onUnassign,
  onClose,
}: {
  tableId: number | null;
  guests: Guest[];
  onAssign: (guestId: string, tableId: number, seatNumber: number) => void;
  onUnassign: (guestId: string) => void;
  onClose: () => void;
}) {
  const tableGuests = guests.filter(g => g.tableId === tableId);
  const filledCount = tableGuests.length;
  const unassignedGuests = guests.filter(g => g.tableId === null);

  return (
    <>
      {/* Backdrop overlay */}
      {tableId !== null && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(28, 26, 34, 0.15)",
            backdropFilter: "blur(2px)",
            zIndex: 99,
          }}
        />
      )}

      {/* Drawer */}
      <div
        className="seating-drawer"
        style={{
          position: "fixed",
          top: 0,
          right: tableId !== null ? 0 : -380,
          width: 380,
          height: "100vh",
          background: T.surface,
          borderLeft: `1px solid ${T.lilacLight}`,
          boxShadow: "-10px 0 30px rgba(107, 101, 119, 0.08)",
          zIndex: 100,
          display: "flex",
          flexDirection: "column",
          transition: "right 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px 28px",
            borderBottom: `1px solid ${T.lilacLight}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: T.serif,
                fontSize: 24,
                fontWeight: 400,
                color: T.ink,
                marginBottom: 4,
              }}
            >
              Table T{tableId} Details
            </h3>
            <p
              style={{
                fontFamily: T.sans,
                fontSize: 12,
                color: T.inkMuted,
              }}
            >
              {filledCount} / 10 seats filled
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: `1px solid ${T.lilacMid}`,
              borderRadius: 3,
              width: 32,
              height: 32,
              cursor: "pointer",
              fontFamily: T.sans,
              fontSize: 16,
              color: T.inkMuted,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>

        {/* 10 Seats Matrix Stack */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {tableId !== null &&
            Array.from({ length: 10 }, (_, i) => {
              const seatNo = i + 1;
              const seatedGuest = tableGuests.find(g => g.seatNumber === seatNo);
              return (
                <SeatRow
                  key={seatNo}
                  seatNumber={seatNo}
                  guest={seatedGuest}
                  unassignedGuests={unassignedGuests}
                  onAssign={onAssign}
                  onUnassign={onUnassign}
                  tableId={tableId}
                />
              );
            })}
        </div>
      </div>
    </>
  );
}

// Table Card component
function TableCard({
  tableId,
  filledCount,
  onClick,
  isSelected,
}: {
  tableId: number;
  filledCount: number;
  onClick: () => void;
  isSelected: boolean;
}) {
  const pct = filledCount / 10;
  const isFull = filledCount >= 10;
  const statusColor = filledCount === 0 ? T.inkFaint : isFull ? T.beigeD : T.inkMuted;

  return (
    <button
      onClick={onClick}
      style={{
        background: isSelected ? T.lilacLight : T.surface,
        border: `1px solid ${isSelected ? T.lilacMid : T.lilacLight}`,
        borderRadius: 4,
        padding: "16px",
        cursor: "pointer",
        textAlign: "left",
        transition: "background 0.15s, border-color 0.15s",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        width: "100%",
        boxSizing: "border-box",
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.background = "#FAF8FD";
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.background = T.surface;
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        <span
          style={{
            fontFamily: T.serif,
            fontSize: 20,
            fontWeight: 400,
            color: T.ink,
          }}
        >
          T{tableId}
        </span>
        {isFull && (
          <span
            style={{
              fontFamily: T.sans,
              fontSize: 8,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: T.beigeD,
              background: "#FDF6EE",
              border: `1px solid ${T.beigeD}`,
              borderRadius: 2,
              padding: "2px 6px",
            }}
          >
            Full
          </span>
        )}
      </div>

      <div
        style={{
          height: 3,
          background: T.lilacLight,
          borderRadius: 2,
          overflow: "hidden",
          width: "100%",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct * 100}%`,
            background: isFull ? T.beigeD : T.lilacMid,
            borderRadius: 2,
            transition: "width 0.3s",
          }}
        />
      </div>

      <p
        style={{
          fontFamily: T.sans,
          fontSize: 11,
          color: statusColor,
          letterSpacing: "0.02em",
        }}
      >
        {filledCount} / 10 seats filled
      </p>
    </button>
  );
}

// ============================================================================
// Page component
// ============================================================================
export default function SeatingPage() {
  const { guests, setGuests, mounted } = useSeating();
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);

  if (!mounted) {
    return (
      <div style={{ padding: 32, fontFamily: T.sans, color: T.inkMuted }}>
        Loading Seating Layout...
      </div>
    );
  }

  const handleAssignGuest = (guestId: string, tableId: number, seatNumber: number) => {
    setGuests(prev =>
      prev.map(g =>
        g.id === guestId
          ? { ...g, tableId, seatNumber }
          : g
      )
    );
  };

  const handleUnassignGuest = (guestId: string) => {
    setGuests(prev =>
      prev.map(g =>
        g.id === guestId
          ? { ...g, tableId: null, seatNumber: null }
          : g
      )
    );
  };

  const totalSeated = guests.filter(g => g.tableId !== null).length;
  const totalRegistered = guests.length;

  const getTableOccupancies = () => {
    const counts: Record<number, number> = {};
    for (let t = 1; t <= 30; t++) counts[t] = 0;
    guests.forEach(g => {
      if (g.tableId !== null) {
        counts[g.tableId] = (counts[g.tableId] || 0) + 1;
      }
    });
    return counts;
  };

  const tableOccupancies = getTableOccupancies();

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      {/* Mobile Styles Overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 767px) {
          .seating-metrics-container {
            padding: 16px 16px 0 !important;
            gap: 8px !important;
          }
          .seating-metric-card {
            padding: 12px 14px !important;
            flex: 1 1 calc(50% - 8px) !important;
            min-width: 110px !important;
          }
          .seating-metric-val {
            font-size: 24px !important;
          }
          .seating-grid-container {
            padding: 16px 16px 40px !important;
            overflow-x: hidden !important;
          }
          .seating-drawer {
            width: 100% !important;
            right: ${selectedTableId !== null ? "0" : "-100%"} !important;
          }
          .seating-grid-list {
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)) !important;
            gap: 8px !important;
          }
        }
      ` }} />

      {/* Metrics */}
      <div
        className="seating-metrics-container"
        style={{
          padding: "24px 32px 0",
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <MetricCard label="Total Registered" value={totalRegistered} />
        <MetricCard
          label="Approved Guests"
          value={`${totalSeated} / 300`}
          sub="Max capacity"
        />
        <MetricCard label="Total Funds" value="₦2,450K" sub="Completed collections" />
        <MetricCard label="Photos" value="48" sub="Shared in gallery" />
      </div>

      {/* Grid Content */}
      <div
        className="seating-grid-container"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "28px 32px 40px",
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <p
            style={{
              fontFamily: T.sans,
              fontSize: 9,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: T.inkFaint,
              marginBottom: 4,
            }}
          >
            Seating Grid — 30 Tables · 10 Seats Each
          </p>
          <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted }}>
            Select a table card below to open the right side panel and assign/unseat guests.
          </p>
        </div>

        <div
          className="seating-grid-list"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: 12,
          }}
        >
          {Array.from({ length: 30 }, (_, i) => {
            const tableId = i + 1;
            const filled = tableOccupancies[tableId] || 0;
            return (
              <TableCard
                key={tableId}
                tableId={tableId}
                filledCount={filled}
                isSelected={selectedTableId === tableId}
                onClick={() => setSelectedTableId(prev => prev === tableId ? null : tableId)}
              />
            );
          })}
        </div>
      </div>

      {/* Slide out Drawer */}
      <GuestDrawer
        tableId={selectedTableId}
        guests={guests}
        onAssign={handleAssignGuest}
        onUnassign={handleUnassignGuest}
        onClose={() => setSelectedTableId(null)}
      />
    </div>
  );
}
