# Project: Bus Ticketing React Native Migration

## Architecture
- Mobile application built on Expo Router and React Native.
- Styled using NativeWind (Tailwind CSS for React Native).
- Icons using `lucide-react-native`.
- App layout uses React Native's SafeAreaView, View, Text, ScrollView, etc.
- State management and API endpoints (Zustand, Axios) remain unchanged in `src/stores` and `src/services`.

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|---|---|---|---|
| 1 | Exploration & Initial Audit | Scan codebase for Web components, check current git branch, find HTML tags. | None | PLANNED |
| 2 | Component Migration | Migrate UI & booking components (`src/components/ui` & `src/components/booking`) to React Native. | M1 | PLANNED |
| 3 | Page & Navigation Migration | Migrate screens in `src/app` (login, register, search, checkout, trip, tabs) to React Native. | M2 | PLANNED |
| 4 | Verification & Hardening | Run TypeScript compilation, search for remaining HTML tags / `lucide-react`, audit integrity. | M3 | PLANNED |

## Interface Contracts
- All UI elements must use React Native primitives.
- Existing functions and interfaces in `src/services` and `src/stores` must not be modified.
- Expo Router navigation and routing must remain functional.

## Code Layout
- `src/components/ui/`: Reusable primitive components (Button, Input, Badge, etc.).
- `src/components/booking/`: Booking-specific components (SeatMap, BookingStepper, etc.).
- `src/components/layout/`: Layout components (Navbar, Footer, etc.).
- `src/app/`: Expo Router application screens.
