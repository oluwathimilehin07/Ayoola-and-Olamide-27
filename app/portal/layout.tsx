"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  T,
  NavItem,
  UserRole,
  Guest,
  SeatingContext,
  isAdminEmail,
  generateInitialGuests,
} from "./seating-context";

// ============================================================================
// Admin nav items & Guest nav items
// ============================================================================
const ADMIN_NAV: { id: NavItem; label: string }[] = [
  { id: "review",  label: "Review Queue" },
  { id: "seating", label: "Seating Grid" },
  { id: "guests",  label: "Master Guest List" },
];

const GUEST_NAV: { id: NavItem; label: string }[] = [
  { id: "invitation", label: "My Invitation" },
  { id: "journey",    label: "Our Journey" },
  { id: "events",     label: "Order of Events" },
  { id: "registry",   label: "Cash Registry" },
  { id: "gallery",    label: "Wedding Gallery" },
];

// ============================================================================
// Sidebar Component
// ============================================================================
interface SidebarProps {
  role: UserRole;
  active: NavItem;
  onNavigate: (v: NavItem) => void;
  onSignOut: () => void;
}

function Sidebar({ role, active, onNavigate, onSignOut }: SidebarProps) {
  const items = role === "admin" ? ADMIN_NAV : GUEST_NAV;

  const navLink = (id: NavItem, label: string) => {
    const isActive = active === id;
    const initial = label.replace("My ", "").replace("Our ", "").replace("Order of ", "")[0];
    return (
      <button
        key={id}
        onClick={() => onNavigate(id)}
        className="sidebar-nav-btn"
        data-active={isActive ? "true" : "false"}
        style={{
          width: "100%",
          textAlign: "left",
          background: isActive ? T.lilacLight : "transparent",
          border: "none",
          borderRadius: 3,
          padding: "10px 14px",
          fontFamily: T.sans,
          fontSize: 13,
          letterSpacing: "0.02em",
          color: isActive ? T.ink : T.inkMuted,
          fontWeight: isActive ? 500 : 400,
          cursor: "pointer",
          transition: "background 0.15s, color 0.15s",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          className="nav-dot"
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: isActive ? T.beigeD : "transparent",
            border: isActive ? "none" : `1px solid ${T.lilacMid}`,
            flexShrink: 0,
            transition: "background 0.15s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span className="nav-initial" style={{ display: "none" }}>{initial}</span>
        </span>
        <span className="nav-label">{label}</span>
      </button>
    );
  };

  return (
    <aside
      className="sidebar-aside"
      style={{
        width: 224,
        minWidth: 224,
        height: "100vh",
        position: "sticky",
        top: 0,
        background: T.surface,
        borderRight: `1px solid ${T.lilacLight}`,
        display: "flex",
        flexDirection: "column",
        padding: "0 0 24px",
        zIndex: 10,
      }}
    >
      {/* Branding */}
      <div
        style={{
          padding: "28px 20px 24px",
          borderBottom: `1px solid ${T.lilacLight}`,
          marginBottom: 12,
        }}
      >
        <div style={{ position: "relative", width: 90, height: 36, userSelect: "none", marginBottom: 10 }}>
          <span style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 0, top: -4, lineHeight: 1 }}>A</span>
          <span style={{ fontFamily: T.serif, fontSize: 22, fontStyle: "italic", fontWeight: 300, color: "#B6904E", position: "absolute", left: 21, top: 4, zIndex: 2, lineHeight: 1 }}>&</span>
          <span style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 500, color: "#C49A45", position: "absolute", left: 33, top: -4, lineHeight: 1 }}>O</span>
        </div>
        <p style={{ fontFamily: T.sans, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: T.inkFaint, marginTop: 3 }}>
          {role === "admin" ? "Admin Portal" : "Guest Portal"}
        </p>
      </div>

      {/* Navigation section */}
      <div style={{ padding: "0 12px", flex: 1 }}>
        <p
          style={{
            fontFamily: T.sans,
            fontSize: 9,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: T.inkFaint,
            padding: "8px 14px 10px",
          }}
        >
          {role === "admin" ? "Administration" : "Your Wedding"}
        </p>

        {items.map((item) => navLink(item.id, item.label))}
      </div>

      {/* Sign Out */}
      <div style={{ padding: "0 12px" }}>
        <div style={{ height: 1, background: T.lilacLight, margin: "0 2px 16px" }} />
        <button
          onClick={onSignOut}
          style={{
            width: "100%",
            textAlign: "left",
            background: "transparent",
            border: `1px solid ${T.lilacMid}`,
            borderRadius: 3,
            padding: "9px 14px",
            fontFamily: T.sans,
            fontSize: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: T.inkMuted,
            cursor: "pointer",
            transition: "border-color 0.15s, color 0.15s",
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
    </aside>
  );
}

// ============================================================================
// Route → NavItem resolver
// ============================================================================
function resolveActiveNav(pathname: string, role: UserRole): NavItem {
  if (role === "admin") {
    if (pathname.includes("review"))  return "review";
    if (pathname.includes("guests"))  return "guests";
    return "seating";
  }
  if (pathname.includes("registry")) return "registry";
  if (pathname.includes("gallery"))  return "gallery";
  if (pathname.includes("journey"))  return "journey";
  if (pathname.includes("events"))   return "events";
  return "invitation";
}

function resolveTopBarTitle(nav: NavItem): string {
  switch (nav) {
    case "review":     return "Review Queue";
    case "seating":    return "Seating Grid";
    case "guests":     return "Master Guest List";
    case "invitation": return "My Invitation";
    case "journey":    return "Our Journey";
    case "events":     return "Order of Events";
    case "registry":   return "Cash Registry";
    case "gallery":    return "Wedding Gallery";
    default:           return "";
  }
}

// ============================================================================
// Portal Layout Shell
// ============================================================================
export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [guests, setGuests] = useState<Guest[]>([]);
  const [mounted, setMounted] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState<UserRole>("guest");

  useEffect(() => {
    setGuests(generateInitialGuests());

    const storedEmail = (typeof window !== "undefined")
      ? localStorage.getItem("userEmail") || ""
      : "";
    setUserEmail(storedEmail);
    setUserRole(isAdminEmail(storedEmail) ? "admin" : "guest");
    setMounted(true);
  }, []);

  // Route guard: redirect guests away from admin pages and vice versa
  useEffect(() => {
    if (!mounted) return;
    if (pathname === "/portal/login") return;

    const adminRoutes = ["/portal/seating", "/portal/review", "/portal/guests"];
    const guestRoutes = [
      "/portal/guest",
      "/portal/invitation",
      "/portal/registry",
      "/portal/gallery",
      "/portal/journey",
      "/portal/events",
    ];

    if (userRole === "guest" && adminRoutes.some(r => pathname.startsWith(r))) {
      router.replace("/portal/invitation");
    }
    if (userRole === "admin" && guestRoutes.some(r => pathname.startsWith(r))) {
      router.replace("/portal/seating");
    }
  }, [mounted, pathname, userRole, router]);

  // Login page — no layout shell
  if (pathname === "/portal/login") {
    return <>{children}</>;
  }

  const activeNav = resolveActiveNav(pathname, userRole);
  const navItems = userRole === "admin" ? ADMIN_NAV : GUEST_NAV;

  const handleNavigate = (dest: NavItem) => {
    router.push(`/portal/${dest}`);
  };

  const handleSignOut = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("userEmail");
    }
    router.push("/portal/login");
  };

  const mobileNavLink = (id: NavItem, label: string) => {
    const isActive = activeNav === id;
    const shortLabel = label.replace("My ", "").replace("Order of ", "").replace("Our ", "");
    return (
      <button
        key={id}
        onClick={() => handleNavigate(id)}
        style={{
          flex: 1,
          height: "100%",
          background: "transparent",
          border: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          cursor: "pointer",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: isActive ? T.beigeD : "transparent",
            border: isActive ? "none" : `1px solid ${T.lilacMid}`,
            transition: "background 0.15s",
          }}
        />
        <span
          style={{
            fontFamily: T.sans,
            fontSize: 9,
            fontWeight: isActive ? 600 : 400,
            color: isActive ? T.ink : T.inkMuted,
            textTransform: "uppercase",
            letterSpacing: "0.02em",
          }}
        >
          {shortLabel}
        </span>
      </button>
    );
  };

  return (
    <SeatingContext.Provider value={{ guests, setGuests, mounted, userRole, userEmail }}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${T.canvas}; overflow-x: hidden; width: 100vw; }

        @media (max-width: 767px) {
          .sidebar-aside {
            width: 64px !important;
            min-width: 64px !important;
            padding: 0 0 16px !important;
          }
          .sidebar-branding {
            padding: 20px 0 16px !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .sidebar-monogram {
            position: static !important;
            width: auto !important;
            height: auto !important;
            display: flex !important;
            justify-content: center !important;
            margin: 0 !important;
          }
          .sidebar-monogram span {
            position: static !important;
            font-size: 20px !important;
            line-height: 1 !important;
          }
          .sidebar-monogram span:nth-child(2) {
            font-size: 13px !important;
            margin: 0 2px !important;
          }
          .sidebar-branding-text,
          .sidebar-section-title,
          .nav-label {
            display: none !important;
          }
          .sidebar-nav-btn {
            padding: 8px 0 !important;
            justify-content: center !important;
          }
          .nav-dot {
            width: 32px !important;
            height: 32px !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s !important;
          }
          .nav-initial {
            display: block !important;
            font-family: ${T.sans} !important;
            font-size: 11px !important;
            font-weight: 500 !important;
            text-transform: uppercase !important;
          }
          .sidebar-signout-btn {
            padding: 8px 0 !important;
            text-align: center !important;
            font-size: 0 !important;
            border-radius: 50% !important;
            width: 32px !important;
            height: 32px !important;
            margin: 0 auto !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
          .sidebar-signout-btn::after {
            content: "×" !important;
            font-size: 20px !important;
            color: ${T.inkMuted} !important;
          }
          
          /* Inactive states on mobile */
          .sidebar-nav-btn .nav-dot {
            background: transparent !important;
            border: 1px solid ${T.lilacLight} !important;
          }
          .sidebar-nav-btn .nav-initial {
            color: ${T.inkMuted} !important;
          }
          /* Active states on mobile */
          .sidebar-nav-btn[data-active="true"] .nav-dot {
            background: ${T.lilacLight} !important;
            border: 1px solid ${T.lilacMid} !important;
          }
          .sidebar-nav-btn[data-active="true"] .nav-initial {
            color: ${T.ink} !important;
            font-weight: 600 !important;
          }

          .mobile-bottom-nav {
            display: none !important;
          }
          .workspace-container {
            padding-bottom: 0 !important;
            overflow-x: hidden !important;
          }
          .top-bar-header {
            padding: 0 16px !important;
          }
        }
      ` }} />

      <div style={{ display: "flex", minHeight: "100vh", background: T.canvas }}>
        {/* Left Sidebar */}
        <Sidebar
          role={userRole}
          active={activeNav}
          onNavigate={handleNavigate}
          onSignOut={handleSignOut}
        />

        {/* Main workspace */}
        <div
          className="workspace-container"
          style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: T.canvas }}
        >
          {/* Top bar */}
          <div
            className="top-bar-header"
            style={{
              height: 58,
              borderBottom: `1px solid ${T.lilacLight}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 32px",
              background: T.surface,
            }}
          >
            <p style={{ fontFamily: T.sans, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.inkMuted }}>
              {resolveTopBarTitle(activeNav)}
            </p>
            <p style={{ fontFamily: T.serif, fontSize: 13, fontStyle: "italic", color: T.inkFaint }}>
              April 3rd, 2027
            </p>
          </div>

          {/* Workspace panel */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {children}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div
        className="mobile-bottom-nav"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 64,
          background: T.surface,
          borderTop: `1px solid ${T.lilacLight}`,
          display: "none",
          justifyContent: "space-around",
          alignItems: "center",
          zIndex: 100,
          boxShadow: "0 -2px 10px rgba(28, 26, 34, 0.04)",
        }}
      >
        {navItems.map((item) => mobileNavLink(item.id, item.label))}
      </div>
    </SeatingContext.Provider>
  );
}
