# Ayoola & Olamide — Wedding Suite Architecture

## Folder Structure

```
ayoola-olamide-wedding/
├── app/
│   ├── layout.tsx                        # Root layout — Google Fonts (Cormorant Garamond + DM Sans)
│   ├── page.tsx                          # SITE A: Public RSVP Landing (/)
│   ├── globals.css                       # Design tokens, CSS variables, base resets
│   │
│   └── portal/
│       ├── layout.tsx                    # SITE B: Portal shell — auth gate + sidebar layout
│       ├── page.tsx                      # Portal default redirect → /portal/review
│       ├── login/
│       │   └── page.tsx                  # Standalone email-only login screen
│       ├── review/
│       │   └── page.tsx                  # Review Queue workspace
│       └── coordinator/
│           └── page.tsx                  # Table Coordinator workspace
│
├── components/
│   ├── public/
│   │   ├── RSVPForm.tsx                  # RSVP form with fields + submission state
│   │   └── SuccessOverlay.tsx            # Post-submit confirmation card
│   │
│   └── portal/
│       ├── Sidebar.tsx                   # Fixed left sidebar (shared across portal)
│       ├── MetricsBar.tsx                # 4-metric top bar in coordinator
│       ├── TableGrid.tsx                 # 30-card T1–T30 grid
│       ├── TableCard.tsx                 # Individual table occupancy card
│       ├── GuestDrawer.tsx               # Slide-in seated guest details panel
│       └── MasterGuestList.tsx           # Tabular approved guest list view
│
├── lib/
│   ├── auth.ts                           # Session/cookie auth helpers
│   ├── rsvp.ts                           # RSVP form submission logic
│   └── types.ts                          # Shared TypeScript interfaces
│
├── hooks/
│   ├── useAuth.ts                        # Auth state hook
│   └── useTableData.ts                   # Table occupancy data hook
│
└── public/
    └── fonts/                            # Self-hosted font fallbacks (optional)
```

## Route Map

| Path                  | Component          | Auth Required | Role        |
|-----------------------|--------------------|---------------|-------------|
| `/`                   | RSVP Landing       | No            | Public      |
| `/portal/login`       | Login Screen       | No            | Public      |
| `/portal`             | → redirect         | Yes           | Guest/Admin |
| `/portal/review`      | Review Queue       | Yes           | Admin       |
| `/portal/coordinator` | Table Coordinator  | Yes           | Admin       |

## Design Token Reference

```css
--color-canvas:       #F7F4FA   /* Soft lilac-white base */
--color-surface:      #FFFFFF   /* Card surfaces */
--color-lilac-light:  #EDE8F5   /* Subtle section tints */
--color-lilac-mid:    #D4C9EC   /* Dividers, borders */
--color-beige:        #E8DFD0   /* Button fills, active states */
--color-beige-dark:   #C9B99A   /* Button hover, border accents */
--color-ink:          #1C1A22   /* Primary text — charcoal, never pure black */
--color-ink-muted:    #6B6577   /* Secondary labels, captions */
--font-serif:         'Cormorant Garamond', Georgia, serif   /* Display titles */
--font-sans:          'DM Sans', system-ui, sans-serif       /* UI labels, body */
```
