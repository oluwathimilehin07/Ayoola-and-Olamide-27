"use client";

import React, { createContext, useContext } from "react";

// ============================================================================
// Design tokens
// ============================================================================
export const T = {
  canvas:      "#F9F6FF",
  surface:     "#FFFFFF",
  lilacLight:  "#EDE8F5",
  lilacMid:    "#D4C9EC",
  beige:       "#E8DFD0",
  beigeD:      "#C9B99A",
  ink:         "#1A1625",
  inkMuted:    "#6B6577",
  inkFaint:    "#B4ADBF",
  serif:       "'Cormorant Garamond', Georgia, serif",
  sans:        "'DM Sans', system-ui, sans-serif",
};

// ============================================================================
// Types
// ============================================================================
export type UserRole = "admin" | "guest";

export type NavItem = "review" | "seating" | "guests" | "invitation" | "journey" | "events" | "registry" | "gallery";

export interface Guest {
  id: string;
  name: string;
  email: string;
  category: string;
  tableId: number | null;
  seatNumber: number | null;
}

// ============================================================================
// Shared Seating Context (includes user role + email)
// ============================================================================
interface SeatingContextType {
  guests: Guest[];
  setGuests: React.Dispatch<React.SetStateAction<Guest[]>>;
  mounted: boolean;
  userRole: UserRole;
  userEmail: string;
}

export const SeatingContext = createContext<SeatingContextType | null>(null);

export function useSeating() {
  const context = useContext(SeatingContext);
  if (!context) {
    throw new Error("useSeating must be used within a SeatingProvider");
  }
  return context;
}

// ============================================================================
// Constants
// ============================================================================
export const ADMIN_EMAIL = "admin@ayoola-olamide.com";

export const isAdminEmail = (email: string): boolean => {
  if (!email) return false;
  const clean = email.trim().toLowerCase();
  return clean === "admin@ayoola-olamide.com" || clean === "admin@gmail.com" || clean.startsWith("admin@");
};

// ============================================================================
// Mock Data Helpers
// ============================================================================
const MOCK_CATEGORIES = [
  "Bride's Friends",
  "Groom's Friends",
  "Bride's Family",
  "Groom's Family",
  "VIP Guests"
];

export const getCategoryBadgeStyles = (category: string) => {
  switch (category) {
    case "VIP Guests":
      return { background: "#FDF6EE", color: "#C49A45", border: "1px solid #D4B26F" };
    case "Bride's Friends":
      return { background: "#EEF6FD", color: "#2B6CB0", border: "1px solid #90CDF4" };
    case "Groom's Friends":
      return { background: "#EDF2F7", color: "#4A5568", border: "1px solid #CBD5E0" };
    case "Bride's Family":
      return { background: "#F5F3FF", color: "#6B46C1", border: "1px solid #D6BCFA" };
    case "Groom's Family":
      return { background: "#FFF5F5", color: "#C53030", border: "1px solid #FEB2B2" };
    default:
      return { background: "#F7F5FA", color: "#6B6577", border: "1px solid #EDE8F5" };
  }
};

const INITIAL_UNASSIGNED_GUESTS: Guest[] = [
  { id: "u1", name: "Chioma Adeyemi", email: "chioma.adeyemi@example.com", category: "Bride's Friends", tableId: null, seatNumber: null },
  { id: "u2", name: "Babajide Soyinka", email: "jide@soyinka.org", category: "VIP Guests", tableId: null, seatNumber: null },
  { id: "u3", name: "Femi Adesina", email: "femi.adesina@domain.com", category: "Groom's Friends", tableId: null, seatNumber: null },
  { id: "u4", name: "Tunde Ednut", email: "tunde@ednut.co", category: "Groom's Friends", tableId: null, seatNumber: null },
  { id: "u5", name: "Funke Akindele", email: "funke@scenone.com", category: "VIP Guests", tableId: null, seatNumber: null },
  { id: "u6", name: "Tiwa Savage", email: "tiwa@savagehouse.org", category: "VIP Guests", tableId: null, seatNumber: null },
  { id: "u7", name: "Wizkid Balogun", email: "starboy@wizkid.io", category: "Groom's Friends", tableId: null, seatNumber: null },
  { id: "u8", name: "Davido Adeleke", email: "davido@oboplanet.net", category: "Bride's Friends", tableId: null, seatNumber: null },
  { id: "u9", name: "Burna Boy", email: "burna@odogwumusic.com", category: "VIP Guests", tableId: null, seatNumber: null },
  { id: "u10", name: "Tems Openiyi", email: "tems@leadingvibe.com", category: "Bride's Friends", tableId: null, seatNumber: null },
  { id: "u11", name: "Yemi Alade", email: "yemi@effyzzi.com", category: "Bride's Family", tableId: null, seatNumber: null },
  { id: "u12", name: "Rema Ikubese", email: "rema@mavinrecords.com", category: "Groom's Friends", tableId: null, seatNumber: null },
  { id: "u13", name: "Asake Ahmed", email: "asake@olamonday.io", category: "Groom's Friends", tableId: null, seatNumber: null },
  { id: "u14", name: "Olamide Adedeji", email: "baddo@ybnl.com", category: "Groom's Family", tableId: null, seatNumber: null },
  { id: "u15", name: "Ayra Starr", email: "ayra@sabi.co", category: "Bride's Friends", tableId: null, seatNumber: null }
];

export const generateInitialGuests = (): Guest[] => {
  const list: Guest[] = [...INITIAL_UNASSIGNED_GUESTS];
  const firstNames = ["Gbenga", "Folake", "Hauwa", "Jide", "Ifeoma", "Bayo", "Adaeze", "Emeka", "Chisom", "Dami", "Kunle", "Nkechi", "Segun", "Ronke", "Tobi"];
  const lastNames = ["Okafor", "Abiodun", "Musa", "Olawale", "Chukwu", "Adeleke", "Okonkwo", "Nwosu", "Eze", "Fashola", "Balogun", "Alabi", "Adebayo", "Salami", "Popoola"];
  
  let guestCounter = 1;
  for (let tableId = 1; tableId <= 30; tableId++) {
    const count = 4;
    const seatArray = [1, 3, 5, 7];
    for (let j = 0; j < count; j++) {
      const fn = firstNames[(tableId + j) % firstNames.length];
      const ln = lastNames[(tableId * j) % lastNames.length];
      const cat = MOCK_CATEGORIES[(tableId + j) % MOCK_CATEGORIES.length];
      list.push({
        id: `g_${guestCounter++}`,
        name: `${fn} ${ln}`,
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
        category: cat,
        tableId,
        seatNumber: seatArray[j]
      });
    }
  }
  return list;
};
