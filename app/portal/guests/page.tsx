"use client";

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
      className="guests-metric-card"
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
        className="guests-metric-val"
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

// ============================================================================
// Page component
// ============================================================================
export default function GuestsPage() {
  const { guests, setGuests, mounted } = useSeating();

  if (!mounted) {
    return (
      <div style={{ padding: 32, fontFamily: T.sans, color: T.inkMuted }}>
        Loading Master Guest Directory...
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

  const assignGuestToFirstVacantSeat = (guestId: string, tableId: number) => {
    const tableGuests = guests.filter(g => g.tableId === tableId);
    const filledSeats = new Set(tableGuests.map(g => g.seatNumber));
    
    let vacantSeat: number | null = null;
    for (let s = 1; s <= 10; s++) {
      if (!filledSeats.has(s)) {
        vacantSeat = s;
        break;
      }
    }

    if (vacantSeat !== null) {
      handleAssignGuest(guestId, tableId, vacantSeat);
    }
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

  const availableTables = Array.from({ length: 30 }, (_, i) => {
    const tableId = i + 1;
    const filled = tableOccupancies[tableId] || 0;
    return { id: tableId, filled };
  }).filter(t => t.filled < 10);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      {/* Responsive overrides style block */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 767px) {
          .guests-metrics-container {
            padding: 16px 16px 0 !important;
            gap: 8px !important;
          }
          .guests-metric-card {
            padding: 12px 14px !important;
            flex: 1 1 calc(50% - 8px) !important;
            min-width: 110px !important;
          }
          .guests-metric-val {
            font-size: 24px !important;
          }
          .guests-directory-container {
            padding: 16px 16px 40px !important;
            overflow-x: hidden !important;
          }
          .desktop-row {
            display: none !important;
          }
          .guest-row-container {
            display: block !important;
            padding: 0 !important;
          }
          .guest-card {
            display: flex !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 8px !important;
            padding: 12px 16px !important;
            border-bottom: 1px solid ${T.lilacLight} !important;
          }
          .mobile-info-row {
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            width: 100% !important;
          }
          .desktop-column-item {
            display: none !important;
          }
          .mobile-column-item {
            display: block !important;
            width: 100% !important;
          }
        }
      ` }} />

      {/* Metrics */}
      <div
        className="guests-metrics-container"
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

      {/* Directory Content */}
      <div
        className="guests-directory-container"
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
            Master Guest Directory
          </p>
          <p style={{ fontFamily: T.sans, fontSize: 12, color: T.inkMuted }}>
            Review and seat unassigned approved guests immediately using the table selectors.
          </p>
        </div>

        <div
          style={{
            background: T.surface,
            border: `1px solid ${T.lilacLight}`,
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 4px 12px rgba(107, 101, 119, 0.02)",
          }}
        >
          {/* Header Row (Desktop only) */}
          <div
            className="desktop-row"
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1.5fr 1fr 1.2fr",
              padding: "14px 20px",
              borderBottom: `1px solid ${T.lilacLight}`,
              background: T.canvas,
            }}
          >
            {["Full Name", "Email Address", "Invitation Category", "Seating Status"].map((h) => (
              <span
                key={h}
                style={{
                  fontFamily: T.sans,
                  fontSize: 9,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: T.inkFaint,
                  fontWeight: 500,
                }}
              >
                {h}
              </span>
            ))}
          </div>

          {/* Data Rows */}
          <div className="guest-row-container">
            {guests.map((g, i) => {
              const isAssigned = g.tableId !== null;
              return (
                <div
                  key={g.id}
                  className="guest-card"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1.5fr 1fr 1.2fr",
                    padding: "14px 20px",
                    borderBottom: `1px solid ${T.lilacLight}`,
                    alignItems: "center",
                    background: i % 2 === 0 ? T.surface : "#FAF9FD",
                  }}
                >
                  {/* MOBILE-ONLY LAYOUT */}
                  <div className="mobile-column-item" style={{ display: "none" }}>
                    <div className="mobile-info-row" style={{ marginBottom: 4 }}>
                      <span
                        style={{
                          fontFamily: T.sans,
                          fontSize: 14,
                          fontWeight: 600,
                          color: T.ink,
                        }}
                      >
                        {g.name}
                      </span>
                      <span
                        style={{
                          fontFamily: T.sans,
                          fontSize: 8,
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                          padding: "2px 6px",
                          borderRadius: 3,
                          fontWeight: 500,
                          ...getCategoryBadgeStyles(g.category),
                        }}
                      >
                        {g.category}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: T.sans,
                        fontSize: 11,
                        color: T.inkMuted,
                        marginBottom: 10,
                      }}
                    >
                      {g.email}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
                      {isAssigned ? (
                        <span
                          style={{
                            fontFamily: T.sans,
                            fontSize: 11,
                            color: "#2B6CB0",
                            background: "#EBF8FF",
                            border: "1px solid #BEE3F8",
                            borderRadius: 3,
                            padding: "4px 8px",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Table T{g.tableId} - Seat S{g.seatNumber}
                        </span>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
                          <span
                            style={{
                              fontFamily: T.sans,
                              fontSize: 10,
                              color: "#C53030",
                              background: "#FFF5F5",
                              border: "1px solid #FEB2B2",
                              borderRadius: 3,
                              padding: "2px 8px",
                              width: "fit-content",
                            }}
                          >
                            Unassigned
                          </span>
                          <select
                            onChange={(e) => {
                              const tid = parseInt(e.target.value, 10);
                              if (tid) assignGuestToFirstVacantSeat(g.id, tid);
                            }}
                            defaultValue=""
                            style={{
                              width: "100%",
                              padding: "8px 12px",
                              fontFamily: T.sans,
                              fontSize: 12,
                              color: T.inkMuted,
                              background: T.surface,
                              border: `1px solid ${T.lilacMid}`,
                              borderRadius: 3,
                              outline: "none",
                            }}
                          >
                            <option value="">Seat Guest...</option>
                            {availableTables.map(t => (
                              <option key={t.id} value={t.id}>
                                Table T{t.id} ({10 - t.filled} left)
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* DESKTOP columns */}
                  <span
                    className="desktop-column-item"
                    style={{
                      fontFamily: T.sans,
                      fontSize: 13,
                      fontWeight: 500,
                      color: T.ink,
                    }}
                  >
                    {g.name}
                  </span>

                  <span
                    className="desktop-column-item"
                    style={{
                      fontFamily: T.sans,
                      fontSize: 13,
                      color: T.inkMuted,
                    }}
                  >
                    {g.email}
                  </span>

                  <div className="desktop-column-item">
                    <span
                      style={{
                        fontFamily: T.sans,
                        fontSize: 9,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        padding: "2px 6px",
                        borderRadius: 3,
                        fontWeight: 500,
                        ...getCategoryBadgeStyles(g.category),
                      }}
                    >
                      {g.category}
                    </span>
                  </div>

                  <div className="desktop-column-item" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {isAssigned ? (
                      <span
                        style={{
                          fontFamily: T.sans,
                          fontSize: 12,
                          color: "#2B6CB0",
                          background: "#EBF8FF",
                          border: "1px solid #BEE3F8",
                          borderRadius: 3,
                          padding: "2px 8px",
                        }}
                      >
                        Table T{g.tableId} - Seat S{g.seatNumber}
                      </span>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
                        <span
                          style={{
                            fontFamily: T.sans,
                            fontSize: 11,
                            color: "#C53030",
                            background: "#FFF5F5",
                            border: "1px solid #FEB2B2",
                            borderRadius: 3,
                            padding: "2px 8px",
                            width: "fit-content",
                          }}
                        >
                          Unassigned
                        </span>
                        <select
                          onChange={(e) => {
                            const tid = parseInt(e.target.value, 10);
                            if (tid) assignGuestToFirstVacantSeat(g.id, tid);
                          }}
                          defaultValue=""
                          style={{
                            width: "100%",
                            maxWidth: 160,
                            padding: "4px 8px",
                            fontFamily: T.sans,
                            fontSize: 11,
                            color: T.inkMuted,
                            background: T.surface,
                            border: `1px solid ${T.lilacMid}`,
                            borderRadius: 3,
                            outline: "none",
                          }}
                        >
                          <option value="">Seat Guest...</option>
                          {availableTables.map(t => (
                            <option key={t.id} value={t.id}>
                              Table T{t.id} ({10 - t.filled} left)
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
